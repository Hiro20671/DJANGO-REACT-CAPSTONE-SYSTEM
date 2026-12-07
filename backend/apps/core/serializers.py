from rest_framework import serializers
from .models import (Child, AttendanceRecord, MilestoneRecord, NutritionRecord, SchoolYear, 
                     EngagementRecord, ECCDDomain, ECCDMilestone, ECCDAssessment, ECCDMilestoneScore, BMIRecord, CenterSettings, TextblastLog)

class SchoolYearSerializer(serializers.ModelSerializer):


    class Meta:
        model = SchoolYear
        fields = '__all__'

class BMIRecordSerializer(serializers.ModelSerializer):
    class Meta:
        model = BMIRecord
        fields = '__all__'

class ChildSerializer(serializers.ModelSerializer):
    stats = serializers.SerializerMethodField()
    parent_usernames = serializers.SerializerMethodField()
    parent_auth_tokens = serializers.SerializerMethodField()
    auth_token = serializers.SerializerMethodField()
    bmi_records = BMIRecordSerializer(many=True, read_only=True)

    class Meta:
        model = Child
        fields = '__all__'

    def get_parent_usernames(self, obj):
        return [p.user.username for p in obj.parents.all() if p.user]

    def get_parent_auth_tokens(self, obj):
        import hashlib
        tokens = []
        for p in obj.parents.all():
            if p.user:
                seed = f"BMV3-SECURITY-GATE-{p.user.id}"
                tokens.append(f"BMV3-AUTH-{hashlib.sha256(seed.encode()).hexdigest()[:8].upper()}")
        if not tokens:
            seed = f"BMV3-CHILD-GATE-{obj.id}"
            tokens.append(f"BMV3-AUTH-{hashlib.sha256(seed.encode()).hexdigest()[:8].upper()}")
        return tokens

    def get_auth_token(self, obj):
        import hashlib
        seed = f"BMV3-CHILD-GATE-{obj.id}"
        return f"BMV3-AUTH-{hashlib.sha256(seed.encode()).hexdigest()[:8].upper()}"

    def validate(self, attrs):
        dob = attrs.get('dob')
        if dob:
            from datetime import date
            today = date.today()
            if dob >= today:
                raise serializers.ValidationError({'dob': "DOB cannot be today or in the future."})
            age = today.year - dob.year - ((today.month, today.day) < (dob.month, dob.day))
            if age not in [3, 4]:
                raise serializers.ValidationError({'dob': f"Child must be 3 or 4 years old to enroll. Computed age is {age}."})
            attrs['age'] = age
        return attrs

    def get_stats(self, obj):
        # Fast O(1) lookup from bulk-precomputed context map (eliminates 970+ N+1 queries on /api/children/)
        stats_map = self.context.get('child_stats_map')
        if stats_map is not None and obj.id in stats_map:
            return stats_map[obj.id]

        # Fallback for single-object retrieve/create/update
        att_records = obj.attendance_records.all()
        total_att = att_records.count()
        present = att_records.filter(status__iexact='present').count()
        att_pct = round((present / total_att) * 100) if total_att > 0 else 0

        from .models import SchoolYear, ECCDMilestone, ECCDMilestoneScore
        assessments = obj.eccd_assessments.all()
        if obj.school_year_id:
            assessments = assessments.filter(school_year_id=obj.school_year_id)
        else:
            active_year = SchoolYear.objects.filter(is_active=True).first()
            if active_year:
                assessments = assessments.filter(school_year=active_year)

        total_possible = ECCDMilestone.objects.count()
        achieved = 0
        if total_possible > 0:
            achieved = ECCDMilestoneScore.objects.filter(
                assessment__in=assessments,
                teacher_score=1
            ).values('milestone').distinct().count()
            mile_pct = round((achieved / total_possible) * 100)
        else:
            mile_pct = 0

        n_recs = obj.nutrition_records.all()
        if obj.school_year_id:
            n_recs = n_recs.filter(school_year_id=obj.school_year_id)
        else:
            active_year = SchoolYear.objects.filter(is_active=True).first()
            if active_year:
                n_recs = n_recs.filter(school_year=active_year)
        latest_nut = n_recs.order_by('-date').first()
        nut_status = latest_nut.snack_status if latest_nut else 'No Data'

        return {
            'attendance': att_pct,
            'milestones': mile_pct,
            'milestones_achieved': achieved,
            'milestones_total': total_possible,
            'nutrition_status': nut_status
        }

class AttendanceRecordSerializer(serializers.ModelSerializer):
    class Meta:
        model = AttendanceRecord
        fields = '__all__'

class MilestoneRecordSerializer(serializers.ModelSerializer):
    class Meta:
        model = MilestoneRecord
        fields = '__all__'



class NutritionRecordSerializer(serializers.ModelSerializer):
    class Meta:
        model = NutritionRecord
        fields = '__all__'

class EngagementRecordSerializer(serializers.ModelSerializer):
    class Meta:
        model = EngagementRecord
        fields = '__all__'

# BMIRecordSerializer defined above ChildSerializer

# ==========================================
# ECCD MILESTONE TRACKER SERIALIZERS
# ==========================================

class ECCDMilestoneSerializer(serializers.ModelSerializer):
    class Meta:
        model = ECCDMilestone
        fields = '__all__'

class ECCDDomainSerializer(serializers.ModelSerializer):
    milestones = ECCDMilestoneSerializer(many=True, read_only=True)
    class Meta:
        model = ECCDDomain
        fields = '__all__'

class ECCDMilestoneScoreSerializer(serializers.ModelSerializer):
    class Meta:
        model = ECCDMilestoneScore
        fields = '__all__'

class ECCDAssessmentSerializer(serializers.ModelSerializer):
    scores = ECCDMilestoneScoreSerializer(many=True, read_only=True)
    class Meta:
        model = ECCDAssessment
        fields = '__all__'

class ParentProfileSerializer(serializers.Serializer):
    name = serializers.CharField()
    child_id = serializers.IntegerField(allow_null=True)
    img = serializers.URLField(allow_null=True, required=False)

from .models import NoClassDay
class NoClassDaySerializer(serializers.ModelSerializer):
    class Meta:
        model = NoClassDay
        fields = '__all__'

from .models import ScoringAccessRequest, ECCDBookletRecord
class ScoringAccessRequestSerializer(serializers.ModelSerializer):
    child_name = serializers.ReadOnlyField(source='child.first_name')
    child_lastname = serializers.ReadOnlyField(source='child.last_name')
    parent_name = serializers.ReadOnlyField(source='parent.user.username')
    class Meta:
        model = ScoringAccessRequest
        fields = '__all__'
        read_only_fields = ('parent', 'approved_at')

class ECCDBookletRecordSerializer(serializers.ModelSerializer):
    child_name = serializers.ReadOnlyField(source='child.first_name')
    child_lastname = serializers.ReadOnlyField(source='child.last_name')
    class Meta:
        model = ECCDBookletRecord
        fields = '__all__'

    def to_representation(self, instance):
        ret = super().to_representation(instance)
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            if not request.user.is_superuser:
                profile = getattr(request.user, 'userprofile', None)
                if not (profile and profile.is_teacher):
                    ret.pop('examiner_notes', None)
        return ret

from .models import Activity, StudentActivityCompletion

class ActivitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Activity
        fields = '__all__'

class StudentActivityCompletionSerializer(serializers.ModelSerializer):
    child_name = serializers.ReadOnlyField(source='child.first_name')
    child_lastname = serializers.ReadOnlyField(source='child.last_name')
    activity_name = serializers.ReadOnlyField(source='activity.name')
    class Meta:
        model = StudentActivityCompletion
        fields = '__all__'

from .models import Announcement, EnrollmentInfo, ProgramHighlight, PublicReminder

class AnnouncementSerializer(serializers.ModelSerializer):
    created_by_username = serializers.ReadOnlyField(source='created_by.user.username')

    class Meta:
        model = Announcement
        fields = '__all__'

class EnrollmentInfoSerializer(serializers.ModelSerializer):
    school_year_name = serializers.ReadOnlyField(source='school_year.name')

    class Meta:
        model = EnrollmentInfo
        fields = '__all__'

class ProgramHighlightSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProgramHighlight
        fields = '__all__'

class PublicReminderSerializer(serializers.ModelSerializer):
    class Meta:
        model = PublicReminder
        fields = '__all__'

class CenterSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = CenterSettings
        fields = '__all__'

class TextblastLogSerializer(serializers.ModelSerializer):
    created_by_name = serializers.ReadOnlyField(source='created_by.user.get_full_name')

    class Meta:
        model = TextblastLog
        fields = '__all__'



