from datetime import date, timedelta
from django.core.management.base import BaseCommand
from apps.core.models import (
    Child, ECCDAssessment, ECCDDomain, ECCDMilestone,
    ECCDMilestoneScore, ECCDBookletRecord, BMIRecord
)
from apps.core.eccd_scoring import (
    compute_age, get_age_group, get_scaled_score,
    get_standard_score, get_standard_score_interpretation
)


DOMAIN_ACTIVITIES = {
    'Gross Motor': 'outdoor active play, hopping games, ball tossing, and safe balance exercises',
    'Fine Motor': 'crayon coloring, paper folding, bead stringing, and clay sculpting activities',
    'Self-Help': 'practicing independent handwashing, spoon feeding, dressing, and tidying toys',
    'Receptive Language': 'daily picture-book reading, pointing games, and following playful 2-step directions',
    'Expressive Language': 'interactive storytelling, singing Filipino/English nursery rhymes, and daily conversation prompts',
    'Cognitive': 'color and shape sorting, counting household objects 1 to 20, and simple picture puzzles',
    'Social-Emotional': 'turn-taking family games, sharing with peers/siblings, and naming daily feelings',
}

FATHER_OCCUPATIONS = [
    'Tricycle Driver', 'Delivery Rider', 'Carpenter', 'Store Clerk',
    'Electrician', 'Auto Mechanic', 'Market Vendor', 'Construction Worker',
    'Office Staff', 'Warehouse Assistant', 'Security Guard', 'Baker'
]
MOTHER_OCCUPATIONS = [
    'Homemaker', 'Sari-Sari Store Owner', 'Online Seller', 'Seamstress',
    'Market Vendor', 'Barangay Volunteer', 'Laundry Attendant', 'Food Stall Helper',
    'Office Clerk', 'Salon Assistant', 'Home Baker', 'Community Health Volunteer'
]
EDU_LEVELS = ['High School Graduate', 'Vocational / TESDA', 'College Level', 'College Graduate']
RELIGIONS = ['Roman Catholic', 'Roman Catholic', 'Roman Catholic', 'Born Again Christian', 'Iglesia ni Cristo', 'Roman Catholic', 'Seventh-Day Adventist']
INCOMES_FATHER = ['₱12,000', '₱14,500', '₱15,000', '₱16,000', '₱18,000', '₱13,500']
INCOMES_MOTHER = ['N/A', '₱6,500', '₱8,000', '₱7,000', '₱9,500', 'N/A']
DISTANCES = ['250 meters / 4 mins walk', '400 meters / 6 mins walk', '550 meters / 8 mins walk', '800 meters / 5 mins tricycle', '1.1 km / 6 mins tricycle']
TRANSPOS = ['Walking / Paglalakad', 'Walking / Paglalakad', 'Walking / Paglalakad', 'Tricycle', 'Tricycle / Motorcycle']
EYE_SYMPTOM_KEYS = [
    'blurred', 'floaters', 'tearing', 'pain', 'redness', 'glare',
    'discharge', 'photopsia', 'itchiness', 'eye_injury', 'foreign_body'
]
SIBLING_FIRST_NAMES_M = ['Miguel', 'Gabriel', 'Daniel', 'Joshua', 'Christian', 'Angelo', 'Rafael', 'Nathan']
SIBLING_FIRST_NAMES_F = ['Angel', 'Princess', 'Sophia', 'Chloe', 'Hannah', 'Bianca', 'Clarisse', 'Mikaela']


class Command(BaseCommand):
    help = (
        "Synchronize complete ECCDBookletRecord (Sociodemographic, Examiner's Notes Page 17, "
        "Growth Chart Data, Physician's Health Record Page 27, Eye & Vision Assessment, M-CHAT-R Page 22, "
        "Day Care Intake Form Pages 23-24, Parental Consent Page 21, and Behavior Records) for ALL pupils "
        "based on each child's actual 1st, 2nd, and 3rd ECCD evaluation scores and BMI records."
    )

    def handle(self, *args, **options):
        domains = list(ECCDDomain.objects.all().order_by('order'))
        milestones_by_domain = {
            d.id: list(ECCDMilestone.objects.filter(domain=d).values_list('id', flat=True))
            for d in domains
        }

        children = Child.objects.all().order_by('id')
        updated_count = 0

        for idx, ch in enumerate(children):
            # Ensure address fields belong to Barangay Market View 3, Lucena City, Quezon
            dirty_child = False
            if ch.barangay and 'maybunga' in ch.barangay.lower():
                ch.barangay = 'Market View 3'
                dirty_child = True
            if ch.city_municipality and 'pasig' in ch.city_municipality.lower():
                ch.city_municipality = 'Lucena City'
                dirty_child = True
            if not ch.barangay:
                ch.barangay = 'Market View 3'
                dirty_child = True
            if not ch.city_municipality:
                ch.city_municipality = 'Lucena City'
                dirty_child = True
            if dirty_child:
                ch.save(update_fields=['barangay', 'city_municipality'])

            assessments = {
                a.assessment_period: a
                for a in ECCDAssessment.objects.filter(child=ch).order_by('assessment_date')
            }

            # Compute exact ECCD scores per evaluation period
            period_stats = {}
            for p_key in ['1st', '2nd', '3rd']:
                assess = assessments.get(p_key)
                if not assess:
                    continue

                test_date = assess.assessment_date or date.today()
                years, months, days = compute_age(test_date, ch.dob)
                age_group = get_age_group(years, months)

                checked_ids = set(
                    ECCDMilestoneScore.objects.filter(
                        assessment=assess, teacher_score__gte=1
                    ).values_list('milestone_id', flat=True)
                )

                domain_scores = []
                sum_scaled = 0
                for d in domains:
                    m_ids = milestones_by_domain.get(d.id, [])
                    raw_score = sum(1 for mid in m_ids if mid in checked_ids)
                    scaled_score = 0
                    if age_group:
                        ss = get_scaled_score(age_group, d.name, raw_score)
                        if ss:
                            scaled_score = ss
                    sum_scaled += scaled_score
                    domain_scores.append({
                        'name': d.name,
                        'raw': raw_score,
                        'total': len(m_ids),
                        'scaled': scaled_score,
                    })

                std_score = get_standard_score(sum_scaled) or 100
                interp = get_standard_score_interpretation(std_score)

                sorted_domains = sorted(domain_scores, key=lambda x: x['scaled'], reverse=True)
                strongest = sorted_domains[0] if sorted_domains else {'name': 'Gross Motor', 'scaled': 12}
                lowest = sorted_domains[-1] if sorted_domains else {'name': 'Cognitive', 'scaled': 10}

                t_name = "Teacher Nora M. Villanueva, CDW"
                if assess.teacher and assess.teacher.user:
                    fn = assess.teacher.user.get_full_name().strip()
                    if fn and fn.lower() not in ('teacher user', 'teacher', 'admin'):
                        t_name = fn

                period_stats[p_key] = {
                    'date': str(test_date),
                    'age_str': f"{years}y {months}m" if years is not None else f"{ch.age or 4}y 0m",
                    'sum_scaled': sum_scaled,
                    'std_score': std_score,
                    'interpretation': interp,
                    'strongest': strongest,
                    'lowest': lowest,
                    'examiner': t_name,
                }

            # Pull BMI records to anchor real weight/height & nutritional status
            bmis = list(BMIRecord.objects.filter(child=ch).order_by('measurement_date'))
            base_w = float(ch.weight or 14.8)
            base_h = float(ch.height or 97.0)

            if len(bmis) >= 3:
                b1, b2, b3 = bmis[0], bmis[len(bmis) // 2], bmis[-1]
                w1, h1 = round(float(b1.weight), 1), round(float(b1.height), 1)
                w2, h2 = round(float(b2.weight), 1), round(float(b2.height), 1)
                w3, h3 = round(float(b3.weight), 1), round(float(b3.height), 1)
                bmi_latest = w3 / ((h3 / 100.0) ** 2) if h3 > 0 else 15.5
            else:
                s3 = period_stats.get('3rd', {}).get('std_score', 115)
                if s3 < 85:
                    w1, w2, w3 = round(min(base_w, 12.1), 1), round(min(base_w + 0.3, 12.4), 1), round(min(base_w + 0.6, 12.7), 1)
                else:
                    w1, w2, w3 = round(base_w, 1), round(base_w + 0.7, 1), round(base_w + 1.4, 1)
                h1, h2, h3 = round(base_h, 1), round(base_h + 2.2, 1), round(base_h + 4.4, 1)
                bmi_latest = w3 / ((h3 / 100.0) ** 2) if h3 > 0 else 15.5

            if bmi_latest < 14.0:
                nut_status = "Underweight"
            elif bmi_latest > 18.2:
                nut_status = "Overweight"
            else:
                nut_status = "Normal"

            mother_full = f"{ch.mother_first_name or ''} {ch.mother_last_name or ''}".strip() or "Parent / Mother"
            father_full = f"{ch.father_first_name or ''} {ch.father_last_name or ''}".strip() or "Parent / Father"
            addr_short = ", ".join(filter(None, [
                ch.purok,
                f"Brgy. {ch.barangay}" if ch.barangay and 'brgy' not in ch.barangay.lower() else ch.barangay,
                ch.city_municipality or "Lucena City"
            ]))
            shift_label = ch.shift or "Morning"
            first_name = ch.first_name or "The child"

            # 1. Examiner's Notes (Page 17) directly linked to each child's OWN ECCD scores
            examiner_notes = {}
            prev_std = None
            period_map = [('1', '1st', 'Baseline / Opening'), ('2', '2nd', 'Midyear'), ('3', '3rd', 'Year-End / Pre-Graduation')]
            for num_str, p_key, phase_label in period_map:
                st = period_stats.get(p_key)
                if not st:
                    continue
                std = st['std_score']
                strong = st['strongest']
                low = st['lowest']
                interp = st['interpretation']
                act_tip = DOMAIN_ACTIVITIES.get(low['name'], 'daily guided play and storytelling')

                if std >= 130:
                    bg_tone = f"{first_name} ({st['age_str']}, {shift_label} Shift) is highly attentive, cheerful, and confident during {phase_label.lower()} tasks, earning a Standard Score of {std} ({interp})."
                    perf_note = f"Strongest mastery observed in {strong['name']} (Scaled Score {strong['scaled']}); maintains high engagement across classroom activities with {nut_status.lower()} nutritional status."
                elif std >= 120:
                    bg_tone = f"{first_name} ({st['age_str']}, {shift_label} Shift) participates eagerly and completes activities smoothly during the {phase_label.lower()} check, scoring {std} ({interp})."
                    perf_note = f"Excels in {strong['name']} (Scaled Score {strong['scaled']}); minor enrichment suggested in {low['name']} (Scaled Score {low['scaled']}). Health status: {nut_status}."
                elif std >= 80:
                    bg_tone = f"{first_name} ({st['age_str']}, {shift_label} Shift) shows steady, age-appropriate progress during the {phase_label.lower()} assessment with a Standard Score of {std} ({interp})."
                    perf_note = f"Performs well in {strong['name']} (Scaled Score {strong['scaled']}); benefits from guided practice in {low['name']} (Scaled Score {low['scaled']}). Health status: {nut_status}."
                else:
                    bg_tone = f"{first_name} ({st['age_str']}, {shift_label} Shift) needed extra verbal encouragement and gentle prompting during the {phase_label.lower()} assessment, obtaining a Standard Score of {std} ({interp})."
                    perf_note = f"Best response seen in {strong['name']} (Scaled Score {strong['scaled']}); prioritized for one-on-one support in {low['name']} (Scaled Score {low['scaled']}) alongside {nut_status.lower()} nutritional follow-up."

                if p_key == '1st':
                    fam_env = f"Parents ({mother_full} and {father_full}) attended center orientation and actively cooperate with BMV3 daycare guidelines and feeding schedules."
                    home_env = f"Resides in {addr_short}, Quezon. Child has a safe home study corner with supportive family interaction."
                    others = f"1st Eval Summary — Sum of Scaled Scores: {st['sum_scaled']} | Standard Score: {std} ({interp}). Baseline established."
                elif p_key == '2nd':
                    delta = (std - prev_std) if prev_std is not None else 0
                    delta_str = f"+{delta} pts improvement" if delta > 0 else (f"{delta} pts change" if delta < 0 else "steady score maintained")
                    fam_env = f"Family ({mother_full} / {father_full}) maintains regular parent-teacher check-ins and reinforces daily daycare routines at home."
                    home_env = f"Consistent home routine in {addr_short}. Encouraged to keep balanced home meals and adequate evening rest before {shift_label.lower()} class."
                    others = f"2nd Eval Summary — Sum of Scaled Scores: {st['sum_scaled']} | Standard Score: {std} ({delta_str} from 1st Eval; {interp})."
                else:
                    delta = (std - prev_std) if prev_std is not None else 0
                    delta_str = f"+{delta} pts gain" if delta > 0 else (f"{delta} pts change" if delta < 0 else "consistent score")
                    readiness_str = (
                        "Recommended for Kindergarten transition with strong overall readiness."
                        if std >= 80 else
                        "Recommended for continued summer remediation and close parent-teacher follow-up."
                    )
                    fam_env = f"Strong home-school partnership maintained with {mother_full} and {father_full} throughout SY 2026-2027; consistent participation in parent digests."
                    home_env = f"Supportive home environment in {addr_short} with improved independent self-care habits and readiness materials."
                    others = f"3rd Eval Final — Sum of Scaled Scores: {st['sum_scaled']} | Standard Score: {std} ({delta_str} from 2nd Eval; {interp}). {readiness_str}"

                stim_text = f"Recommended home stimulation focusing on {low['name']}: {act_tip}. Continue praising mastery in {strong['name']}."

                examiner_notes[f"eval_{num_str}"] = {
                    'examiner': st['examiner'],
                    'date': st['date'],
                    'place': 'BMV3 Child Development Center, Brgy. Market View 3, Lucena City',
                    'child_bg': f"{bg_tone} {perf_note}",
                    'family_env': fam_env,
                    'stimulating': stim_text,
                    'home_env': home_env,
                    'others': others,
                }
                prev_std = std

            # 2. M-CHAT-R (Page 22)
            s3_final = period_stats.get('3rd', {}).get('std_score', 115)
            is_mild_risk = (s3_final < 80)
            m_answers = {}
            m_score = 0
            for q_num in range(1, 21):
                if q_num in (2, 5, 12):
                    ans = 'OO' if (is_mild_risk and q_num == 2) else 'HINDI'
                    if ans == 'OO':
                        m_score += 1
                else:
                    ans = 'HINDI' if (is_mild_risk and q_num in (7, 14)) else 'OO'
                    if ans == 'HINDI':
                        m_score += 1
                m_answers[str(q_num)] = ans

            mchat_structured = {
                'answers': m_answers,
                'risk_score': m_score,
                'risk_level': 'Low Risk' if m_score <= 2 else ('Medium Risk' if m_score <= 7 else 'High Risk'),
            }

            # 3. Growth Chart Data (Pages 25-26)
            d1_date = period_stats.get('1st', {}).get('date', '2026-07-27')
            d2_date = period_stats.get('2nd', {}).get('date', '2026-11-03')
            d3_date = period_stats.get('3rd', {}).get('date', '2027-04-06')
            growth_structured = {
                'vitamin_a': 'Yes',
                'dental': 'Yes',
                'deworming': 'Yes',
                'illnesses': [
                    {'type': 'Mild Common Cold / Sipon', 'date': '2026-09-14', 'intervention': 'Pediatrician checkup, Vitamin C, rest'}
                ] if idx % 3 == 0 else [],
                '1st_eval': {'date': d1_date, 'weight': f"{w1} kg", 'height': f"{h1} cm", 'status': nut_status},
                '2nd_eval': {'date': d2_date, 'weight': f"{w2} kg", 'height': f"{h2} cm", 'status': nut_status},
                '3rd_eval': {'date': d3_date, 'weight': f"{w3} kg", 'height': f"{h3} cm", 'status': nut_status},
            }

            # 4. Physician's Health Record (Page 27)
            dob_dt = ch.dob if isinstance(ch.dob, date) else date(2022, 6, 15)
            health_structured = {
                'maternal_history': {
                    'goiter': False,
                    'diabetes': False,
                    'measles': False,
                    'hepatitis': False,
                    'heart': False,
                    'other': 'None / Normal pregnancy'
                },
                'delivery_type': 'Caesarian Section' if (idx % 6 == 0) else 'Normal',
                'delivery_place': 'Hospital' if (idx % 3 != 0) else 'Lying-in Clinic',
                'complications': 'None reported',
                'allergies': ch.allergies or 'None reported',
                'immunization': {
                    'bcg': str(dob_dt + timedelta(days=2)),
                    'hepa_b': str(dob_dt + timedelta(days=2)),
                    'dpt': str(dob_dt + timedelta(days=45)),
                    'polio': str(dob_dt + timedelta(days=45)),
                    'tetanus': str(dob_dt + timedelta(days=105)),
                    'measles': str(dob_dt + timedelta(days=275)),
                },
                'deworming_status': 'Yes',
                'deworming_date': '2026-10-15',
                'disabilities': {
                    'deformities': False,
                    'deafness': False,
                    'speech': False,
                    'emotional': False,
                },
                'physical_exam': {
                    'heent': 'Normal',
                    'abdomen': 'Normal',
                    'gut': 'Normal',
                    'muscular': 'Normal',
                    'neuro': 'Normal',
                },
                'physician_sig_name': 'Dr. Ma. Elena R. Mendoza, MD',
                'dental_sig_name': 'Dr. Jose Carlos D. Ramos, DMD',
            }

            # 5. Eye & Vision Assessment Form
            eye_symptoms = {
                k: {'r': False, 'l': False, 'rem': 'Normal / None observed'}
                for k in EYE_SYMPTOM_KEYS
            }
            eye_structured = {
                'symptoms': eye_symptoms,
                'visual_acuity': {
                    'aided_far': {'r': 'N/A', 'l': 'N/A', 'rem': 'No corrective lenses needed'},
                    'aided_near': {'r': 'N/A', 'l': 'N/A', 'rem': 'No corrective lenses needed'},
                    'unaided_far': {'r': '20/20', 'l': '20/20', 'rem': 'Normal distance acuity'},
                    'unaided_near': {'r': 'J1', 'l': 'J1', 'rem': 'Normal near reading acuity'},
                },
                'screener_name': 'Clarissa M. Bautista, RN (Barangay Health Nurse)',
                'exam_date': '2026-08-20',
                'recommendations': f'Normal ocular screening and 20/20 unaided vision for {first_name}. No visual impairment detected. Recommended annual follow-up eye check.',
                'practitioner_name': 'Dr. Ma. Elena R. Mendoza, MD',
            }

            # 6. Sociodemographic Profile (Pages 1-2)
            booklet, _ = ECCDBookletRecord.objects.get_or_create(child=ch)
            existing_socio = booklet.sociodemographic if isinstance(booklet.sociodemographic, dict) else {}
            f_age = existing_socio.get('father_age') or str(28 + (idx % 12))
            m_age = existing_socio.get('mother_age') or str(26 + (idx % 11))
            f_occ = existing_socio.get('father_occupation') or FATHER_OCCUPATIONS[idx % len(FATHER_OCCUPATIONS)]
            m_occ = existing_socio.get('mother_occupation') or MOTHER_OCCUPATIONS[idx % len(MOTHER_OCCUPATIONS)]
            f_edu = existing_socio.get('father_education') or EDU_LEVELS[idx % len(EDU_LEVELS)]
            m_edu = existing_socio.get('mother_education') or EDU_LEVELS[(idx + 1) % len(EDU_LEVELS)]
            sib_cnt = existing_socio.get('siblings_count') or str(1 + (idx % 2))

            socio_structured = {
                'child_name': f"{ch.first_name} {ch.middle_initial + '.' if ch.middle_initial else ''} {ch.last_name}".replace('  ', ' ').strip(),
                'sex': ch.gender or 'Male',
                'dob': str(ch.dob) if ch.dob else '',
                'barangay': ch.barangay or 'Market View 3',
                'city': ch.city_municipality or 'Lucena City',
                'province': 'Quezon',
                'region': 'Region IV-A (CALABARZON)',
                'handedness': existing_socio.get('handedness') or 'Right',
                'is_studying': existing_socio.get('is_studying') or 'Yes',
                'school_name': 'Barangay Market View 3 Child Development Center',
                'father_name': father_full,
                'father_age': f_age,
                'father_occupation': f_occ,
                'father_education': f_edu,
                'mother_name': mother_full,
                'mother_age': m_age,
                'mother_occupation': m_occ,
                'mother_education': m_edu,
                'siblings_count': sib_cnt,
                'birth_order': existing_socio.get('birth_order') or ('1st' if idx % 2 == 0 else '2nd'),
            }

            # 7. Day Care Intake Form (Pages 23-24)
            family_members = [
                {
                    'name': father_full,
                    'age': f_age,
                    'sex': 'M',
                    'civil': 'Married',
                    'rel': 'Father / Ama',
                    'educ': f_edu,
                    'occ': f_occ,
                    'inc': INCOMES_FATHER[idx % len(INCOMES_FATHER)],
                },
                {
                    'name': mother_full,
                    'age': m_age,
                    'sex': 'F',
                    'civil': 'Married',
                    'rel': 'Mother / Ina',
                    'educ': m_edu,
                    'occ': m_occ,
                    'inc': INCOMES_MOTHER[idx % len(INCOMES_MOTHER)],
                },
            ]
            if int(sib_cnt) >= 1:
                sib_is_m = (idx % 2 == 1)
                sib_fn = SIBLING_FIRST_NAMES_M[idx % len(SIBLING_FIRST_NAMES_M)] if sib_is_m else SIBLING_FIRST_NAMES_F[idx % len(SIBLING_FIRST_NAMES_F)]
                sib_age = str((ch.age or 4) + 3) if idx % 2 == 0 else str(max(1, (ch.age or 4) - 2))
                family_members.append({
                    'name': f"{sib_fn} {ch.last_name or ''}".strip(),
                    'age': sib_age,
                    'sex': 'M' if sib_is_m else 'F',
                    'civil': 'Single',
                    'rel': 'Sibling / Kapatid',
                    'educ': 'Elementary' if int(sib_age) >= 6 else 'Pre-school / Home',
                    'occ': 'Student' if int(sib_age) >= 6 else 'N/A',
                    'inc': 'N/A',
                })

            st3 = period_stats.get('3rd') or period_stats.get('2nd') or period_stats.get('1st') or {}
            std_latest = st3.get('std_score', 115)
            strong_dom = (st3.get('strongest') or {}).get('name', 'Gross Motor')
            low_dom = (st3.get('lowest') or {}).get('name', 'Cognitive')

            intake_structured = {
                'religion': RELIGIONS[idx % len(RELIGIONS)],
                'birthplace': 'Lucena City, Quezon',
                'nutritional_status': nut_status,
                'handicap': 'None',
                'birth_cert': 'Available',
                'dev_indicators': {
                    'motor': True,
                    'personal_social': (std_latest >= 75),
                    'cognitive': True,
                    'language': (std_latest >= 75),
                    'val_god': True,
                    'val_self': True,
                    'val_family': True,
                    'val_nonrelatives': True,
                    'val_community': True,
                },
                'home_conditions': {
                    'detrimental_home': (
                        'Maayos at ligtas ang tahanan; kailangan ng karagdagang gabay sa regular na oras ng pagkain at pagpasok.'
                        if std_latest < 80 else
                        'Maayos, malinis, at ligtas ang tahanan na may masiglang suporta ng mga magulang.'
                    ),
                    'detrimental_neighborhood': 'Tahimik at maayos na komunidad sa Barangay Market View 3, Lucena City.',
                    'distance': DISTANCES[idx % len(DISTANCES)],
                    'transpo': TRANSPOS[idx % len(TRANSPOS)],
                    'escort': f"{mother_full} (Mother / Ina)",
                    'receiver': f"{father_full} (Father / Ama)",
                },
                'parental_expectations': {
                    'q1': f"Matutong makisalamuha si {first_name} sa mga kaklase, magbilang, magbasa ng alpabeto, at maging handa sa Kindergarten.",
                    'q2': "Magpakita ng magandang halimbawa sa bahay at magturo ng respeto, pagdarasal, at pagiging magalang sa nakatatanda.",
                    'q3': "Aktibong makipagtulungan sa Day Care Worker, dumalo sa mga pulong ng magulang, at magtanong tungkol sa pag-unlad ng anak.",
                    'q4': "Maging mapagpasensya, maalaga, at gabayan nang maayos ang aming anak sa mga aralin at pang-araw-araw na gawain.",
                    'q5': "Tiyakin ang regular na pagpasok (Lunes hanggang Huwebes), pagsuporta sa feeding program, at pakikiisa sa mga proyekto ng center.",
                    'q6': f"Maging masayahin, malusog, may tiwala sa sarili, at handang pumasok sa pormal na paaralan si {first_name}.",
                    'q7': "Nagpapasalamat sa libreng masustansyang pagkain at regular na digital updates mula sa BMV3 Day Care Center.",
                },
                'evaluation': {
                    'eligibility': 'Eligible for Day Care Service Program (Age 3.1 to 5.0 Qualified)',
                    'period': '1 School Year (10 Months — SY 2026-2027)',
                    'worker_name': 'Teacher Nora M. Villanueva, CDW',
                    'social_worker_name': 'Marites L. Castillo, RSW (CSWDO Lucena)',
                },
                'family_members': family_members,
            }

            # 8. Parental Consent Form (Page 21)
            consent_structured = {
                'father_name': father_full,
                'mother_name': mother_full,
                'residence': f"{addr_short}, Quezon",
                'birthdate': str(ch.dob) if ch.dob else '',
                'birthplace': 'Lucena City, Quezon',
                'referred_to': 'BMV3 Child Development Center',
                'referred_by': 'Teacher Nora M. Villanueva, CDW',
                'period': '1 School Year (SY 2026-2027)',
                'issued_date': '2026-07-06',
                'issued_place': 'Lucena City, Quezon',
                'witness_social': 'Marites L. Castillo, RSW',
                'witness_worker': 'Teacher Nora M. Villanueva, CDW',
            }

            # 9. Behavior Observation Records (Connected to Child's ECCD & Nutrition)
            behavior_structured = [
                {
                    'date': '2026-08-10',
                    'observation': (
                        f"{first_name} was initially shy during morning greeting circle and needed gentle reassurance from the teacher."
                        if std_latest < 85 else
                        f"{first_name} adjusted happily to the {shift_label} Shift routine, greets classmates politely, and participates in songs."
                    ),
                    'discussion': f"Discussed smooth drop-off transition routine with {mother_full}; encouraged consistent Monday–Thursday arrival.",
                },
                {
                    'date': '2026-11-12',
                    'observation': (
                        f"Demonstrates strong participation in {strong_dom} tasks; needs extra guidance during {low_dom} and supplementary feeding ({nut_status})."
                        if std_latest < 85 or nut_status != 'Normal' else
                        f"Shows consistent initiative in {strong_dom} activities, shares learning materials nicely, and finishes center snacks well."
                    ),
                    'discussion': f"Shared midyear ECCD progress with parents and recommended home {DOMAIN_ACTIVITIES.get(low_dom, 'guided play')}.",
                },
                {
                    'date': '2027-03-25',
                    'observation': (
                        f"Completed 3rd ECCD evaluation (Standard Score {std_latest}). Benefits from continued structured play and one-on-one encouragement."
                        if std_latest < 80 else
                        f"Completed 3rd ECCD evaluation with Standard Score {std_latest} ({st3.get('interpretation', 'Average Development')}). Independent in self-care and ready for Kindergarten!"
                    ),
                    'discussion': (
                        f"Scheduled parent-teacher conference with {mother_full} and {father_full} for summer remediation and nutrition follow-up."
                        if std_latest < 80 else
                        f"Congratulated {mother_full} and {father_full} on {first_name}'s readiness milestone and discussed Kindergarten transition."
                    ),
                },
            ]

            booklet.sociodemographic = socio_structured
            booklet.examiner_notes = examiner_notes
            booklet.mchat_r = mchat_structured
            booklet.growth_chart_data = growth_structured
            booklet.health_record = health_structured
            booklet.eye_vision = eye_structured
            booklet.intake_form = intake_structured
            booklet.consent_form = consent_structured
            booklet.behavior_records = behavior_structured
            booklet.save(update_fields=[
                'sociodemographic', 'examiner_notes', 'mchat_r', 'growth_chart_data',
                'health_record', 'eye_vision', 'intake_form', 'consent_form',
                'behavior_records', 'updated_at'
            ])
            updated_count += 1

        self.stdout.write(self.style.SUCCESS(
            f"[OK] Synchronized COMPLETE ECCD Booklet (All 9 Sections: Profile, Notes, Growth, Health, Vision, M-CHAT-R, Intake, Consent, Behavior) for ALL {updated_count} pupils!"
        ))
