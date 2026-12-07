/**
 * ECCD Booklet Interactive Management System
 * Mirrors the physical DepEd / Province of Quezon Child's Record 2 (Age 3y 1m to 5y) Booklet
 */

const MCHAT_QUESTIONS = [
    { no: 1, text: "Kapag may tinuturo ka sa kabilang bahagi ng silid, tinitingnan ba ng anak mo ang iyong itinuturo? (Halimbawa, kapag tinuturo mo ang isang laruan o hayop, tinitingnan ba niya ang laruan o hayop?)", reverse: false },
    { no: 2, text: "Naisip mo ba kung bingi ang iyong anak?", reverse: true },
    { no: 3, text: "Ang anak mo ba ay naglalaro ng mga larong kailangan niyang magkunwari? (Halimbawa, kunwaring umiinom mula sa tasang walang laman, kunwaring nakikipag-usap sa telepono, o kunwaring nagpapakain ng manika o laruang hayop?)", reverse: false },
    { no: 4, text: "Mahilig bang umakyat sa mga bagay ang iyong anak? (Halimbawa, mga upuan, mesa, kagamitan sa palaruan o hagdan?)", reverse: false },
    { no: 5, text: "May kakaibang galaw bang ginagawa ang iyong anak na gamit ang kanyang daliri habang nilalapit ito sa kanyang mga mata?", reverse: true },
    { no: 6, text: "Ang anak mo ba ay nagtuturo ng isang bagay gamit ang isang daliri para humingi nito o kaya'y para humingi ng tulong? (Halimbawa, nagtuturo sa pagkain o laruan na hindi niya abot?)", reverse: false },
    { no: 7, text: "Ang anak mo ba ay nagtuturo gamit ang isang daliri para ipakita sa iyo ang isang bagay na nakakuha ng kaniyang interes? (Halimbawa, pagturo sa eroplano sa himpapawid o sa isang malaking trak sa kalye?)", reverse: false },
    { no: 8, text: "Ang anak mo ba ay interesado sa ibang bata? (Halimbawa, siya ba ay nanunuod sa ibang bata, ngumingiti sa kanila, o lumalapit sa kanila?)", reverse: false },
    { no: 9, text: "Nagpapakita ba sayo ng mga bagay ang iyong anak sa pamamagitan ng pagdala ng mga ito sayo o paglapit ng bagay na ito sa iyong paningin. Hindi para humingi ng tulong kung hindi para ibigay sayo? (Halimbawa, pagpapakita sa iyo ng bulaklak o laruang animal o laruang trak?)", reverse: false },
    { no: 10, text: "Sinasagot ka ba ng iyong anak kapag tinatawag mo ang kaniyang pangalan? (Halimbawa, siya ba ay titingin, magsasalita o gagamitin ang boses para may magawang ingay, o ititigil ang kaniyang ginagawa kapag tinawag mo ang pangalan niya?)", reverse: false },
    { no: 11, text: "Kapag ngumiti ka sa anak mo, siya ba ay ngumingiti pabalik sayo?", reverse: false },
    { no: 12, text: "Naiinis o naiirita ba siya sa mga pang araw-araw na ingay? (Halimbawa, umiiyak o humihiyaw ba ang anak mo sa ingay gaya ng vacuum cleaner o malakas na musika?)", reverse: true },
    { no: 13, text: "Naglalakad ba ang iyong anak?", reverse: false },
    { no: 14, text: "Tinitingnan ka ba ng anak mo sa mata kapag kinakausap mo siya, o nilalaro, o binibihisan?", reverse: false },
    { no: 15, text: "Sinusubukan ba ng anak mo na gayahin ang mga ginagawa mo? (Halimbawa, pagkaway ng kamay ng paalam, o paggawa ng nakakatawang ingay tulad ng sayo?)", reverse: false },
    { no: 16, text: "Kapag lumingon ka para tingnan ang isang bagay, ang anak mo ba ay lilingon rin para makita ang iyong tinitingnan?", reverse: false },
    { no: 17, text: "Sinubukan ba ng anak na kunin ang iyong atensyon para panuorin siya? (Halimbawa, tumingin ba siya sa iyo para purihin mo siya, o sinasabi ba niyang \"Panoorin mo ako\"?)", reverse: false },
    { no: 18, text: "Naiintindihan ba ng anak mo pag may inuutos ka sa kanya? (Halimbawa, kapag di ka nagtuturo, maiintindihan ba niya ang \"ilagay mo ang libro sa ibaba ng upuan\" o \"dalhin mo sa akin ang kumot\"?)", reverse: false },
    { no: 19, text: "Kapag may bagong pangyayari, tinitingnan ba ng anak mo ang mukha mo para makita niya kung ano ang nararamdaman mo tungkol dito? (Halimbawa, kapag may narinig siyang kakaiba o nakakatawang ingay, o kapag may nakita siyang bagong laruan, titingnan ba niya ang mukha mo?)", reverse: false },
    { no: 20, text: "Mahilig ba ang iyong anak sa mga gawaing nangangailangan ng kilos o galaw? (Halimbawa, kapag dinuduyan o tinatalbog sa tuhod mo?)", reverse: false }
];

const EYE_SYMPTOMS = [
    { key: "blurred", label: "Blurred (malabo, maulap o mausok)" },
    { key: "floaters", label: "Floaters (may lumulutang)" },
    { key: "tearing", label: "Tearing (pagluluha)" },
    { key: "pain", label: "Pain (mahapdi, masakit o mabigat sa pakiramdam)" },
    { key: "redness", label: "Redness (namumula)" },
    { key: "glare", label: "Glare (nasisilaw)" },
    { key: "discharge", label: "Discharge (may muta)" },
    { key: "photopsia", label: "Photopsia (may kumikislap)" },
    { key: "itchiness", label: "Itchiness (makati)" },
    { key: "eye_injury", label: "Eye Injury (aksidente sa mata)" },
    { key: "foreign_body", label: "Foreign Body (puwing)" }
];

window.currentBookletData = null;

// Initialize Eye and MCHAT Tables
document.addEventListener('DOMContentLoaded', () => {
    initEyeSymptomsTable();
    initMChatQuestionsTable();
});

function initEyeSymptomsTable() {
    const tbody = document.getElementById('eyeSymptomsTbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    EYE_SYMPTOMS.forEach(s => {
        tbody.innerHTML += `
            <tr style="border-bottom:1px solid #e2e8f0;">
                <td style="padding:8px 12px; font-weight:600; color:#1e293b;">${s.label}</td>
                <td align="center"><input type="checkbox" id="eye_r_${s.key}" style="transform:scale(1.2); cursor:pointer;"></td>
                <td align="center"><input type="checkbox" id="eye_l_${s.key}" style="transform:scale(1.2); cursor:pointer;"></td>
                <td style="padding:6px 12px;"><input type="text" id="eye_rem_${s.key}" class="form-control" style="width:100%; padding:4px 8px; font-size:0.8rem;" placeholder="Remarks..."></td>
            </tr>
        `;
    });
}

function initMChatQuestionsTable() {
    const tbody = document.getElementById('mchatQuestionsTbody');
    if (!tbody) return;
    tbody.innerHTML = '';
    MCHAT_QUESTIONS.forEach(q => {
        tbody.innerHTML += `
            <tr style="border-bottom:1px solid #e2e8f0; transition:background 0.2s;" onmouseover="this.style.background='#f8fafc';" onmouseout="this.style.background='transparent';">
                <td align="center" style="padding:10px; font-weight:800; color:#475569;">${q.no}</td>
                <td style="padding:10px; line-height:1.5; color:#1e293b;">
                    ${q.text}
                    ${q.reverse ? '<span style="font-size:0.7rem; color:#b91c1c; font-weight:bold; margin-left:6px;">[Baliktad na pagsukat]</span>' : ''}
                </td>
                <td align="center" style="padding:10px;">
                    <input type="radio" name="mchat_q_${q.no}" value="OO" onchange="calculateMChatScore()" style="transform:scale(1.3); cursor:pointer;">
                </td>
                <td align="center" style="padding:10px;">
                    <input type="radio" name="mchat_q_${q.no}" value="HINDI" onchange="calculateMChatScore()" style="transform:scale(1.3); cursor:pointer;">
                </td>
            </tr>
        `;
    });
}

/**
 * Open the ECCD Booklet for a selected student
 */
window.openStudentBooklet = async function(childId) {
    document.getElementById('childSelect').value = childId;
    if (typeof loadChildAssessment === 'function') {
        await loadChildAssessment();
    }
    await loadChildBooklet(childId);
    switchTab('cover');
};

/**
 * Fetch and load complete ECCD Booklet data for the child
 */
window.loadChildBooklet = async function(childId) {
    if (!childId) return;

    const childObj = (typeof childrenList !== 'undefined') ? childrenList.find(c => c.id == childId) : null;
    
    // Show active student booklet bar
    const bar = document.getElementById('activeChildBookletBar');
    if (bar && childObj) {
        bar.style.display = 'flex';
        document.getElementById('activeChildName').innerText = `${childObj.last_name}, ${childObj.first_name} ${childObj.middle_initial || ''}`.trim();
        const init = ((childObj.first_name ? childObj.first_name[0] : '') + (childObj.last_name ? childObj.last_name[0] : '')).toUpperCase();
        document.getElementById('activeChildAvatar').innerHTML = childObj.img ? `<img src="${childObj.img}" style="width:100%; height:100%; object-fit:cover;">` : init;
        
        const isMorning = (childObj.shift || 'Morning').toLowerCase().includes('morning');
        document.getElementById('activeChildShiftBadge').innerHTML = isMorning
            ? '<span style="background:#e0f2fe; color:#0284c7; padding:4px 10px; border-radius:12px; font-size:0.75rem; font-weight:800;"><i class="fa-solid fa-sun"></i> Morning Shift</span>'
            : '<span style="background:#ffedd5; color:#ea580c; padding:4px 10px; border-radius:12px; font-size:0.75rem; font-weight:800;"><i class="fa-solid fa-cloud-sun"></i> Afternoon Shift</span>';

        document.getElementById('activeChildAgeText').innerText = childObj.age ? `${childObj.age} Years Old` : 'N/A';
        document.getElementById('activeChildDobText').innerText = childObj.dob || 'Not Set';
        
        const consentChildName = document.getElementById('consent_child_name_text');
        if (consentChildName) consentChildName.innerText = `${childObj.first_name} ${childObj.last_name}`;
    }

    // Unhide booklet navigation tabs
    const bookletTabs = ['tab-cover', 'tab-dashboard', 'tab-summary18', 'tab-graphs', 'tab-notes17', 'tab-mchat', 'tab-health', 'tab-intake'];
    bookletTabs.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'inline-flex';
    });

    try {
        const res = await fetch(`/api/eccd-booklet/by-child/${childId}/`);
        if (!res.ok) throw new Error("Failed to load booklet");
        const booklet = await res.json();
        window.currentBookletData = booklet;

        // 1. Populate Sociodemographic Profile
        const s = booklet.sociodemographic || {};
        if (document.getElementById('socio_child_name')) document.getElementById('socio_child_name').value = s.child_name || (childObj ? `${childObj.first_name} ${childObj.last_name}` : '');
        if (document.getElementById('socio_sex')) document.getElementById('socio_sex').value = s.sex || (childObj ? childObj.gender : '');
        if (document.getElementById('socio_dob')) document.getElementById('socio_dob').value = s.dob || (childObj ? childObj.dob : '');
        if (document.getElementById('socio_barangay')) document.getElementById('socio_barangay').value = s.barangay || (childObj ? childObj.barangay : '');
        if (document.getElementById('socio_city')) document.getElementById('socio_city').value = s.city || (childObj ? childObj.city_municipality : 'Lucena City');
        if (document.getElementById('socio_province')) document.getElementById('socio_province').value = s.province || 'Quezon';
        if (document.getElementById('socio_region')) document.getElementById('socio_region').value = s.region || 'Region IV-A';
        
        if (s.handedness) {
            const hRadio = document.querySelector(`input[name="socio_handedness"][value="${s.handedness}"]`);
            if (hRadio) hRadio.checked = true;
        }
        if (s.is_studying) {
            const stRadio = document.querySelector(`input[name="socio_is_studying"][value="${s.is_studying}"]`);
            if (stRadio) stRadio.checked = true;
        }
        if (document.getElementById('socio_school_name')) document.getElementById('socio_school_name').value = s.school_name || 'Barangay Market View 3 Child Development Center';
        if (document.getElementById('socio_father_name')) document.getElementById('socio_father_name').value = s.father_name || '';
        if (document.getElementById('socio_father_age')) document.getElementById('socio_father_age').value = s.father_age || '';
        if (document.getElementById('socio_father_occupation')) document.getElementById('socio_father_occupation').value = s.father_occupation || '';
        if (document.getElementById('socio_father_education')) document.getElementById('socio_father_education').value = s.father_education || '';
        if (document.getElementById('socio_mother_name')) document.getElementById('socio_mother_name').value = s.mother_name || '';
        if (document.getElementById('socio_mother_age')) document.getElementById('socio_mother_age').value = s.mother_age || '';
        if (document.getElementById('socio_mother_occupation')) document.getElementById('socio_mother_occupation').value = s.mother_occupation || '';
        if (document.getElementById('socio_mother_education')) document.getElementById('socio_mother_education').value = s.mother_education || '';
        if (document.getElementById('socio_siblings_count')) document.getElementById('socio_siblings_count').value = s.siblings_count || '';
        if (document.getElementById('socio_birth_order')) document.getElementById('socio_birth_order').value = s.birth_order || '1st';

        // 2. Populate Examiner's Notes
        const n = booklet.examiner_notes || {};
        ['1', '2', '3'].forEach(i => {
            const row = n[`eval_${i}`] || {};
            if (document.getElementById(`notes_examiner_${i}`)) document.getElementById(`notes_examiner_${i}`).value = row.examiner || '';
            if (document.getElementById(`notes_date_${i}`)) document.getElementById(`notes_date_${i}`).value = row.date || '';
            if (document.getElementById(`notes_place_${i}`)) document.getElementById(`notes_place_${i}`).value = row.place || 'BMV3 Child Development Center';
            if (document.getElementById(`notes_child_bg_${i}`)) document.getElementById(`notes_child_bg_${i}`).value = row.child_bg || '';
            if (document.getElementById(`notes_family_env_${i}`)) document.getElementById(`notes_family_env_${i}`).value = row.family_env || '';
            if (document.getElementById(`notes_stimulating_${i}`)) document.getElementById(`notes_stimulating_${i}`).value = row.stimulating || '';
            if (document.getElementById(`notes_home_env_${i}`)) document.getElementById(`notes_home_env_${i}`).value = row.home_env || '';
            if (document.getElementById(`notes_others_${i}`)) document.getElementById(`notes_others_${i}`).value = row.others || '';
        });

        // 3. Populate M-CHAT-R
        const mAnswers = (booklet.mchat_r && booklet.mchat_r.answers) ? booklet.mchat_r.answers : {};
        MCHAT_QUESTIONS.forEach(q => {
            const ans = mAnswers[q.no];
            if (ans) {
                const radio = document.querySelector(`input[name="mchat_q_${q.no}"][value="${ans}"]`);
                if (radio) radio.checked = true;
            }
        });
        calculateMChatScore();

        // 4. Populate Health & Growth
        const h = booklet.health_record || {};
        const g = booklet.growth_chart_data || {};
        const eye = booklet.eye_vision || {};

        if (g.vitamin_a) {
            const r = document.querySelector(`input[name="health_vitamin_a"][value="${g.vitamin_a}"]`);
            if (r) r.checked = true;
        }
        if (g.dental) {
            const r = document.querySelector(`input[name="health_dental"][value="${g.dental}"]`);
            if (r) r.checked = true;
        }
        if (g.deworming) {
            const r = document.querySelector(`input[name="health_deworming"][value="${g.deworming}"]`);
            if (r) r.checked = true;
        }

        // Illness Table
        const illnessTbody = document.getElementById('illnessTbody');
        if (illnessTbody) {
            illnessTbody.innerHTML = '';
            const illnesses = g.illnesses || [];
            if (illnesses.length === 0) {
                addIllnessRow();
            } else {
                illnesses.forEach(item => addIllnessRow(item));
            }
        }

        // Physician Form (Page 27)
        const mat = h.maternal_history || {};
        if (document.getElementById('mat_goiter')) document.getElementById('mat_goiter').checked = !!mat.goiter;
        if (document.getElementById('mat_diabetes')) document.getElementById('mat_diabetes').checked = !!mat.diabetes;
        if (document.getElementById('mat_measles')) document.getElementById('mat_measles').checked = !!mat.measles;
        if (document.getElementById('mat_hepatitis')) document.getElementById('mat_hepatitis').checked = !!mat.hepatitis;
        if (document.getElementById('mat_heart')) document.getElementById('mat_heart').checked = !!mat.heart;
        if (document.getElementById('mat_other')) document.getElementById('mat_other').value = mat.other || '';

        if (document.getElementById('del_type')) document.getElementById('del_type').value = h.delivery_type || 'Normal';
        if (document.getElementById('del_place')) document.getElementById('del_place').value = h.delivery_place || 'Hospital';
        if (document.getElementById('del_complications')) document.getElementById('del_complications').value = h.complications || '';
        if (document.getElementById('del_allergies')) document.getElementById('del_allergies').value = h.allergies || (childObj ? childObj.allergies : '');

        const imm = h.immunization || {};
        ['dpt', 'polio', 'bcg', 'measles', 'tetanus', 'hepa_b'].forEach(k => {
            if (document.getElementById(`imm_${k}`)) document.getElementById(`imm_${k}`).value = imm[k] || '';
        });

        if (h.deworming_status) {
            const r = document.querySelector(`input[name="deworm_radio"][value="${h.deworming_status}"]`);
            if (r) r.checked = true;
        }
        if (document.getElementById('deworm_date')) document.getElementById('deworm_date').value = h.deworming_date || '';

        const dis = h.disabilities || {};
        if (document.getElementById('dis_deformities')) document.getElementById('dis_deformities').checked = !!dis.deformities;
        if (document.getElementById('dis_deafness')) document.getElementById('dis_deafness').checked = !!dis.deafness;
        if (document.getElementById('dis_speech')) document.getElementById('dis_speech').checked = !!dis.speech;
        if (document.getElementById('dis_emotional')) document.getElementById('dis_emotional').checked = !!dis.emotional;

        const pe = h.physical_exam || {};
        ['heent', 'abdomen', 'gut', 'muscular', 'neuro'].forEach(k => {
            if (document.getElementById(`pe_${k}`)) document.getElementById(`pe_${k}`).value = pe[k] || 'Normal';
        });

        if (document.getElementById('physician_sig_name')) document.getElementById('physician_sig_name').value = h.physician_sig_name || '';
        if (document.getElementById('dental_sig_name')) document.getElementById('dental_sig_name').value = h.dental_sig_name || '';

        // Eye Assessment
        const sym = eye.symptoms || {};
        EYE_SYMPTOMS.forEach(s => {
            const sData = sym[s.key] || {};
            if (document.getElementById(`eye_r_${s.key}`)) document.getElementById(`eye_r_${s.key}`).checked = !!sData.r;
            if (document.getElementById(`eye_l_${s.key}`)) document.getElementById(`eye_l_${s.key}`).checked = !!sData.l;
            if (document.getElementById(`eye_rem_${s.key}`)) document.getElementById(`eye_rem_${s.key}`).value = sData.rem || '';
        });

        const va = eye.visual_acuity || {};
        ['aided_far', 'aided_near', 'unaided_far', 'unaided_near'].forEach(k => {
            const vData = va[k] || {};
            if (document.getElementById(`va_${k}_r`)) document.getElementById(`va_${k}_r`).value = vData.r || '';
            if (document.getElementById(`va_${k}_l`)) document.getElementById(`va_${k}_l`).value = vData.l || '';
            if (document.getElementById(`va_${k}_rem`)) document.getElementById(`va_${k}_rem`).value = vData.rem || '';
        });

        if (document.getElementById('eye_screener_name')) document.getElementById('eye_screener_name').value = eye.screener_name || '';
        if (document.getElementById('eye_exam_date')) document.getElementById('eye_exam_date').value = eye.exam_date || '';
        if (document.getElementById('eye_recommendations')) document.getElementById('eye_recommendations').value = eye.recommendations || '';
        if (document.getElementById('eye_practitioner_name')) document.getElementById('eye_practitioner_name').value = eye.practitioner_name || '';

        // 5. Populate Intake & Consent
        const itk = booklet.intake_form || {};
        if (document.getElementById('intake_religion')) document.getElementById('intake_religion').value = itk.religion || '';
        if (document.getElementById('intake_birthplace')) document.getElementById('intake_birthplace').value = itk.birthplace || '';
        if (document.getElementById('intake_nutritional_status')) document.getElementById('intake_nutritional_status').value = itk.nutritional_status || 'Normal';
        if (document.getElementById('intake_handicap')) document.getElementById('intake_handicap').value = itk.handicap || 'None';

        if (itk.birth_cert) {
            const r = document.querySelector(`input[name="intake_birth_cert"][value="${itk.birth_cert}"]`);
            if (r) r.checked = true;
        }

        const devInfo = itk.dev_indicators || {};
        ['motor', 'personal_social', 'cognitive', 'language', 'val_god', 'val_self', 'val_family', 'val_nonrelatives', 'val_community'].forEach(k => {
            if (document.getElementById(`dev_${k}`)) document.getElementById(`dev_${k}`).checked = !!devInfo[k];
        });

        const hc = itk.home_conditions || {};
        if (document.getElementById('home_detrimental_home')) document.getElementById('home_detrimental_home').value = hc.detrimental_home || '';
        if (document.getElementById('home_detrimental_neigh')) document.getElementById('home_detrimental_neigh').value = hc.detrimental_neighborhood || '';
        if (document.getElementById('home_distance')) document.getElementById('home_distance').value = hc.distance || '';
        if (document.getElementById('home_transpo')) document.getElementById('home_transpo').value = hc.transpo || '';
        if (document.getElementById('home_escort')) document.getElementById('home_escort').value = hc.escort || '';
        if (document.getElementById('home_receiver')) document.getElementById('home_receiver').value = hc.receiver || '';

        const peExp = itk.parental_expectations || {};
        for (let i = 1; i <= 7; i++) {
            if (document.getElementById(`pexpect_${i}`)) document.getElementById(`pexpect_${i}`).value = peExp[`q${i}`] || '';
        }

        const ev = itk.evaluation || {};
        if (document.getElementById('eval_eligibility')) document.getElementById('eval_eligibility').value = ev.eligibility || 'Eligible for Day Care Service Program';
        if (document.getElementById('eval_period')) document.getElementById('eval_period').value = ev.period || '1 School Year (10 months)';
        if (document.getElementById('eval_worker_name')) document.getElementById('eval_worker_name').value = ev.worker_name || '';
        if (document.getElementById('eval_social_worker_name')) document.getElementById('eval_social_worker_name').value = ev.social_worker_name || '';

        // Family Composition Table
        const fcTbody = document.getElementById('familyCompTbody');
        if (fcTbody) {
            fcTbody.innerHTML = '';
            const members = itk.family_members || [];
            if (members.length === 0) {
                addFamilyMemberRow();
            } else {
                members.forEach(m => addFamilyMemberRow(m));
            }
        }

        // Consent Form
        const cf = booklet.consent_form || {};
        if (document.getElementById('consent_father_name')) document.getElementById('consent_father_name').value = cf.father_name || '';
        if (document.getElementById('consent_mother_name')) document.getElementById('consent_mother_name').value = cf.mother_name || '';
        if (document.getElementById('consent_residence')) document.getElementById('consent_residence').value = cf.residence || 'Barangay Market View 3, Lucena City';
        if (document.getElementById('consent_birthdate')) document.getElementById('consent_birthdate').value = cf.birthdate || (childObj ? childObj.dob : '');
        if (document.getElementById('consent_birthplace')) document.getElementById('consent_birthplace').value = cf.birthplace || '';
        if (document.getElementById('consent_referred_to')) document.getElementById('consent_referred_to').value = cf.referred_to || 'BMV3 Child Development Center';
        if (document.getElementById('consent_referred_by')) document.getElementById('consent_referred_by').value = cf.referred_by || '';
        if (document.getElementById('consent_period')) document.getElementById('consent_period').value = cf.period || '1 School Year';
        if (document.getElementById('consent_issued_date')) document.getElementById('consent_issued_date').value = cf.issued_date || '';
        if (document.getElementById('consent_issued_place')) document.getElementById('consent_issued_place').value = cf.issued_place || 'Lucena City, Quezon';
        if (document.getElementById('consent_witness_social')) document.getElementById('consent_witness_social').value = cf.witness_social || '';
        if (document.getElementById('consent_witness_worker')) document.getElementById('consent_witness_worker').value = cf.witness_worker || '';

        // Behavior Records Table
        const behTbody = document.getElementById('behaviorRecordsTbody');
        if (behTbody) {
            behTbody.innerHTML = '';
            const behList = booklet.behavior_records || [];
            if (behList.length === 0) {
                addBehaviorRow();
            } else {
                behList.forEach(b => addBehaviorRow(b));
            }
        }

        // Render Page 18, 19, 20 & Growth Curve
        renderPage18Table();
        renderPage19Graph();
        renderPage20Graph();
        renderGrowthChartSvg();
        // In teacher portal, default parent forms to view-only mode
        if (!window.location.pathname.includes('/parent/')) {
            window.setTeacherBookletInputsEditable(false);
        }

    } catch (err) {
        console.error("Error loading booklet:", err);
    }
};

// --- Teacher Booklet Edit Mode & Parent Warning Functions ---
window.isTeacherBookletEditMode = false;

window.setTeacherBookletInputsEditable = function(editable) {
    if (window.location.pathname.includes('/parent/')) return;
    
    window.isTeacherBookletEditMode = editable;
    const parentSections = ['content-cover', 'content-mchat', 'content-health', 'content-intake'];
    parentSections.forEach(secId => {
        const sec = document.getElementById(secId);
        if (!sec) return;
        sec.querySelectorAll('input, select, textarea').forEach(el => {
            el.disabled = !editable;
        });
    });

    const editBtn = document.getElementById('btnToggleTeacherBookletEdit');
    const statusNotice = document.getElementById('teacherBookletStatusNotice');
    const modeBadge = document.getElementById('teacherBookletModeBadge');

    if (editBtn) {
        if (editable) {
            editBtn.innerHTML = '<i class="fa-solid fa-lock"></i> Lock & Cancel Edit';
            editBtn.style.background = '#64748b';
            editBtn.title = "Cancel edit mode and restore read-only view";
        } else {
            editBtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i> Edit Answers';
            editBtn.style.background = '#f59e0b';
            editBtn.title = "Click to unlock and correct parent responses";
        }
    }

    if (statusNotice && modeBadge) {
        statusNotice.style.display = 'flex';
        const spanEl = statusNotice.querySelector('span');
        if (editable) {
            statusNotice.style.background = '#fffbeb';
            statusNotice.style.borderColor = '#fef3c7';
            statusNotice.style.color = '#b45309';
            if (spanEl) spanEl.innerHTML = '<strong>Teacher Edit Mode Enabled:</strong> You can now modify parent entries. Click <strong>Save Changes</strong> above to apply corrections.';
            modeBadge.innerText = 'Edit Mode Active';
            modeBadge.style.background = '#fef3c7';
            modeBadge.style.color = '#92400e';
        } else {
            statusNotice.style.background = '#f0fdf4';
            statusNotice.style.borderColor = '#bbf7d0';
            statusNotice.style.color = '#166534';
            if (spanEl) spanEl.innerHTML = '<strong>Viewing Parent Responses:</strong> Forms are displayed in read-only mode. Click <strong>Edit Answers</strong> above if you need to correct any parent entries.';
            modeBadge.innerText = 'Read-Only Mode';
            modeBadge.style.background = '#dcfce7';
            modeBadge.style.color = '#15803d';
        }
    }
};

window.toggleTeacherBookletEdit = function() {
    window.setTeacherBookletInputsEditable(!window.isTeacherBookletEditMode);
};

window.sendBookletParentWarning = async function() {
    const childId = document.getElementById('childSelect') ? document.getElementById('childSelect').value : null;
    if (!childId) {
        alert("Please select a student first.");
        return;
    }
    const student = (typeof childrenList !== 'undefined') ? childrenList.find(c => c.id == childId) : null;
    const studentName = student ? `${student.first_name} ${student.last_name}` : 'the pupil';
    
    const confirmMsg = `Send official notification and warning reminder to ${studentName}'s parents to complete the ECCD Booklet forms?`;
    if (!confirm(confirmMsg)) return;

    const now = new Date();
    const todayLocalYMD = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const reminderBody = `URGENT: Please Complete ECCD Booklet (Child's Record 2) — Dear Parent, please review and complete the required ECCD Booklet sections (Sociodemographics, M-CHAT-R Screening, Health & Growth History, and Intake Consent Form) for ${studentName} via your Parent Portal.`;

    // 1. Persist directly to real Django database (/api/engagement/) so Parent receives real-time notification on ANY browser/device!
    let dbSaved = false;
    try {
        let csrf = '';
        if (typeof getCookie === 'function') {
            csrf = getCookie('csrftoken');
        } else {
            const m = document.cookie.match(/csrftoken=([^;]+)/);
            if (m) csrf = decodeURIComponent(m[1]);
        }
        const res = await fetch('/api/engagement/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': csrf
            },
            body: JSON.stringify({
                child: Number(childId),
                date: todayLocalYMD,
                behavior: 'ECCD Reminder',
                notes: reminderBody
            })
        });
        if (res.ok) dbSaved = true;
    } catch (err) {
        console.error('Failed to save parent reminder to database:', err);
    }

    // 2. Also keep localStorage mirror for instant local UI sync
    let reportsDB = JSON.parse(localStorage.getItem('bmv3_reports')) || {};
    if (!reportsDB[childId]) reportsDB[childId] = [];

    const noticeDate = now.toLocaleDateString('en-US', {weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'});
    reportsDB[childId].unshift({
        title: "URGENT: Please Complete ECCD Booklet (Child's Record 2)",
        date: noticeDate,
        body: `Dear Parent,\n\nThis is an official advisory from the Daycare Center Teacher. Please fill out and complete the required ECCD Booklet sections (Sociodemographics, M-CHAT-R Screening, Health & Growth History, and Intake Consent Form) for ${studentName}.\n\nThese forms are required by DepEd to evaluate your child's developmental profile. You can complete them anytime via the ECCD Booklet tab on your parent portal.\n\nThank you,\nBMV3 Child Development Center`
    });
    localStorage.setItem('bmv3_reports', JSON.stringify(reportsDB));

    let reportHistory = JSON.parse(localStorage.getItem('bmv3_report_history')) || [];
    reportHistory.unshift({
        title: `ECCD Booklet Completion Notice sent to Parent of ${studentName}`,
        info: `Official advisory sent to parent notification bell and inbox reminding them to submit booklet forms.`,
        date: now.toLocaleString()
    });
    localStorage.setItem('bmv3_report_history', JSON.stringify(reportHistory));

    if (dbSaved) {
        alert(`Reminder sent! ${studentName}'s parents will immediately see this urgent ECCD Booklet alert in their Notification Bell and Message Inbox.`);
    } else {
        alert(`Warning: Could not reach the server to save the reminder. Please check your connection and try again.`);
    }
};

/**
 * Save all updated ECCD Booklet records to the backend
 */
window.saveBooklet = async function() {
    const childId = document.getElementById('childSelect').value;
    if (!childId) {
        alert("Please select a child to save booklet details.");
        return;
    }

    // Collect Sociodemographic
    const handednessChecked = document.querySelector('input[name="socio_handedness"]:checked');
    const studyingChecked = document.querySelector('input[name="socio_is_studying"]:checked');
    const socio = {
        child_name: document.getElementById('socio_child_name') ? document.getElementById('socio_child_name').value : '',
        sex: document.getElementById('socio_sex') ? document.getElementById('socio_sex').value : '',
        dob: document.getElementById('socio_dob') ? document.getElementById('socio_dob').value : '',
        barangay: document.getElementById('socio_barangay') ? document.getElementById('socio_barangay').value : '',
        city: document.getElementById('socio_city') ? document.getElementById('socio_city').value : '',
        province: document.getElementById('socio_province') ? document.getElementById('socio_province').value : '',
        region: document.getElementById('socio_region') ? document.getElementById('socio_region').value : '',
        handedness: handednessChecked ? handednessChecked.value : '',
        is_studying: studyingChecked ? studyingChecked.value : 'Yes',
        school_name: document.getElementById('socio_school_name') ? document.getElementById('socio_school_name').value : '',
        father_name: document.getElementById('socio_father_name') ? document.getElementById('socio_father_name').value : '',
        father_age: document.getElementById('socio_father_age') ? document.getElementById('socio_father_age').value : '',
        father_occupation: document.getElementById('socio_father_occupation') ? document.getElementById('socio_father_occupation').value : '',
        father_education: document.getElementById('socio_father_education') ? document.getElementById('socio_father_education').value : '',
        mother_name: document.getElementById('socio_mother_name') ? document.getElementById('socio_mother_name').value : '',
        mother_age: document.getElementById('socio_mother_age') ? document.getElementById('socio_mother_age').value : '',
        mother_occupation: document.getElementById('socio_mother_occupation') ? document.getElementById('socio_mother_occupation').value : '',
        mother_education: document.getElementById('socio_mother_education') ? document.getElementById('socio_mother_education').value : '',
        siblings_count: document.getElementById('socio_siblings_count') ? document.getElementById('socio_siblings_count').value : '',
        birth_order: document.getElementById('socio_birth_order') ? document.getElementById('socio_birth_order').value : ''
    };

    // Collect Examiner's Notes
    const notes = {};
    ['1', '2', '3'].forEach(i => {
        notes[`eval_${i}`] = {
            examiner: document.getElementById(`notes_examiner_${i}`) ? document.getElementById(`notes_examiner_${i}`).value : '',
            date: document.getElementById(`notes_date_${i}`) ? document.getElementById(`notes_date_${i}`).value : '',
            place: document.getElementById(`notes_place_${i}`) ? document.getElementById(`notes_place_${i}`).value : '',
            child_bg: document.getElementById(`notes_child_bg_${i}`) ? document.getElementById(`notes_child_bg_${i}`).value : '',
            family_env: document.getElementById(`notes_family_env_${i}`) ? document.getElementById(`notes_family_env_${i}`).value : '',
            stimulating: document.getElementById(`notes_stimulating_${i}`) ? document.getElementById(`notes_stimulating_${i}`).value : '',
            home_env: document.getElementById(`notes_home_env_${i}`) ? document.getElementById(`notes_home_env_${i}`).value : '',
            others: document.getElementById(`notes_others_${i}`) ? document.getElementById(`notes_others_${i}`).value : ''
        };
    });

    // Collect M-CHAT-R
    const mAnswers = {};
    let mScore = 0;
    MCHAT_QUESTIONS.forEach(q => {
        const sel = document.querySelector(`input[name="mchat_q_${q.no}"]:checked`);
        if (sel) {
            mAnswers[q.no] = sel.value;
            if (q.reverse) {
                if (sel.value === 'OO') mScore++;
            } else {
                if (sel.value === 'HINDI') mScore++;
            }
        }
    });
    const mchat = {
        answers: mAnswers,
        risk_score: mScore,
        risk_level: mScore <= 2 ? 'Low Risk' : (mScore <= 7 ? 'Medium Risk' : 'High Risk')
    };

    // Collect Health & Growth
    const vitA = document.querySelector('input[name="health_vitamin_a"]:checked');
    const dental = document.querySelector('input[name="health_dental"]:checked');
    const deworm = document.querySelector('input[name="health_deworming"]:checked');
    
    const illnessRows = [];
    document.querySelectorAll('#illnessTbody tr').forEach(tr => {
        const type = tr.querySelector('.illness-type') ? tr.querySelector('.illness-type').value : '';
        const dt = tr.querySelector('.illness-date') ? tr.querySelector('.illness-date').value : '';
        const interv = tr.querySelector('.illness-interv') ? tr.querySelector('.illness-interv').value : '';
        if (type || dt) illnessRows.push({ type, date: dt, intervention: interv });
    });

    const existingGrowth = (window.currentBookletData && window.currentBookletData.growth_chart_data) || {};
    const growth = {
        ...existingGrowth,
        vitamin_a: vitA ? vitA.value : '',
        dental: dental ? dental.value : '',
        deworming: deworm ? deworm.value : '',
        illnesses: illnessRows
    };

    const dewormStat = document.querySelector('input[name="deworm_radio"]:checked');
    const health = {
        maternal_history: {
            goiter: document.getElementById('mat_goiter') ? document.getElementById('mat_goiter').checked : false,
            diabetes: document.getElementById('mat_diabetes') ? document.getElementById('mat_diabetes').checked : false,
            measles: document.getElementById('mat_measles') ? document.getElementById('mat_measles').checked : false,
            hepatitis: document.getElementById('mat_hepatitis') ? document.getElementById('mat_hepatitis').checked : false,
            heart: document.getElementById('mat_heart') ? document.getElementById('mat_heart').checked : false,
            other: document.getElementById('mat_other') ? document.getElementById('mat_other').value : ''
        },
        delivery_type: document.getElementById('del_type') ? document.getElementById('del_type').value : 'Normal',
        delivery_place: document.getElementById('del_place') ? document.getElementById('del_place').value : 'Hospital',
        complications: document.getElementById('del_complications') ? document.getElementById('del_complications').value : '',
        allergies: document.getElementById('del_allergies') ? document.getElementById('del_allergies').value : '',
        immunization: {
            dpt: document.getElementById('imm_dpt') ? document.getElementById('imm_dpt').value : '',
            polio: document.getElementById('imm_polio') ? document.getElementById('imm_polio').value : '',
            bcg: document.getElementById('imm_bcg') ? document.getElementById('imm_bcg').value : '',
            measles: document.getElementById('imm_measles') ? document.getElementById('imm_measles').value : '',
            tetanus: document.getElementById('imm_tetanus') ? document.getElementById('imm_tetanus').value : '',
            hepa_b: document.getElementById('imm_hepa_b') ? document.getElementById('imm_hepa_b').value : ''
        },
        deworming_status: dewormStat ? dewormStat.value : '',
        deworming_date: document.getElementById('deworm_date') ? document.getElementById('deworm_date').value : '',
        disabilities: {
            deformities: document.getElementById('dis_deformities') ? document.getElementById('dis_deformities').checked : false,
            deafness: document.getElementById('dis_deafness') ? document.getElementById('dis_deafness').checked : false,
            speech: document.getElementById('dis_speech') ? document.getElementById('dis_speech').checked : false,
            emotional: document.getElementById('dis_emotional') ? document.getElementById('dis_emotional').checked : false
        },
        physical_exam: {
            heent: document.getElementById('pe_heent') ? document.getElementById('pe_heent').value : 'Normal',
            abdomen: document.getElementById('pe_abdomen') ? document.getElementById('pe_abdomen').value : 'Normal',
            gut: document.getElementById('pe_gut') ? document.getElementById('pe_gut').value : 'Normal',
            muscular: document.getElementById('pe_muscular') ? document.getElementById('pe_muscular').value : 'Normal',
            neuro: document.getElementById('pe_neuro') ? document.getElementById('pe_neuro').value : 'Normal'
        },
        physician_sig_name: document.getElementById('physician_sig_name') ? document.getElementById('physician_sig_name').value : '',
        dental_sig_name: document.getElementById('dental_sig_name') ? document.getElementById('dental_sig_name').value : ''
    };

    // Eye Assessment
    const eyeSym = {};
    EYE_SYMPTOMS.forEach(s => {
        eyeSym[s.key] = {
            r: document.getElementById(`eye_r_${s.key}`) ? document.getElementById(`eye_r_${s.key}`).checked : false,
            l: document.getElementById(`eye_l_${s.key}`) ? document.getElementById(`eye_l_${s.key}`).checked : false,
            rem: document.getElementById(`eye_rem_${s.key}`) ? document.getElementById(`eye_rem_${s.key}`).value : ''
        };
    });
    const eye = {
        symptoms: eyeSym,
        visual_acuity: {
            aided_far: { r: document.getElementById('va_aided_far_r').value, l: document.getElementById('va_aided_far_l').value, rem: document.getElementById('va_aided_far_rem').value },
            aided_near: { r: document.getElementById('va_aided_near_r').value, l: document.getElementById('va_aided_near_l').value, rem: document.getElementById('va_aided_near_rem').value },
            unaided_far: { r: document.getElementById('va_unaided_far_r').value, l: document.getElementById('va_unaided_far_l').value, rem: document.getElementById('va_unaided_far_rem').value },
            unaided_near: { r: document.getElementById('va_unaided_near_r').value, l: document.getElementById('va_unaided_near_l').value, rem: document.getElementById('va_unaided_near_rem').value }
        },
        screener_name: document.getElementById('eye_screener_name') ? document.getElementById('eye_screener_name').value : '',
        exam_date: document.getElementById('eye_exam_date') ? document.getElementById('eye_exam_date').value : '',
        recommendations: document.getElementById('eye_recommendations') ? document.getElementById('eye_recommendations').value : '',
        practitioner_name: document.getElementById('eye_practitioner_name') ? document.getElementById('eye_practitioner_name').value : ''
    };

    // Intake & Family Composition
    const famRows = [];
    document.querySelectorAll('#familyCompTbody tr').forEach(tr => {
        const name = tr.querySelector('.fam-name') ? tr.querySelector('.fam-name').value : '';
        const age = tr.querySelector('.fam-age') ? tr.querySelector('.fam-age').value : '';
        const sex = tr.querySelector('.fam-sex') ? tr.querySelector('.fam-sex').value : '';
        const civil = tr.querySelector('.fam-civil') ? tr.querySelector('.fam-civil').value : '';
        const rel = tr.querySelector('.fam-rel') ? tr.querySelector('.fam-rel').value : '';
        const educ = tr.querySelector('.fam-educ') ? tr.querySelector('.fam-educ').value : '';
        const occ = tr.querySelector('.fam-occ') ? tr.querySelector('.fam-occ').value : '';
        const inc = tr.querySelector('.fam-inc') ? tr.querySelector('.fam-inc').value : '';
        if (name) famRows.push({ name, age, sex, civil, rel, educ, occ, inc });
    });

    const bCert = document.querySelector('input[name="intake_birth_cert"]:checked');
    const pExp = {};
    for (let i = 1; i <= 7; i++) {
        pExp[`q${i}`] = document.getElementById(`pexpect_${i}`) ? document.getElementById(`pexpect_${i}`).value : '';
    }

    const intake = {
        religion: document.getElementById('intake_religion') ? document.getElementById('intake_religion').value : '',
        birthplace: document.getElementById('intake_birthplace') ? document.getElementById('intake_birthplace').value : '',
        nutritional_status: document.getElementById('intake_nutritional_status') ? document.getElementById('intake_nutritional_status').value : '',
        handicap: document.getElementById('intake_handicap') ? document.getElementById('intake_handicap').value : '',
        birth_cert: bCert ? bCert.value : 'Available',
        family_members: famRows,
        dev_indicators: {
            motor: document.getElementById('dev_motor') ? document.getElementById('dev_motor').checked : false,
            personal_social: document.getElementById('dev_personal_social') ? document.getElementById('dev_personal_social').checked : false,
            cognitive: document.getElementById('dev_cognitive') ? document.getElementById('dev_cognitive').checked : false,
            language: document.getElementById('dev_language') ? document.getElementById('dev_language').checked : false,
            val_god: document.getElementById('dev_val_god') ? document.getElementById('dev_val_god').checked : false,
            val_self: document.getElementById('dev_val_self') ? document.getElementById('dev_val_self').checked : false,
            val_family: document.getElementById('dev_val_family') ? document.getElementById('dev_val_family').checked : false,
            val_nonrelatives: document.getElementById('dev_val_nonrelatives') ? document.getElementById('dev_val_nonrelatives').checked : false,
            val_community: document.getElementById('dev_val_community') ? document.getElementById('dev_val_community').checked : false
        },
        home_conditions: {
            detrimental_home: document.getElementById('home_detrimental_home') ? document.getElementById('home_detrimental_home').value : '',
            detrimental_neighborhood: document.getElementById('home_detrimental_neigh') ? document.getElementById('home_detrimental_neigh').value : '',
            distance: document.getElementById('home_distance') ? document.getElementById('home_distance').value : '',
            transpo: document.getElementById('home_transpo') ? document.getElementById('home_transpo').value : '',
            escort: document.getElementById('home_escort') ? document.getElementById('home_escort').value : '',
            receiver: document.getElementById('home_receiver') ? document.getElementById('home_receiver').value : ''
        },
        parental_expectations: pExp,
        evaluation: {
            eligibility: document.getElementById('eval_eligibility') ? document.getElementById('eval_eligibility').value : '',
            period: document.getElementById('eval_period') ? document.getElementById('eval_period').value : '',
            worker_name: document.getElementById('eval_worker_name') ? document.getElementById('eval_worker_name').value : '',
            social_worker_name: document.getElementById('eval_social_worker_name') ? document.getElementById('eval_social_worker_name').value : ''
        }
    };

    // Consent Form
    const consent = {
        father_name: document.getElementById('consent_father_name') ? document.getElementById('consent_father_name').value : '',
        mother_name: document.getElementById('consent_mother_name') ? document.getElementById('consent_mother_name').value : '',
        residence: document.getElementById('consent_residence') ? document.getElementById('consent_residence').value : '',
        birthdate: document.getElementById('consent_birthdate') ? document.getElementById('consent_birthdate').value : '',
        birthplace: document.getElementById('consent_birthplace') ? document.getElementById('consent_birthplace').value : '',
        referred_to: document.getElementById('consent_referred_to') ? document.getElementById('consent_referred_to').value : '',
        referred_by: document.getElementById('consent_referred_by') ? document.getElementById('consent_referred_by').value : '',
        period: document.getElementById('consent_period') ? document.getElementById('consent_period').value : '',
        issued_date: document.getElementById('consent_issued_date') ? document.getElementById('consent_issued_date').value : '',
        issued_place: document.getElementById('consent_issued_place') ? document.getElementById('consent_issued_place').value : '',
        witness_social: document.getElementById('consent_witness_social') ? document.getElementById('consent_witness_social').value : '',
        witness_worker: document.getElementById('consent_witness_worker') ? document.getElementById('consent_witness_worker').value : ''
    };

    // Behavior Records
    const behRows = [];
    document.querySelectorAll('#behaviorRecordsTbody tr').forEach(tr => {
        const dt = tr.querySelector('.beh-date') ? tr.querySelector('.beh-date').value : '';
        const obs = tr.querySelector('.beh-obs') ? tr.querySelector('.beh-obs').value : '';
        const disc = tr.querySelector('.beh-disc') ? tr.querySelector('.beh-disc').value : '';
        if (dt || obs) behRows.push({ date: dt, observation: obs, discussion: disc });
    });

    const payload = {
        sociodemographic: socio,
        examiner_notes: notes,
        mchat_r: mchat,
        growth_chart_data: growth,
        health_record: health,
        eye_vision: eye,
        intake_form: intake,
        consent_form: consent,
        behavior_records: behRows
    };

    try {
        const resp = await fetch(`/api/eccd-booklet/by-child/${childId}/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': getCookie('csrftoken')
            },
            body: JSON.stringify(payload)
        });
        const result = await resp.json();
        if (result.success) {
            showToastMessage("ECCD Booklet changes saved successfully!", "success");
        } else {
            alert("Failed to save changes. Please try again.");
        }
    } catch (e) {
        console.error(e);
        alert("Network error occurred while saving booklet.");
    }
};

/**
 * Toast Notification Helper
 */
function showToastMessage(msg, type = 'success') {
    const existing = document.getElementById('eccdToastBox');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'eccdToastBox';
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: ${type === 'success' ? '#15803d' : '#b91c1c'};
        color: white;
        padding: 14px 24px;
        border-radius: 8px;
        box-shadow: 0 4px 14px rgba(0,0,0,0.2);
        font-weight: 700;
        font-size: 0.95rem;
        z-index: 99999;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: fadeIn 0.3s ease;
    `;
    toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${msg}`;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.4s';
        setTimeout(() => toast.remove(), 400);
    }, 3200);
}

/**
 * Real-time M-CHAT-R Risk Calculator
 */
window.calculateMChatScore = function() {
    let score = 0;
    let answeredCount = 0;

    MCHAT_QUESTIONS.forEach(q => {
        const sel = document.querySelector(`input[name="mchat_q_${q.no}"]:checked`);
        if (sel) {
            answeredCount++;
            if (q.reverse) {
                if (sel.value === 'OO') score++;
            } else {
                if (sel.value === 'HINDI') score++;
            }
        }
    });

    const badge = document.getElementById('mchatTotalScoreBadge');
    const levelText = document.getElementById('mchatRiskLevel');
    const descText = document.getElementById('mchatRiskDesc');
    const alertBox = document.getElementById('mchatRiskAlert');
    const icon = document.getElementById('mchatRiskIcon');

    if (!badge) return;

    badge.innerText = `${score} / 20`;

    if (score <= 2) {
        // Low Risk
        badge.style.background = '#15803d';
        if (alertBox) { alertBox.style.background = '#f0fdf4'; alertBox.style.borderColor = '#bbf7d0'; }
        if (levelText) { levelText.innerText = 'Mababang Panganib (Low Risk)'; levelText.style.color = '#14532d'; }
        if (descText) descText.innerText = 'Kabuuang puntos 0-2: Karaniwang pag-unlad ang ipinapahiwatig. Ipagpatuloy ang pagsubaybay sa regular na pag-aaral.';
        if (icon) { icon.style.background = '#16a34a'; icon.innerHTML = '<i class="fa-solid fa-check"></i>'; }
    } else if (score <= 7) {
        // Medium Risk
        badge.style.background = '#d97706';
        if (alertBox) { alertBox.style.background = '#fffbeb'; alertBox.style.borderColor = '#fde68a'; }
        if (levelText) { levelText.innerText = 'Katamtamang Panganib (Medium Risk)'; levelText.style.color = '#92400e'; }
        if (descText) descText.innerText = 'Kabuuang puntos 3-7: Inirerekomenda ang follow-up screening o konsultasyon sa Child Development Specialist / Pediatrician.';
        if (icon) { icon.style.background = '#f59e0b'; icon.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i>'; }
    } else {
        // High Risk
        badge.style.background = '#b91c1c';
        if (alertBox) { alertBox.style.background = '#fef2f2'; alertBox.style.borderColor = '#fecaca'; }
        if (levelText) { levelText.innerText = 'Mataas na Panganib (High Risk)'; levelText.style.color = '#991b1b'; }
        if (descText) descText.innerText = 'Kabuuang puntos 8-20: Agarang pagsangguni sa Developmental Pediatrician para sa komprehensibong clinical diagnostic assessment at early intervention.';
        if (icon) { icon.style.background = '#dc2626'; icon.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i>'; }
    }
};

/**
 * Sub-tab switchers
 */
window.switchGraphPage = function(pageNum) {
    const btn19 = document.getElementById('btnGraphPage19');
    const btn20 = document.getElementById('btnGraphPage20');
    const sec19 = document.getElementById('graphSectionPage19');
    const sec20 = document.getElementById('graphSectionPage20');

    if (pageNum === 19) {
        btn19.style.background = '#043263';
        btn19.style.color = 'white';
        btn20.style.background = 'transparent';
        btn20.style.color = '#64748b';
        sec19.style.display = 'block';
        sec20.style.display = 'none';
        renderPage19Graph();
    } else {
        btn20.style.background = '#043263';
        btn20.style.color = 'white';
        btn19.style.background = 'transparent';
        btn19.style.color = '#64748b';
        sec20.style.display = 'block';
        sec19.style.display = 'none';
        renderPage20Graph();
    }
};

window.switchHealthSubTab = function(sub) {
    ['Growth', 'Record', 'Eye'].forEach(k => {
        const btn = document.getElementById(`btnSubHealth${k}`);
        if (btn) {
            btn.style.background = 'transparent';
            btn.style.color = '#64748b';
        }
    });
    document.getElementById('healthSubSectionGrowth').style.display = 'none';
    document.getElementById('healthSubSectionRecord').style.display = 'none';
    document.getElementById('healthSubSectionEye').style.display = 'none';

    if (sub === 'growth') {
        document.getElementById('btnSubHealthGrowth').style.background = '#043263';
        document.getElementById('btnSubHealthGrowth').style.color = 'white';
        document.getElementById('healthSubSectionGrowth').style.display = 'block';
        renderGrowthChartSvg();
    } else if (sub === 'record') {
        document.getElementById('btnSubHealthRecord').style.background = '#043263';
        document.getElementById('btnSubHealthRecord').style.color = 'white';
        document.getElementById('healthSubSectionRecord').style.display = 'block';
    } else if (sub === 'eye') {
        document.getElementById('btnSubHealthEye').style.background = '#043263';
        document.getElementById('btnSubHealthEye').style.color = 'white';
        document.getElementById('healthSubSectionEye').style.display = 'block';
    }
};

window.switchIntakeSubTab = function(sub) {
    ['Form', 'Consent', 'Behavior'].forEach(k => {
        const btn = document.getElementById(`btnSubIntake${k}`);
        if (btn) {
            btn.style.background = 'transparent';
            btn.style.color = '#64748b';
        }
    });
    document.getElementById('intakeSubSectionIntake').style.display = 'none';
    document.getElementById('intakeSubSectionConsent').style.display = 'none';
    document.getElementById('intakeSubSectionBehavior').style.display = 'none';

    if (sub === 'intake') {
        document.getElementById('btnSubIntakeForm').style.background = '#043263';
        document.getElementById('btnSubIntakeForm').style.color = 'white';
        document.getElementById('intakeSubSectionIntake').style.display = 'block';
    } else if (sub === 'consent') {
        document.getElementById('btnSubConsent').style.background = '#043263';
        document.getElementById('btnSubConsent').style.color = 'white';
        document.getElementById('intakeSubSectionConsent').style.display = 'block';
    } else if (sub === 'behavior') {
        document.getElementById('btnSubBehavior').style.background = '#043263';
        document.getElementById('btnSubBehavior').style.color = 'white';
        document.getElementById('intakeSubSectionBehavior').style.display = 'block';
    }
};

/**
 * Dynamic Table Row Adders / Removers
 */
window.addFamilyMemberRow = function(data = {}) {
    const tbody = document.getElementById('familyCompTbody');
    if (!tbody) return;
    const tr = document.createElement('tr');
    tr.style.borderBottom = '1px solid #e2e8f0';
    tr.innerHTML = `
        <td style="padding:4px;"><input type="text" class="form-control fam-name" style="width:100%; padding:4px;" value="${data.name || ''}" placeholder="Full Name"></td>
        <td style="padding:4px;"><input type="number" class="form-control fam-age" style="width:100%; padding:4px; text-align:center;" value="${data.age || ''}"></td>
        <td style="padding:4px;">
            <select class="form-control fam-sex" style="width:100%; padding:4px;">
                <option value="M" ${data.sex === 'M' ? 'selected' : ''}>M</option>
                <option value="F" ${data.sex === 'F' ? 'selected' : ''}>F</option>
            </select>
        </td>
        <td style="padding:4px;"><input type="text" class="form-control fam-civil" style="width:100%; padding:4px; text-align:center;" value="${data.civil || 'Single'}"></td>
        <td style="padding:4px;"><input type="text" class="form-control fam-rel" style="width:100%; padding:4px;" value="${data.rel || ''}" placeholder="e.g. Sibling"></td>
        <td style="padding:4px;"><input type="text" class="form-control fam-educ" style="width:100%; padding:4px;" value="${data.educ || ''}" placeholder="Education"></td>
        <td style="padding:4px;"><input type="text" class="form-control fam-occ" style="width:100%; padding:4px;" value="${data.occ || ''}" placeholder="Occupation"></td>
        <td style="padding:4px;"><input type="text" class="form-control fam-inc" style="width:100%; padding:4px;" value="${data.inc || ''}" placeholder="Income"></td>
        <td align="center" style="padding:4px;"><button type="button" onclick="this.closest('tr').remove()" style="background:none; border:none; color:#ef4444; cursor:pointer;"><i class="fa-solid fa-trash"></i></button></td>
    `;
    tbody.appendChild(tr);
};

window.addIllnessRow = function(data = {}) {
    const tbody = document.getElementById('illnessTbody');
    if (!tbody) return;
    const tr = document.createElement('tr');
    tr.style.borderBottom = '1px solid #e2e8f0';
    tr.innerHTML = `
        <td style="padding:6px;"><input type="text" class="form-control illness-type" style="width:100%; padding:4px;" value="${data.type || ''}" placeholder="e.g. Bronchitis"></td>
        <td style="padding:6px;"><input type="date" class="form-control illness-date" style="width:100%; padding:4px;" value="${data.date || ''}"></td>
        <td style="padding:6px;"><input type="text" class="form-control illness-interv" style="width:100%; padding:4px;" value="${data.intervention || ''}" placeholder="Antibiotics / Doctor check"></td>
        <td align="center" style="padding:6px;"><button type="button" onclick="this.closest('tr').remove()" style="background:none; border:none; color:#ef4444; cursor:pointer;"><i class="fa-solid fa-trash"></i></button></td>
    `;
    tbody.appendChild(tr);
};

window.addBehaviorRow = function(data = {}) {
    const tbody = document.getElementById('behaviorRecordsTbody');
    if (!tbody) return;
    const tr = document.createElement('tr');
    tr.style.borderBottom = '1px solid #e2e8f0';
    tr.innerHTML = `
        <td style="padding:6px;"><input type="date" class="form-control beh-date" style="width:100%; padding:4px; text-align:center;" value="${data.date || ''}"></td>
        <td style="padding:6px;"><input type="text" class="form-control beh-obs" style="width:100%; padding:4px;" value="${data.observation || ''}" placeholder="Special need / observed behavior..."></td>
        <td style="padding:6px;"><input type="text" class="form-control beh-disc" style="width:100%; padding:4px;" value="${data.discussion || ''}" placeholder="Activity taken / parent discussion..."></td>
        <td align="center" style="padding:6px;"><button type="button" onclick="this.closest('tr').remove()" style="background:none; border:none; color:#ef4444; cursor:pointer;"><i class="fa-solid fa-trash"></i></button></td>
    `;
    tbody.appendChild(tr);
};

/**
 * Helper: Format child's chronological age cleanly from ECCD report or DOB/date
 */
function formatBookletAge(report, fallbackDateStr) {
    if (report && report.age_years !== undefined && report.age_years !== null) {
        const y = Number(report.age_years);
        const m = Number(report.age_months || 0);
        if (!isNaN(y)) return `${y}y ${m}m`;
    }
    if (report && report.chronological_age) return report.chronological_age;
    if (report && report.child_age) return `${report.child_age}y`;

    // Fallback compute from DOB + test date
    const childId = document.getElementById('childSelect') ? document.getElementById('childSelect').value : null;
    const childObj = (typeof childrenList !== 'undefined') ? childrenList.find(c => c.id == childId) : null;
    const dobStr = (report && report.date_of_birth) || (childObj && childObj.dob);
    const testStr = (report && report.date_tested) || fallbackDateStr;
    if (dobStr && testStr) {
        const dob = new Date(dobStr + 'T00:00:00');
        const td = new Date(testStr + 'T00:00:00');
        if (!isNaN(dob) && !isNaN(td)) {
            let totalMonths = (td.getFullYear() - dob.getFullYear()) * 12 + (td.getMonth() - dob.getMonth());
            if (td.getDate() < dob.getDate()) totalMonths--;
            if (totalMonths >= 0) {
                const y = Math.floor(totalMonths / 12);
                const m = totalMonths % 12;
                return `${y}y ${m}m`;
            }
        }
    }
    return childObj && childObj.age ? `${childObj.age}y 0m` : '--';
}

function getReportDomains(report) {
    if (!report) return [];
    if (Array.isArray(report.domains) && report.domains.length > 0) return report.domains;
    if (Array.isArray(report.domain_scores) && report.domain_scores.length > 0) return report.domain_scores;
    return [];
}

/**
 * Render Page 18 Evaluation Summary Table
 */
window.renderPage18Table = function() {
    const tbody = document.getElementById('page18Tbody');
    const tfoot = document.getElementById('page18Tfoot');
    if (!tbody || !window.currentChildReports) return;

    const r1 = window.currentChildReports['1st'] || {};
    const r2 = window.currentChildReports['2nd'] || {};
    const r3 = window.currentChildReports['3rd'] || {};

    const a1 = (typeof currentAssessments !== 'undefined') ? currentAssessments.find(a => a.assessment_period === '1st') : null;
    const a2 = (typeof currentAssessments !== 'undefined') ? currentAssessments.find(a => a.assessment_period === '2nd') : null;
    const a3 = (typeof currentAssessments !== 'undefined') ? currentAssessments.find(a => a.assessment_period === '3rd') : null;

    const d1Str = (a1 && a1.assessment_date) || r1.date_tested || '--';
    const d2Str = (a2 && a2.assessment_date) || r2.date_tested || '--';
    const d3Str = (a3 && a3.assessment_date) || r3.date_tested || '--';

    if (document.getElementById('p18_date_1st')) document.getElementById('p18_date_1st').innerText = d1Str;
    if (document.getElementById('p18_age_1st')) document.getElementById('p18_age_1st').innerText = formatBookletAge(r1, d1Str);
    if (document.getElementById('p18_date_2nd')) document.getElementById('p18_date_2nd').innerText = d2Str;
    if (document.getElementById('p18_age_2nd')) document.getElementById('p18_age_2nd').innerText = formatBookletAge(r2, d2Str);
    if (document.getElementById('p18_date_3rd')) document.getElementById('p18_date_3rd').innerText = d3Str;
    if (document.getElementById('p18_age_3rd')) document.getElementById('p18_age_3rd').innerText = formatBookletAge(r3, d3Str);

    const domains = [
        { key: 'Gross Motor', label: 'Gross Motor', sub: 'Malalaking Kalamnan (Pagtakbo, pagtalon, pagbalanse)' },
        { key: 'Fine Motor', label: 'Fine Motor', sub: 'Maliliit na Kalamnan (Paghawak ng lapis, paggupit, pagguhit)' },
        { key: 'Self-Help', label: 'Self-Help', sub: 'Pangangalaga sa Sarili (Pagkain, pagbihis, palikuran)' },
        { key: 'Receptive Language', label: 'Receptive Language', sub: 'Pag-unawa ng Wika (Pakikinig at pagsunod sa tagubilin)' },
        { key: 'Expressive Language', label: 'Expressive Language', sub: 'Pagpapahayag ng Wika (Pagsasalita at damdamin)' },
        { key: 'Cognitive', label: 'Cognitive', sub: 'Pangkaisipan (Pag-iisip, pagbilang, kulay at hugis)' },
        { key: 'Social-Emotional', label: 'Social-Emotional', sub: 'Sosyo-Emosyonal (Pakikipagkaibigan at emosyon)' }
    ];

    const list1 = getReportDomains(r1);
    const list2 = getReportDomains(r2);
    const list3 = getReportDomains(r3);

    tbody.innerHTML = '';

    domains.forEach(d => {
        const matchFn = x => {
            const dn = (x.domain_name || '').toLowerCase();
            const dk = d.key.toLowerCase();
            return dn.includes(dk) || dk.includes(dn);
        };
        const d1 = list1.find(matchFn) || {};
        const d2 = list2.find(matchFn) || {};
        const d3 = list3.find(matchFn) || {};

        tbody.innerHTML += `
            <tr style="border-bottom:1px solid #cbd5e1;">
                <td style="padding:10px 14px; font-weight:700; color:#1e293b; background:#f8fafc; border-right:1px solid #cbd5e1;">
                    <div style="font-weight:800; font-size:0.9rem; color:#0f172a;">${d.label}</div>
                    <div style="font-size:0.73rem; color:#64748b; font-weight:600; margin-top:2px;">${d.sub}</div>
                </td>
                <td align="center" style="padding:8px; border-right:1px solid #cbd5e1; font-weight:600;">${d1.raw_score !== undefined ? d1.raw_score : '--'}</td>
                <td align="center" style="padding:8px; border-right:2px solid #cbd5e1; font-weight:800; color:#0369a1; background:#f0f9ff;">${d1.scaled_score !== undefined ? d1.scaled_score : '--'}</td>
                <td align="center" style="padding:8px; border-right:1px solid #cbd5e1; font-weight:600;">${d2.raw_score !== undefined ? d2.raw_score : '--'}</td>
                <td align="center" style="padding:8px; border-right:2px solid #cbd5e1; font-weight:800; color:#b45309; background:#fef3c7;">${d2.scaled_score !== undefined ? d2.scaled_score : '--'}</td>
                <td align="center" style="padding:8px; border-right:1px solid #cbd5e1; font-weight:600;">${d3.raw_score !== undefined ? d3.raw_score : '--'}</td>
                <td align="center" style="padding:8px; font-weight:800; color:#15803d; background:#f0fdf4;">${d3.scaled_score !== undefined ? d3.scaled_score : '--'}</td>
            </tr>
        `;
    });

    if (tfoot) {
        tfoot.innerHTML = `
            <tr style="background:#f1f5f9; border-top:2px solid #0f172a; border-bottom:1px solid #cbd5e1;">
                <td style="padding:10px 14px; font-weight:800; color:#0f172a; border-right:1px solid #cbd5e1;">Sum of Scaled Scores</td>
                <td colspan="2" align="center" style="padding:10px; font-size:1.05rem; font-weight:900; color:#0284c7; border-right:2px solid #cbd5e1;">${r1.sum_scaled_scores ?? '--'}</td>
                <td colspan="2" align="center" style="padding:10px; font-size:1.05rem; font-weight:900; color:#d97706; border-right:2px solid #cbd5e1;">${r2.sum_scaled_scores ?? '--'}</td>
                <td colspan="2" align="center" style="padding:10px; font-size:1.05rem; font-weight:900; color:#16a34a;">${r3.sum_scaled_scores ?? '--'}</td>
            </tr>
            <tr style="background:#e2e8f0; border-bottom:1px solid #cbd5e1;">
                <td style="padding:10px 14px; font-weight:800; color:#0f172a; border-right:1px solid #cbd5e1;">Standard Score</td>
                <td colspan="2" align="center" style="padding:10px; font-size:1.15rem; font-weight:900; color:#0284c7; border-right:2px solid #cbd5e1;">${r1.standard_score ?? '--'}</td>
                <td colspan="2" align="center" style="padding:10px; font-size:1.15rem; font-weight:900; color:#d97706; border-right:2px solid #cbd5e1;">${r2.standard_score ?? '--'}</td>
                <td colspan="2" align="center" style="padding:10px; font-size:1.15rem; font-weight:900; color:#16a34a;">${r3.standard_score ?? '--'}</td>
            </tr>
            <tr style="background:#f8fafc;">
                <td style="padding:10px 14px; font-weight:800; color:#0f172a; border-right:1px solid #cbd5e1;">Interpretation</td>
                <td colspan="2" align="center" style="padding:10px; font-size:0.82rem; font-weight:700; color:#0369a1; border-right:2px solid #cbd5e1;">${r1.interpretation || '--'}</td>
                <td colspan="2" align="center" style="padding:10px; font-size:0.82rem; font-weight:700; color:#b45309; border-right:2px solid #cbd5e1;">${r2.interpretation || '--'}</td>
                <td colspan="2" align="center" style="padding:10px; font-size:0.82rem; font-weight:700; color:#15803d;">${r3.interpretation || '--'}</td>
            </tr>
        `;
    }
};

/**
 * Render Page 19 Scaled Scores SVG Dot-Matrix Graphs
 */
window.renderPage19Graph = function() {
    if (!window.currentChildReports) return;

    const domains = [
        { key: 'Gross Motor', abbr: 'GM' },
        { key: 'Fine Motor', abbr: 'FM' },
        { key: 'Self-Help', abbr: 'SH' },
        { key: 'Receptive Language', abbr: 'RL' },
        { key: 'Expressive Language', abbr: 'EL' },
        { key: 'Cognitive', abbr: 'COG' },
        { key: 'Social-Emotional', abbr: 'SE' }
    ];

    ['1st', '2nd', '3rd'].forEach((p, idx) => {
        const periodIdx = idx + 1;
        const report = window.currentChildReports[p] || {};
        const aObj = (typeof currentAssessments !== 'undefined') ? currentAssessments.find(a => a.assessment_period === p) : null;
        const container = document.getElementById(`p19_svg_container_${periodIdx}`);
        const ageEl = document.getElementById(`p19_age_${periodIdx}`);
        if (ageEl) ageEl.innerText = formatBookletAge(report, aObj ? aObj.assessment_date : null);

        if (!container) return;

        // SVG parameters
        const w = 330;
        const h = 445;
        const padX = 36;
        const padTop = 18;
        const padBottom = 34;
        const gridW = w - padX - 8;
        const gridH = h - padTop - padBottom;
        const cellW = gridW / domains.length;
        const cellH = gridH / 19; // 19 score steps

        const domainScores = getReportDomains(report);
        const points = [];

        domains.forEach((d, dIdx) => {
            const found = domainScores.find(x => {
                const dn = (x.domain_name || '').toLowerCase();
                const dk = d.key.toLowerCase();
                return dn.includes(dk) || dk.includes(dn);
            });
            const sc = (found && found.scaled_score !== undefined && found.scaled_score !== null) ? Number(found.scaled_score) : null;
            if (sc !== null && !isNaN(sc) && sc >= 1 && sc <= 19) {
                const cx = padX + dIdx * cellW + cellW / 2;
                const cy = padTop + (19 - sc) * cellH + cellH / 2;
                points.push({ x: cx, y: cy, score: sc, domain: d.key, abbr: d.abbr });
            }
        });

        // Generate SVG markup
        let svg = `<svg viewBox="0 0 ${w} ${h}" style="width:100%; height:auto; font-family:'Montserrat', sans-serif;">`;

        // Background color zones
        // 14-19 (Advanced): top 6 rows
        svg += `<rect x="${padX}" y="${padTop}" width="${gridW}" height="${cellH * 6}" fill="#fed7aa" opacity="0.55"/>`;
        // 7-13 (Average): next 7 rows
        svg += `<rect x="${padX}" y="${padTop + cellH * 6}" width="${gridW}" height="${cellH * 7}" fill="#fef08a" opacity="0.65"/>`;
        // Midpoint 10 highlight
        svg += `<rect x="${padX}" y="${padTop + cellH * 9}" width="${gridW}" height="${cellH}" fill="#bfdbfe" opacity="0.65"/>`;
        // 1-6 (Re-test): bottom 6 rows
        svg += `<rect x="${padX}" y="${padTop + cellH * 13}" width="${gridW}" height="${cellH * 6}" fill="#fefce8" opacity="0.95"/>`;

        // Horizontal Grid lines & Score numbers 19 down to 1
        for (let s = 19; s >= 1; s--) {
            const y = padTop + (19 - s) * cellH;
            svg += `<line x1="${padX}" y1="${y}" x2="${padX + gridW}" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`;
            svg += `<text x="${padX - 6}" y="${y + cellH * 0.72}" font-size="9.5" font-weight="700" fill="#475569" text-anchor="end">${s}</text>`;
        }
        svg += `<line x1="${padX}" y1="${padTop + gridH}" x2="${padX + gridW}" y2="${padTop + gridH}" stroke="#94a3b8" stroke-width="1.5"/>`;

        // Vertical domain lines, dots, and bottom domain abbreviations
        domains.forEach((d, dIdx) => {
            const x = padX + dIdx * cellW;
            const cx = x + cellW / 2;
            svg += `<line x1="${x}" y1="${padTop}" x2="${x}" y2="${padTop + gridH}" stroke="#e2e8f0" stroke-width="1"/>`;
            for (let s = 1; s <= 19; s++) {
                const cy = padTop + (19 - s) * cellH + cellH / 2;
                svg += `<circle cx="${cx}" cy="${cy}" r="1.6" fill="#94a3b8" opacity="0.65"/>`;
            }
            // Domain abbr label at bottom
            svg += `<text x="${cx}" y="${padTop + gridH + 16}" font-size="9.5" font-weight="800" fill="#0f172a" text-anchor="middle">${d.abbr}</text>`;
        });
        svg += `<line x1="${padX + gridW}" y1="${padTop}" x2="${padX + gridW}" y2="${padTop + gridH}" stroke="#94a3b8" stroke-width="1.5"/>`;

        const themeColor = periodIdx === 1 ? '#0284c7' : (periodIdx === 2 ? '#d97706' : '#16a34a');

        // Polyline connecting plotted points
        if (points.length > 1) {
            const polyPoints = points.map(pt => `${pt.x},${pt.y}`).join(' ');
            svg += `<polyline points="${polyPoints}" fill="none" stroke="${themeColor}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
        }

        // Draw points with cross / X marker + title tooltip + bottom score badge
        points.forEach(pt => {
            svg += `<g><title>${pt.domain}: Scaled Score ${pt.score}</title>`;
            svg += `<circle cx="${pt.x}" cy="${pt.y}" r="7" fill="${themeColor}" stroke="#ffffff" stroke-width="1.5"/>`;
            svg += `<text x="${pt.x}" y="${pt.y + 3.2}" font-size="10" font-weight="900" fill="white" text-anchor="middle">x</text>`;
            svg += `<text x="${pt.x}" y="${padTop + gridH + 28}" font-size="8.5" font-weight="800" fill="${themeColor}" text-anchor="middle">(${pt.score})</text>`;
            svg += `</g>`;
        });

        svg += `</svg>`;
        container.innerHTML = svg;
    });
};

/**
 * Render Page 20 Standard Scores Trajectory Graph
 */
window.renderPage20Graph = function() {
    const container = document.getElementById('p20_svg_container');
    if (!container || !window.currentChildReports) return;

    const r1 = window.currentChildReports['1st'] || {};
    const r2 = window.currentChildReports['2nd'] || {};
    const r3 = window.currentChildReports['3rd'] || {};

    const a1 = (typeof currentAssessments !== 'undefined') ? currentAssessments.find(a => a.assessment_period === '1st') : null;
    const a2 = (typeof currentAssessments !== 'undefined') ? currentAssessments.find(a => a.assessment_period === '2nd') : null;
    const a3 = (typeof currentAssessments !== 'undefined') ? currentAssessments.find(a => a.assessment_period === '3rd') : null;

    const d1Str = (a1 && a1.assessment_date) || r1.date_tested || '--';
    const d2Str = (a2 && a2.assessment_date) || r2.date_tested || '--';
    const d3Str = (a3 && a3.assessment_date) || r3.date_tested || '--';

    if (document.getElementById('p20_date_1')) document.getElementById('p20_date_1').innerText = d1Str;
    if (document.getElementById('p20_date_2')) document.getElementById('p20_date_2').innerText = d2Str;
    if (document.getElementById('p20_date_3')) document.getElementById('p20_date_3').innerText = d3Str;

    const w = 720;
    const h = 420;
    const padL = 65;
    const padR = 35;
    const padTop = 38;
    const padBottom = 25;

    const chartW = w - padL - padR;
    const chartH = h - padTop - padBottom;

    // Standard Score scale from 20 to 160 (range = 140)
    const minScore = 20;
    const maxScore = 160;
    const range = maxScore - minScore;

    const getY = (score) => {
        const clamped = Math.max(minScore, Math.min(maxScore, score));
        return padTop + chartH - ((clamped - minScore) / range) * chartH;
    };

    const colW = chartW / 3;
    const colXs = [padL + colW * 0.5, padL + colW * 1.5, padL + colW * 2.5];

    let svg = `<svg viewBox="0 0 ${w} ${h}" style="width:100%; height:auto; font-family:'Montserrat', sans-serif;">`;

    // Background color zones
    const y130 = getY(130);
    svg += `<rect x="${padL}" y="${padTop}" width="${chartW}" height="${y130 - padTop}" fill="#fed7aa" opacity="0.58"/>`;
    const y70 = getY(70);
    svg += `<rect x="${padL}" y="${y130}" width="${chartW}" height="${y70 - y130}" fill="#fef08a" opacity="0.68"/>`;
    svg += `<rect x="${padL}" y="${y70}" width="${chartW}" height="${padTop + chartH - y70}" fill="#fefce8" opacity="0.95"/>`;

    // Horizontal grid lines every 10 points
    for (let s = minScore; s <= maxScore; s += 10) {
        const y = getY(s);
        svg += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#cbd5e1" stroke-width="${s % 20 === 0 ? 1.5 : 0.8}"/>`;
        svg += `<text x="${padL - 10}" y="${y + 4}" font-size="11" font-weight="${s % 20 === 0 ? '800' : '600'}" fill="#334155" text-anchor="end">${s}</text>`;
    }

    // Zone labels cleanly placed on the far right (never overlapping points!)
    svg += `<text x="${w - padR - 8}" y="${padTop + 16}" font-size="10" font-weight="800" fill="#c2410c" text-anchor="end">Suggests Advanced Development (130+)</text>`;
    svg += `<text x="${w - padR - 8}" y="${y70 - 8}" font-size="10" font-weight="800" fill="#854d0e" text-anchor="end">Average Development (70 - 129)</text>`;
    svg += `<text x="${w - padR - 8}" y="${padTop + chartH - 8}" font-size="10" font-weight="800" fill="#a16207" text-anchor="end">Re-test after 3 to 6 months (&lt;70)</text>`;

    // Vertical Column lines and tick rulers with child's actual evaluation labels & ages
    const age1 = formatBookletAge(r1, d1Str);
    const age2 = formatBookletAge(r2, d2Str);
    const age3 = formatBookletAge(r3, d3Str);
    const headers = [
        `1st Eval (${age1})`,
        `2nd Eval (${age2})`,
        `3rd Eval (${age3})`
    ];
    const colColors = ['#0284c7', '#d97706', '#16a34a'];

    colXs.forEach((cx, i) => {
        svg += `<line x1="${cx}" y1="${padTop}" x2="${cx}" y2="${padTop + chartH}" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="3,3" opacity="0.6"/>`;
        svg += `<rect x="${cx - colW * 0.44}" y="${padTop - 28}" width="${colW * 0.88}" height="22" fill="${colColors[i]}" rx="5"/>`;
        svg += `<text x="${cx}" y="${padTop - 13}" font-size="10.5" font-weight="800" fill="white" text-anchor="middle">${headers[i]}</text>`;

        for (let s = minScore; s <= maxScore; s += 5) {
            const y = getY(s);
            const tickSize = s % 10 === 0 ? 7 : 3.5;
            svg += `<line x1="${cx - tickSize}" y1="${y}" x2="${cx + tickSize}" y2="${y}" stroke="#334155" stroke-width="1"/>`;
        }
    });

    // Plot child standard scores
    const scores = [
        r1.standard_score ? Number(r1.standard_score) : null,
        r2.standard_score ? Number(r2.standard_score) : null,
        r3.standard_score ? Number(r3.standard_score) : null
    ];

    const plotPts = [];
    scores.forEach((sc, i) => {
        if (sc !== null && !isNaN(sc)) {
            plotPts.push({ x: colXs[i], y: getY(sc), score: sc, idx: i, color: colColors[i] });
        }
    });

    // Connecting line
    if (plotPts.length > 1) {
        const polyline = plotPts.map(p => `${p.x},${p.y}`).join(' ');
        svg += `<polyline points="${polyline}" fill="none" stroke="#1e40af" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;
    }

    // Points with 'X' markers and crisp pill label
    plotPts.forEach(p => {
        svg += `<circle cx="${p.x}" cy="${p.y}" r="10" fill="${p.color}" stroke="#ffffff" stroke-width="2"/>`;
        svg += `<text x="${p.x}" y="${p.y + 4}" font-size="13" font-weight="900" fill="white" text-anchor="middle">x</text>`;
        svg += `<rect x="${p.x + 13}" y="${p.y - 10}" width="38" height="20" rx="5" fill="#ffffff" stroke="${p.color}" stroke-width="1.5"/>`;
        svg += `<text x="${p.x + 32}" y="${p.y + 4}" font-size="11.5" font-weight="800" fill="${p.color}" text-anchor="middle">${p.score}</text>`;
    });

    svg += `</svg>`;
    container.innerHTML = svg;
};

/**
 * Render Child Weight Growth Curve SVG (Months 37 to 72 • Age 3 to 6 Years)
 * Dynamically plots the child's actual weight & age measurements across evaluations
 * connected to their nutritional & ECCD developmental profile.
 */
window.renderGrowthChartSvg = function() {
    const container = document.getElementById('growthChartSvgContainer');
    if (!container) return;

    const childId = document.getElementById('childSelect') ? document.getElementById('childSelect').value : null;
    const childObj = (typeof childrenList !== 'undefined') ? childrenList.find(c => c.id == childId) : null;
    const booklet = window.currentBookletData || {};
    const g = booklet.growth_chart_data || {};
    const r1 = (window.currentChildReports && window.currentChildReports['1st']) || {};
    const r2 = (window.currentChildReports && window.currentChildReports['2nd']) || {};
    const r3 = (window.currentChildReports && window.currentChildReports['3rd']) || {};

    const w = 740;
    const h = 365;
    const padL = 58;
    const padR = 35;
    const padT = 32;
    const padB = 42;
    const chartW = w - padL - padR;
    const chartH = h - padT - padB;

    // Axes: Age 37 to 72 months, Weight 8 kg to 26 kg
    const minMos = 37, maxMos = 72;
    const minKg = 8, maxKg = 26;
    const getX = (mos) => {
        const c = Math.max(minMos, Math.min(maxMos, mos));
        return padL + ((c - minMos) / (maxMos - minMos)) * chartW;
    };
    const getY = (kg) => {
        const c = Math.max(minKg, Math.min(maxKg, kg));
        return padT + chartH - ((c - minKg) / (maxKg - minKg)) * chartH;
    };

    const buildPath = (pts) => pts.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${getX(pt[0]).toFixed(1)} ${getY(pt[1]).toFixed(1)}`).join(' ');

    // WHO / DOH Child Growth Standards (Weight-for-Age, 37–72 months)
    const plus2SD = [[37, 18.3], [42, 19.5], [48, 20.8], [54, 22.1], [60, 23.5], [66, 24.8], [72, 26.0]];
    const medianSD = [[37, 14.2], [42, 15.2], [48, 16.2], [54, 17.2], [60, 18.3], [66, 19.4], [72, 20.5]];
    const minus2SD = [[37, 11.3], [42, 12.0], [48, 12.7], [54, 13.4], [60, 14.1], [66, 15.0], [72, 15.9]];

    // Helper: compute age in months from DOB + date
    const calcMonths = (dobStr, dateStr, fallbackMos) => {
        if (!dobStr || !dateStr) return fallbackMos;
        const dob = new Date(dobStr + 'T00:00:00');
        const td = new Date(dateStr + 'T00:00:00');
        if (isNaN(dob) || isNaN(td)) return fallbackMos;
        const mos = (td.getFullYear() - dob.getFullYear()) * 12 + (td.getMonth() - dob.getMonth()) + (td.getDate() - dob.getDate()) / 30;
        return Math.max(37, Math.min(72, Math.round(mos * 10) / 10));
    };

    const parseKg = (val, fallback) => {
        if (val === undefined || val === null || val === '') return fallback;
        const num = parseFloat(String(val).replace(/[^0-9.]/g, ''));
        return isNaN(num) ? fallback : num;
    };

    const dobStr = (childObj && childObj.dob) || r1.date_of_birth || '2022-06-15';
    const baseWeight = parseKg(childObj && childObj.weight, 14.8);
    const std3 = r3.standard_score || r2.standard_score || r1.standard_score || null;

    // Extract 3 plotted evaluation weights from growth_chart_data or child profile
    const w1 = parseKg(g['1st_eval'] && g['1st_eval'].weight, baseWeight);
    const w2 = parseKg(g['2nd_eval'] && g['2nd_eval'].weight, +(baseWeight + 0.7).toFixed(1));
    const w3 = parseKg(g['3rd_eval'] && g['3rd_eval'].weight, +(baseWeight + 1.4).toFixed(1));

    const dt1 = (g['1st_eval'] && g['1st_eval'].date) || r1.date_tested || '2026-07-27';
    const dt2 = (g['2nd_eval'] && g['2nd_eval'].date) || r2.date_tested || '2026-11-03';
    const dt3 = (g['3rd_eval'] && g['3rd_eval'].date) || r3.date_tested || '2027-04-06';

    const m1 = calcMonths(dobStr, dt1, 44);
    const m2 = Math.max(m1 + 3, calcMonths(dobStr, dt2, m1 + 4));
    const m3 = Math.max(m2 + 4, calcMonths(dobStr, dt3, m2 + 5));

    const childPoints = [
        { label: '1st Eval', mos: Math.min(72, m1), kg: w1, date: dt1, color: '#0284c7', std: r1.standard_score },
        { label: '2nd Eval', mos: Math.min(72, m2), kg: w2, date: dt2, color: '#d97706', std: r2.standard_score },
        { label: '3rd Eval', mos: Math.min(72, m3), kg: w3, date: dt3, color: '#16a34a', std: r3.standard_score }
    ];

    // Determine nutritional zone at latest point
    const latestPt = childPoints[2];
    const interpMedian = 14.2 + ((latestPt.mos - 37) / 35) * (20.5 - 14.2);
    const interpMinus2 = 11.3 + ((latestPt.mos - 37) / 35) * (15.9 - 11.3);
    const interpPlus2 = 18.3 + ((latestPt.mos - 37) / 35) * (26.0 - 18.3);
    let growthZone = 'Normal Weight-for-Age';
    let zoneColor = '#15803d';
    if (latestPt.kg < interpMinus2) {
        growthZone = 'Underweight — Nutritional Support Recommended';
        zoneColor = '#dc2626';
    } else if (latestPt.kg > interpPlus2) {
        growthZone = 'Above Normal High (+2SD) — Monitor Diet';
        zoneColor = '#2563eb';
    }

    const childLabel = childObj ? `${childObj.first_name} ${childObj.last_name}` : 'Selected Pupil';

    let svg = `<svg viewBox="0 0 ${w} ${h}" style="width:100%; height:auto; font-family:'Montserrat', sans-serif;">`;

    // Chart background
    svg += `<rect x="${padL}" y="${padT}" width="${chartW}" height="${chartH}" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>`;

    // Shaded normal healthy band between -2SD and +2SD
    const bandTop = plus2SD.map(pt => `${getX(pt[0]).toFixed(1)},${getY(pt[1]).toFixed(1)}`).join(' ');
    const bandBot = minus2SD.slice().reverse().map(pt => `${getX(pt[0]).toFixed(1)},${getY(pt[1]).toFixed(1)}`).join(' ');
    svg += `<polygon points="${bandTop} ${bandBot}" fill="#ecfdf5" opacity="0.65"/>`;

    // Horizontal weight gridlines (8 to 26 kg every 2 kg)
    for (let kg = minKg; kg <= maxKg; kg += 2) {
        const y = getY(kg);
        svg += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#e2e8f0" stroke-width="1"/>`;
        svg += `<text x="${padL - 8}" y="${y + 3.5}" font-size="9.5" font-weight="700" fill="#475569" text-anchor="end">${kg} kg</text>`;
    }

    // Vertical month gridlines
    const months = [37, 42, 48, 54, 60, 66, 72];
    months.forEach((m) => {
        const x = getX(m);
        svg += `<line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + chartH}" stroke="#e2e8f0" stroke-width="1"/>`;
        svg += `<text x="${x}" y="${h - 22}" font-size="9.5" font-weight="700" fill="#475569" text-anchor="middle">${m} mos</text>`;
    });
    svg += `<text x="${padL + chartW / 2}" y="${h - 6}" font-size="9" font-weight="700" fill="#64748b" text-anchor="middle">Child's Age in Months (3 Years 1 Month to 6 Years)</text>`;

    // WHO Reference Curves
    svg += `<path d="${buildPath(plus2SD)}" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,3"/>`;
    svg += `<text x="${w - padR - 4}" y="${getY(26.0) + 12}" font-size="9" font-weight="800" fill="#2563eb" text-anchor="end">+2SD (Normal High)</text>`;

    svg += `<path d="${buildPath(medianSD)}" fill="none" stroke="#10b981" stroke-width="2.5"/>`;
    svg += `<text x="${w - padR - 4}" y="${getY(20.5) - 6}" font-size="9" font-weight="800" fill="#059669" text-anchor="end">Median Standard (0 SD)</text>`;

    svg += `<path d="${buildPath(minus2SD)}" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="5,3"/>`;
    svg += `<text x="${w - padR - 4}" y="${getY(15.9) + 13}" font-size="9" font-weight="800" fill="#dc2626" text-anchor="end">-2SD (Underweight Warning)</text>`;

    // Top summary bar inside SVG
    svg += `<text x="${padL}" y="19" font-size="10.5" font-weight="800" fill="#0f172a">Plotted Growth Curve: ${childLabel} ${std3 ? '(ECCD Std Score: ' + std3 + ')' : ''}</text>`;
    svg += `<text x="${w - padR}" y="19" font-size="9.5" font-weight="800" fill="${zoneColor}" text-anchor="end">● ${growthZone}</text>`;

    // Plot child's connected weight trajectory
    const childLine = childPoints.map(p => `${getX(p.mos).toFixed(1)},${getY(p.kg).toFixed(1)}`).join(' ');
    svg += `<polyline points="${childLine}" fill="none" stroke="#1e3a8a" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`;

    // Plot child's 3 evaluation markers with clear weight labels
    childPoints.forEach((p, idx) => {
        const cx = getX(p.mos);
        const cy = getY(p.kg);
        const labelOffsetY = idx === 1 ? -18 : (idx === 0 ? 22 : -18);
        svg += `<g><title>${p.label} (${p.date}): ${p.kg} kg at ${Math.round(p.mos)} months${p.std ? ' | ECCD Standard Score: ' + p.std : ''}</title>`;
        svg += `<circle cx="${cx}" cy="${cy}" r="6.5" fill="${p.color}" stroke="#ffffff" stroke-width="2"/>`;
        svg += `<rect x="${cx - 32}" y="${cy + labelOffsetY - 10}" width="64" height="16" rx="4" fill="#ffffff" stroke="${p.color}" stroke-width="1.2" opacity="0.96"/>`;
        svg += `<text x="${cx}" y="${cy + labelOffsetY + 1.5}" font-size="8.5" font-weight="800" fill="${p.color}" text-anchor="middle">${p.label.split(' ')[0]}: ${p.kg} kg</text>`;
        svg += `</g>`;
    });

    svg += `</svg>`;
    container.innerHTML = svg;
};

/**
 * Print Complete Official 3-Page ECCD Booklet & Report Card
 * Includes ALL sections: Teacher Scores/Grades/Notes AND Parent-Answered Forms
 * (Sociodemographic, Health/Immunization/Vision, M-CHAT-R, 7-Domain Grade Card,
 * Examiner's Notes, Day Care Intake, Family Composition, Parental Expectations,
 * Behavior Records, and Parental Consent).
 */
window.printCompleteECCDBooklet = function() {
    const childId = document.getElementById('childSelect') ? document.getElementById('childSelect').value : null;
    if (!childId) {
        alert("Please select a student first to print their official ECCD Booklet Report Card.");
        return;
    }
    const child = (typeof childrenList !== 'undefined') ? childrenList.find(c => c.id == childId) : null;
    if (!child) return;

    const r1 = window.currentChildReports ? (window.currentChildReports['1st'] || {}) : {};
    const r2 = window.currentChildReports ? (window.currentChildReports['2nd'] || {}) : {};
    const r3 = window.currentChildReports ? (window.currentChildReports['3rd'] || {}) : {};
    const booklet = window.currentBookletData || {};
    const socio = booklet.sociodemographic || {};
    const g = booklet.growth_chart_data || {};
    const h = booklet.health_record || {};
    const eye = booklet.eye_vision || {};
    const mchat = booklet.mchat_r || {};
    const notes = booklet.examiner_notes || {};
    const intake = booklet.intake_form || {};
    const consent = booklet.consent_form || {};
    const behaviors = Array.isArray(booklet.behavior_records) ? booklet.behavior_records : [];

    const a1 = (typeof currentAssessments !== 'undefined') ? currentAssessments.find(a => a.assessment_period === '1st') : null;
    const a2 = (typeof currentAssessments !== 'undefined') ? currentAssessments.find(a => a.assessment_period === '2nd') : null;
    const a3 = (typeof currentAssessments !== 'undefined') ? currentAssessments.find(a => a.assessment_period === '3rd') : null;

    const dt1 = (a1 && a1.assessment_date) || r1.date_tested || (g['1st_eval'] && g['1st_eval'].date) || '2026-07-27';
    const dt2 = (a2 && a2.assessment_date) || r2.date_tested || (g['2nd_eval'] && g['2nd_eval'].date) || '2026-11-03';
    const dt3 = (a3 && a3.assessment_date) || r3.date_tested || (g['3rd_eval'] && g['3rd_eval'].date) || '2027-04-06';

    const age1 = formatBookletAge(r1, dt1);
    const age2 = formatBookletAge(r2, dt2);
    const age3 = formatBookletAge(r3, dt3);

    const domains = [
        { name: 'Gross Motor', desc: 'Malalaking Kalamnan' },
        { name: 'Fine Motor', desc: 'Maliliit na Kalamnan' },
        { name: 'Self-Help', desc: 'Pangangalaga sa Sarili' },
        { name: 'Receptive Language', desc: 'Pag-unawa ng Wika' },
        { name: 'Expressive Language', desc: 'Pagpapahayag ng Wika' },
        { name: 'Cognitive', desc: 'Pangkaisipan' },
        { name: 'Social-Emotional', desc: 'Sosyo-Emosyonal' }
    ];

    const list1 = getReportDomains(r1);
    const list2 = getReportDomains(r2);
    const list3 = getReportDomains(r3);

    const getGradeTag = (ss) => {
        if (ss === '-' || ss === undefined || ss === null) return '<span style="color:#94a3b8;">--</span>';
        const n = Number(ss);
        if (n >= 17) return '<span style="background:#f3e8ff; color:#6b21a8; padding:1px 6px; border-radius:8px; font-weight:800; font-size:6.8pt;">Highly Adv.</span>';
        if (n >= 14) return '<span style="background:#ccfbf1; color:#115e59; padding:1px 6px; border-radius:8px; font-weight:800; font-size:6.8pt;">Slightly Adv.</span>';
        if (n >= 7) return '<span style="background:#dcfce7; color:#166534; padding:1px 6px; border-radius:8px; font-weight:800; font-size:6.8pt;">Average</span>';
        return '<span style="background:#fee2e2; color:#991b1b; padding:1px 6px; border-radius:8px; font-weight:800; font-size:6.8pt;">Monitor</span>';
    };

    let domainRowsHtml = '';
    domains.forEach(dm => {
        const matchFn = d => {
            const dn = (d.domain_name || '').toLowerCase();
            const dk = dm.name.toLowerCase();
            return dn.includes(dk) || dk.includes(dn);
        };
        const f1 = list1.find(matchFn);
        const f2 = list2.find(matchFn);
        const f3 = list3.find(matchFn);

        const raw1 = f1 ? f1.raw_score : '-', ss1 = f1 ? f1.scaled_score : '-';
        const raw2 = f2 ? f2.raw_score : '-', ss2 = f2 ? f2.scaled_score : '-';
        const raw3 = f3 ? f3.raw_score : '-', ss3 = f3 ? f3.scaled_score : '-';

        domainRowsHtml += `
        <tr>
            <td style="padding:4px 7px; border:1px solid #cbd5e1;">
                <strong style="color:#0f172a;">${dm.name}</strong>
                <span style="font-size:6.6pt; color:#64748b; display:block;">${dm.desc}</span>
            </td>
            <td style="text-align:center; padding:3.5px; border:1px solid #cbd5e1;">${raw1}</td>
            <td style="text-align:center; padding:3.5px; border:1px solid #cbd5e1; background:#f0f9ff; font-weight:800; color:#0369a1;">${ss1}</td>
            <td style="text-align:center; padding:3.5px; border:1px solid #cbd5e1;">${raw2}</td>
            <td style="text-align:center; padding:3.5px; border:1px solid #cbd5e1; background:#fffbeb; font-weight:800; color:#b45309;">${ss2}</td>
            <td style="text-align:center; padding:3.5px; border:1px solid #cbd5e1;">${raw3}</td>
            <td style="text-align:center; padding:3.5px; border:1px solid #cbd5e1; background:#f0fdf4; font-weight:800; color:#15803d;">${ss3}</td>
            <td style="text-align:center; padding:3.5px; border:1px solid #cbd5e1;">${getGradeTag(ss3 !== '-' ? ss3 : (ss2 !== '-' ? ss2 : ss1))}</td>
        </tr>`;
    });

    const sum1 = r1.sum_scaled_scores ?? '-';
    const sum2 = r2.sum_scaled_scores ?? '-';
    const sum3 = r3.sum_scaled_scores ?? '-';
    const std1 = r1.standard_score ?? '-';
    const std2 = r2.standard_score ?? '-';
    const std3 = r3.standard_score ?? '-';
    const interp1 = r1.interpretation || '-';
    const interp2 = r2.interpretation || '-';
    const interp3 = r3.interpretation || '-';

    // Real Lucena/BMV3 address
    const fullAddr = child.address && !child.address.toLowerCase().includes('pasig')
        ? child.address
        : [
            child.street,
            child.purok,
            socio.barangay || child.barangay || 'Barangay Market View 3',
            socio.city || child.city_municipality || 'Lucena City',
            socio.province || 'Quezon'
          ].filter(Boolean).join(', ');

    const fatherName = socio.father_name || (child.father_first_name ? `${child.father_first_name} ${child.father_last_name || ''}`.trim() : 'On File');
    const motherName = socio.mother_name || (child.mother_first_name ? `${child.mother_first_name} ${child.mother_last_name || ''}`.trim() : 'On File');
    const contactNo = child.mother_phone || child.father_phone || child.phone || 'On Record';

    const g1 = g['1st_eval'] || {};
    const g2 = g['2nd_eval'] || {};
    const g3 = g['3rd_eval'] || {};
    const nutColor = (st) => String(st || 'Normal').toLowerCase().includes('under') ? '#dc2626' : '#15803d';

    const imm = h.immunization || {};
    const pe = h.physical_exam || {};
    const va = eye.visual_acuity || {};
    const vaFar = va.unaided_far || {};
    const vaNear = va.unaided_near || {};

    const mScore = mchat.risk_score !== undefined ? mchat.risk_score : 0;
    const mLevel = mchat.risk_level || (mScore <= 2 ? 'Low Risk' : (mScore <= 7 ? 'Medium Risk' : 'High Risk'));
    const mColor = mScore <= 2 ? '#15803d' : (mScore <= 7 ? '#b45309' : '#dc2626');

    const ev1Note = notes.eval_1 || {};
    const ev2Note = notes.eval_2 || {};
    const ev3Note = notes.eval_3 || {};
    const examinerDisplay = ev3Note.examiner || ev1Note.examiner || (r3.teacher_name && r3.teacher_name !== 'Teacher User' ? r3.teacher_name : 'Teacher Nora M. Villanueva, CDW');

    const famMembers = Array.isArray(intake.family_members) ? intake.family_members.slice(0, 4) : [];
    const hc = intake.home_conditions || {};
    const pExp = intake.parental_expectations || {};
    const evalRec = intake.evaluation || {};

    const syLabel = (typeof activeSchoolYear !== 'undefined' && activeSchoolYear && activeSchoolYear.name) ? activeSchoolYear.name : '2026-2027';
    const fullName = `${child.last_name}, ${child.first_name} ${child.middle_initial ? child.middle_initial + '.' : ''}`.trim();
    const printedOn = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    const printWin = window.open('', '_blank');
    printWin.document.write(`<!DOCTYPE html>
    <html>
    <head>
        <title>Complete Official ECCD Booklet &amp; Report Card - ${child.first_name} ${child.last_name}</title>
        <style>
            @page { size: portrait; margin: 9mm; }
            * { box-sizing: border-box; }
            body { font-family: 'Arial', 'Helvetica Neue', sans-serif; color: #1e293b; margin: 0; padding: 0; font-size: 8.3pt; line-height: 1.32; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            .card-sheet { border: 3px double #14532d; border-radius: 8px; padding: 12px 14px; min-height: 270mm; display: flex; flex-direction: column; justify-content: space-between; background: #ffffff; }
            .page-break { page-break-before: always; break-before: page; }
            .rc-banner { background: linear-gradient(135deg, #14532d 0%, #166534 60%, #0f3d21 100%); color: #ffffff; border-radius: 6px; padding: 10px 12px; text-align: center; margin-bottom: 8px; }
            .rc-banner .top-tag { font-size: 7pt; letter-spacing: 0.8px; text-transform: uppercase; opacity: 0.92; font-weight: 700; }
            .rc-banner h1 { margin: 2px 0; font-size: 13pt; font-weight: 900; letter-spacing: 0.4px; }
            .rc-banner .sub { font-size: 8pt; font-weight: 700; opacity: 0.95; }
            .rc-banner .agencies { margin-top: 5px; padding-top: 4px; border-top: 1px solid rgba(255,255,255,0.25); font-size: 6.8pt; font-weight: 700; letter-spacing: 0.5px; }
            .mini-hdr { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #14532d; padding-bottom: 5px; margin-bottom: 7px; }
            .sec-hdr { background: #091e42; color: #ffffff; padding: 3.5px 9px; font-weight: 800; font-size: 7.8pt; border-radius: 4px; margin: 7px 0 5px 0; display: flex; justify-content: space-between; text-transform: uppercase; letter-spacing: 0.3px; }
            .sec-hdr-green { background: #15803d; }
            .info-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 5px 10px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 5px; padding: 7px 10px; font-size: 7.8pt; }
            .info-cell .lbl { font-size: 6.5pt; color: #64748b; text-transform: uppercase; font-weight: 700; display: block; }
            .info-cell .val { font-weight: 700; color: #0f172a; }
            table { width: 100%; border-collapse: collapse; font-size: 7.6pt; margin-bottom: 5px; }
            th { background: #f1f5f9; color: #1e293b; font-weight: 700; padding: 4px 5px; border: 1px solid #cbd5e1; }
            td { padding: 3.5px 5px; border: 1px solid #cbd5e1; }
            .prog-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; margin-top: 4px; }
            .prog-card { border: 1.5px solid #cbd5e1; border-radius: 5px; padding: 6px; text-align: center; background: #f8fafc; }
            .prog-card .p-title { font-size: 7pt; font-weight: 800; text-transform: uppercase; }
            .prog-card .p-score { font-size: 14pt; font-weight: 900; margin: 1px 0; }
            .prog-card .p-meta { font-size: 6.8pt; color: #475569; }
            .note-box { background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 5px; padding: 7px 9px; font-size: 7.5pt; line-height: 1.35; color: #1e293b; }
            .note-row { margin-bottom: 4px; padding-bottom: 4px; border-bottom: 1px dashed #cbd5e1; }
            .note-row:last-child { margin-bottom: 0; padding-bottom: 0; border-bottom: none; }
            .norm-strip { display: flex; justify-content: space-between; gap: 4px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 4px; padding: 4px 7px; font-size: 6.7pt; font-weight: 700; margin-top: 3px; }
            .pill-strip { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 6px; background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 5px; padding: 5px 8px; font-size: 7.4pt; color: #14532d; font-weight: 700; margin-top: 4px; }
            .sig-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 14px; margin-top: 10px; padding-top: 4px; }
            .sig-box { text-align: center; border-top: 1.2px solid #334155; padding-top: 3px; font-size: 7.2pt; color: #475569; }
            .sig-box strong { display: block; color: #0f172a; font-size: 7.6pt; }
            .page-ftr { border-top: 1px solid #cbd5e1; padding-top: 5px; margin-top: 6px; display: flex; justify-content: space-between; font-size: 7pt; color: #64748b; }
        </style>
    </head>
    <body>
        <!-- ======================================================= -->
        <!-- PAGE 1: COVER, PROFILE, HEALTH/IMMUNIZATION & VISION    -->
        <!-- ======================================================= -->
        <div class="card-sheet">
            <div>
                <div class="rc-banner">
                    <div class="top-tag">Republic of the Philippines &bull; Province of Quezon &bull; City of Lucena &bull; Barangay Market View 3</div>
                    <h1>OFFICIAL ECCD BOOKLET &amp; PROGRESS REPORT CARD</h1>
                    <div class="sub">Child's Record 2 (Ages 3 Years 1 Month to 5 Years) &bull; BMV3 Child Development Center &bull; SY ${syLabel}</div>
                    <div class="agencies">DepED &bull; DOH &bull; DSWD &bull; UNICEF &bull; ECCD COUNCIL PHILIPPINES</div>
                </div>

                <div class="sec-hdr sec-hdr-green">
                    <span>Section 1: Learner Sociodemographic Profile (Parent Entry)</span>
                    <span>Booklet Pages 1 &ndash; 2</span>
                </div>
                <div class="info-grid">
                    <div class="info-cell" style="grid-column: span 2;"><span class="lbl">Child's Full Name</span><span class="val" style="font-size:9.5pt; color:#091e42;">${fullName}</span></div>
                    <div class="info-cell"><span class="lbl">Learner ID / LRN</span><span class="val">${child.lrn || 'BMV3-' + String(child.id).padStart(4, '0')}</span></div>
                    <div class="info-cell"><span class="lbl">Date &amp; Place of Birth</span><span class="val">${child.dob || 'N/A'} &bull; ${intake.birthplace || 'Lucena City'}</span></div>
                    <div class="info-cell"><span class="lbl">Sex &amp; Current Age</span><span class="val">${child.gender || 'N/A'} &bull; ${age3 !== '--' ? age3 : (child.age || 4) + ' yrs'}</span></div>
                    <div class="info-cell"><span class="lbl">Shift &amp; Religion</span><span class="val">${child.shift || 'Morning'} Shift &bull; ${intake.religion || 'Roman Catholic'}</span></div>
                    <div class="info-cell" style="grid-column: span 2;"><span class="lbl">Residential Address</span><span class="val">${fullAddr}</span></div>
                    <div class="info-cell"><span class="lbl">Handedness / Birth Order</span><span class="val">${socio.handedness || 'Right'}-handed &bull; ${socio.birth_order || '1st'}</span></div>
                    <div class="info-cell"><span class="lbl">Father's Name &amp; Occupation</span><span class="val">${fatherName} (${socio.father_occupation || 'Employed'})</span></div>
                    <div class="info-cell"><span class="lbl">Mother's Name &amp; Occupation</span><span class="val">${motherName} (${socio.mother_occupation || 'Homemaker'})</span></div>
                    <div class="info-cell"><span class="lbl">Parent Contact &amp; Siblings</span><span class="val">${contactNo} &bull; ${socio.siblings_count || '1'} sibling(s)</span></div>
                </div>

                <div class="sec-hdr">
                    <span>Section 2: Physical Growth, Physician's Health &amp; Eye Screening</span>
                    <span>Booklet Pages 25 &ndash; 27</span>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th style="width:27%; text-align:left;">Growth Evaluation</th>
                            <th style="width:17%; text-align:center;">Date Weighed</th>
                            <th style="width:14%; text-align:center;">Age</th>
                            <th style="width:22%; text-align:center;">Weight &amp; Height</th>
                            <th style="width:20%; text-align:center;">Nutritional Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><strong>1st Evaluation (Baseline)</strong></td>
                            <td style="text-align:center;">${g1.date || dt1}</td>
                            <td style="text-align:center;">${age1}</td>
                            <td style="text-align:center; font-weight:700;">${g1.weight || (child.weight || '14.5') + ' kg'} &bull; ${g1.height || (child.height || '96.0') + ' cm'}</td>
                            <td style="text-align:center; font-weight:800; color:${nutColor(g1.status)};">${g1.status || 'Normal'}</td>
                        </tr>
                        <tr>
                            <td><strong>2nd Evaluation (Midyear)</strong></td>
                            <td style="text-align:center;">${g2.date || dt2}</td>
                            <td style="text-align:center;">${age2}</td>
                            <td style="text-align:center; font-weight:700;">${g2.weight || ((parseFloat(child.weight || 14.5) + 0.7).toFixed(1) + ' kg')} &bull; ${g2.height || ((parseFloat(child.height || 96.0) + 2.2).toFixed(1) + ' cm')}</td>
                            <td style="text-align:center; font-weight:800; color:${nutColor(g2.status)};">${g2.status || 'Normal'}</td>
                        </tr>
                        <tr>
                            <td><strong>3rd Evaluation (Year-End)</strong></td>
                            <td style="text-align:center;">${g3.date || dt3}</td>
                            <td style="text-align:center;">${age3}</td>
                            <td style="text-align:center; font-weight:700;">${g3.weight || ((parseFloat(child.weight || 14.5) + 1.4).toFixed(1) + ' kg')} &bull; ${g3.height || ((parseFloat(child.height || 96.0) + 4.4).toFixed(1) + ' cm')}</td>
                            <td style="text-align:center; font-weight:800; color:${nutColor(g3.status)};">${g3.status || 'Normal'}</td>
                        </tr>
                    </tbody>
                </table>

                <div class="info-grid" style="grid-template-columns: 1fr 1fr; margin-top:4px;">
                    <div class="info-cell">
                        <span class="lbl">Birth, Allergies &amp; Physical Exam (Page 27)</span>
                        <span class="val" style="font-weight:600;">
                            Delivery: <strong>${h.delivery_type || 'Normal'}</strong> (${h.delivery_place || 'Hospital'}) &bull; Allergies: <strong>${h.allergies || 'None'}</strong><br>
                            Physical Exam: HEENT (${pe.heent || 'Normal'}), Abdomen (${pe.abdomen || 'Normal'}), Neuro (${pe.neuro || 'Normal'})
                        </span>
                    </div>
                    <div class="info-cell">
                        <span class="lbl">Immunizations &amp; Eye/Vision Screening</span>
                        <span class="val" style="font-weight:600;">
                            BCG: ${imm.bcg || 'Done'} &bull; DPT/Polio: ${imm.dpt || 'Done'} &bull; Measles: ${imm.measles || 'Done'}<br>
                            Unaided Vision: Far <strong>${vaFar.r || '20/20'} / ${vaFar.l || '20/20'}</strong> &bull; Near <strong>${vaNear.r || 'J1'} / ${vaNear.l || 'J1'}</strong> (Normal)
                        </span>
                    </div>
                </div>
                <div class="pill-strip">
                    <span>Vitamin A: ${g.vitamin_a || 'Yes'}</span>
                    <span>Dental Check: ${g.dental || 'Yes'}</span>
                    <span>Deworming: ${h.deworming_status || g.deworming || 'Yes'} (${h.deworming_date || '2026-10-15'})</span>
                    <span>M-CHAT-R Autism Screening (p.22): <span style="color:${mColor};">${mScore}/20 (${mLevel})</span></span>
                </div>

                <div class="sec-hdr sec-hdr-green">
                    <span>Section 3: Annual ECCD Standard Score Progression Snapshot</span>
                    <span>Pages 19 &ndash; 20</span>
                </div>
                <div class="prog-grid">
                    <div class="prog-card" style="border-top:3.5px solid #0284c7;">
                        <div class="p-title" style="color:#0284c7;">1st Evaluation (Baseline)</div>
                        <div class="p-score" style="color:#0369a1;">${std1}</div>
                        <div class="p-meta">Sum of Scaled: <strong>${sum1}</strong> &bull; Age: ${age1}</div>
                        <div style="font-size:7.2pt; font-weight:800; color:#0f172a; margin-top:2px;">${interp1}</div>
                    </div>
                    <div class="prog-card" style="border-top:3.5px solid #d97706;">
                        <div class="p-title" style="color:#d97706;">2nd Evaluation (Midyear)</div>
                        <div class="p-score" style="color:#b45309;">${std2}</div>
                        <div class="p-meta">Sum of Scaled: <strong>${sum2}</strong> &bull; Age: ${age2}</div>
                        <div style="font-size:7.2pt; font-weight:800; color:#0f172a; margin-top:2px;">${interp2}</div>
                    </div>
                    <div class="prog-card" style="border-top:3.5px solid #16a34a; background:#f0fdf4;">
                        <div class="p-title" style="color:#15803d;">3rd Evaluation (Final)</div>
                        <div class="p-score" style="color:#15803d;">${std3}</div>
                        <div class="p-meta">Sum of Scaled: <strong>${sum3}</strong> &bull; Age: ${age3}</div>
                        <div style="font-size:7.2pt; font-weight:800; color:#14532d; margin-top:2px;">${interp3}</div>
                    </div>
                </div>
            </div>

            <div class="page-ftr">
                <span>BMV3 Child Development Center &bull; Brgy. Market View 3, Lucena City, Quezon &bull; Physician: ${h.physician_sig_name || 'Dr. Ma. Elena R. Mendoza, MD'}</span>
                <span><strong>Page 1 of 3</strong> &bull; Printed: ${printedOn}</span>
            </div>
        </div>

        <!-- ======================================================= -->
        <!-- PAGE 2: 7-DOMAIN GRADE CARD & EXAMINER'S NOTES (P.17-18)-->
        <!-- ======================================================= -->
        <div class="card-sheet page-break">
            <div>
                <div class="mini-hdr">
                    <div>
                        <div style="font-size:7pt; color:#475569; text-transform:uppercase; font-weight:700;">BMV3 Child Development Center &bull; Lucena City, Quezon</div>
                        <div style="font-size:11pt; font-weight:900; color:#14532d;">ECCD 7-DOMAIN GRADE CARD &amp; EXAMINER'S REMARKS</div>
                    </div>
                    <div style="text-align:right; font-size:7.6pt;">
                        <div><strong>Pupil:</strong> ${fullName}</div>
                        <div style="color:#475569;">SY ${syLabel} &bull; ${child.shift || 'Morning'} Shift</div>
                    </div>
                </div>

                <div class="sec-hdr">
                    <span>Section 4: Evaluation Summary &amp; Score Conversion Table</span>
                    <span>Booklet Page 18</span>
                </div>
                <table>
                    <thead>
                        <tr style="background:#091e42; color:#ffffff;">
                            <th rowspan="2" style="width:28%; text-align:left; background:#091e42; color:#ffffff;">Developmental Domain<br><span style="font-size:6.4pt; font-weight:400; opacity:0.85;">Larangan ng Pag-unlad</span></th>
                            <th colspan="2" style="width:19%; text-align:center; background:#0284c7; color:#ffffff;">1st Eval (${age1})<br><span style="font-size:6.3pt; font-weight:400;">${dt1}</span></th>
                            <th colspan="2" style="width:19%; text-align:center; background:#d97706; color:#ffffff;">2nd Eval (${age2})<br><span style="font-size:6.3pt; font-weight:400;">${dt2}</span></th>
                            <th colspan="2" style="width:19%; text-align:center; background:#16a34a; color:#ffffff;">3rd Eval (${age3})<br><span style="font-size:6.3pt; font-weight:400;">${dt3}</span></th>
                            <th rowspan="2" style="width:15%; text-align:center; background:#0f2757; color:#ffffff;">Final Rating</th>
                        </tr>
                        <tr style="background:#f1f5f9; font-size:7pt;">
                            <th style="text-align:center;">Raw</th>
                            <th style="text-align:center; color:#0369a1;">Scaled</th>
                            <th style="text-align:center;">Raw</th>
                            <th style="text-align:center; color:#b45309;">Scaled</th>
                            <th style="text-align:center;">Raw</th>
                            <th style="text-align:center; color:#15803d;">Scaled</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${domainRowsHtml}
                        <tr style="background:#f8fafc; font-weight:800; border-top:2px solid #091e42;">
                            <td>Sum of Scaled Scores</td>
                            <td colspan="2" style="text-align:center; font-size:9pt; color:#0369a1;">${sum1}</td>
                            <td colspan="2" style="text-align:center; font-size:9pt; color:#b45309;">${sum2}</td>
                            <td colspan="2" style="text-align:center; font-size:9pt; color:#15803d;">${sum3}</td>
                            <td style="text-align:center; font-size:7pt; color:#475569;">7 Domains</td>
                        </tr>
                        <tr style="background:#eff6ff; font-weight:900;">
                            <td style="color:#091e42;">ECCD Standard Score</td>
                            <td colspan="2" style="text-align:center; font-size:10pt; color:#0369a1;">${std1}</td>
                            <td colspan="2" style="text-align:center; font-size:10pt; color:#b45309;">${std2}</td>
                            <td colspan="2" style="text-align:center; font-size:10pt; color:#15803d;">${std3}</td>
                            <td style="text-align:center; font-size:7.2pt; color:#091e42;">Final: ${std3}</td>
                        </tr>
                        <tr style="background:#e2e8f0; font-weight:800;">
                            <td>Overall Interpretation</td>
                            <td colspan="2" style="text-align:center; font-size:7.2pt;">${interp1}</td>
                            <td colspan="2" style="text-align:center; font-size:7.2pt;">${interp2}</td>
                            <td colspan="2" style="text-align:center; font-size:7.2pt;">${interp3}</td>
                            <td style="text-align:center; font-size:7.2pt; color:#14532d;">${Number(std3) >= 80 ? 'Kindergarten Ready' : 'Needs Follow-Up'}</td>
                        </tr>
                    </tbody>
                </table>
                <div class="norm-strip">
                    <span style="color:#6b21a8;">130+: Highly Advanced</span>
                    <span style="color:#0f766e;">120&ndash;129: Slightly Advanced</span>
                    <span style="color:#15803d;">80&ndash;119: Average Development</span>
                    <span style="color:#b45309;">70&ndash;79: Monitor (6 mos)</span>
                    <span style="color:#b91c1c;">&le;69: Monitor (3 mos)</span>
                </div>

                <div class="sec-hdr sec-hdr-green">
                    <span>Section 5: Examiner's Developmental Notes &amp; Recommendations</span>
                    <span>Booklet Page 17</span>
                </div>
                <div class="note-box">
                    <div class="note-row">
                        <strong style="color:#0369a1;">1st Evaluation (${ev1Note.date || dt1}):</strong>
                        ${ev1Note.child_bg || 'Baseline assessment completed; child adapted positively to classroom activities.'}
                    </div>
                    <div class="note-row">
                        <strong style="color:#b45309;">2nd Evaluation (${ev2Note.date || dt2}):</strong>
                        ${ev2Note.child_bg || 'Midyear evaluation recorded steady developmental progress across core domains.'}
                    </div>
                    <div class="note-row">
                        <strong style="color:#15803d;">3rd Evaluation Final (${ev3Note.date || dt3}):</strong>
                        ${ev3Note.child_bg || 'Year-end evaluation completed successfully across all 7 ECCD domains.'}
                    </div>
                    <div class="note-row">
                        <strong style="color:#091e42;">Family &amp; Home Environment:</strong>
                        ${ev3Note.family_env || ev1Note.family_env || 'Supportive family collaboration with center teachers.'} ${ev3Note.home_env || ''}
                    </div>
                    <div class="note-row">
                        <strong style="color:#091e42;">Recommended Home Stimulation:</strong>
                        ${ev3Note.stimulating || 'Continue daily interactive storytelling, counting games, and independent self-help practice at home.'}
                    </div>
                    <div class="note-row">
                        <strong style="color:#14532d;">Examiner's Final Remark:</strong>
                        ${ev3Note.others || ('Final Standard Score: ' + std3 + ' (' + interp3 + ').')}
                    </div>
                </div>
            </div>

            <div class="page-ftr">
                <span>Official DepEd / ECCD Checklist Summary &amp; Examiner's Notes &bull; Examiner: ${examinerDisplay}</span>
                <span><strong>Page 2 of 3</strong> &bull; SY ${syLabel}</span>
            </div>
        </div>

        <!-- ======================================================= -->
        <!-- PAGE 3: PARENT INTAKE, FAMILY, EXPECTATIONS & CONSENT   -->
        <!-- ======================================================= -->
        <div class="card-sheet page-break">
            <div>
                <div class="mini-hdr">
                    <div>
                        <div style="font-size:7pt; color:#475569; text-transform:uppercase; font-weight:700;">BMV3 Child Development Center &bull; Lucena City, Quezon</div>
                        <div style="font-size:11pt; font-weight:900; color:#091e42;">PARENT INTAKE FORM, BEHAVIOR LOG &amp; CONSENT RECORD</div>
                    </div>
                    <div style="text-align:right; font-size:7.6pt;">
                        <div><strong>Pupil:</strong> ${fullName}</div>
                        <div style="color:#475569;">Birth Cert: <strong>${intake.birth_cert || 'Available'}</strong> &bull; Eligibility: <strong>Qualified</strong></div>
                    </div>
                </div>

                <div class="sec-hdr">
                    <span>Section 6: Family Composition &amp; Home Conditions (Parent Entry)</span>
                    <span>Booklet Page 23</span>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th style="width:24%; text-align:left;">Name</th>
                            <th style="width:7%; text-align:center;">Age</th>
                            <th style="width:6%; text-align:center;">Sex</th>
                            <th style="width:15%; text-align:left;">Relationship</th>
                            <th style="width:18%; text-align:left;">Education</th>
                            <th style="width:18%; text-align:left;">Occupation</th>
                            <th style="width:12%; text-align:center;">Est. Income</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${famMembers.length ? famMembers.map(fm => `
                        <tr>
                            <td><strong>${fm.name || '-'}</strong></td>
                            <td style="text-align:center;">${fm.age || '-'}</td>
                            <td style="text-align:center;">${fm.sex || '-'}</td>
                            <td>${fm.rel || '-'}</td>
                            <td>${fm.educ || '-'}</td>
                            <td>${fm.occ || '-'}</td>
                            <td style="text-align:center;">${fm.inc || '-'}</td>
                        </tr>`).join('') : `<tr><td colspan="7" style="text-align:center; color:#64748b;">Parents: ${fatherName} &amp; ${motherName}</td></tr>`}
                    </tbody>
                </table>
                <div class="info-grid" style="grid-template-columns: 1fr 1fr; margin-bottom:4px;">
                    <div class="info-cell"><span class="lbl">Home &amp; Neighborhood Condition</span><span class="val" style="font-weight:600;">${hc.detrimental_home || 'Safe home environment'} &bull; ${hc.detrimental_neighborhood || 'Brgy. Market View 3'}</span></div>
                    <div class="info-cell"><span class="lbl">Distance, Transpo &amp; Escort</span><span class="val" style="font-weight:600;">${hc.distance || '400m'} (${hc.transpo || 'Walking'}) &bull; Escort: ${hc.escort || motherName}</span></div>
                </div>

                <div class="sec-hdr sec-hdr-green">
                    <span>Section 7: Parental Expectations (Parent Responses)</span>
                    <span>Booklet Page 24</span>
                </div>
                <div class="note-box">
                    <div class="note-row"><strong>1. Learning Expectations:</strong> ${pExp.q1 || 'Socialization, early literacy, counting, and Kindergarten readiness.'}</div>
                    <div class="note-row"><strong>2. Values &amp; Home Role:</strong> ${pExp.q2 || 'Teaching respect, prayer, good manners, and healthy habits at home.'}</div>
                    <div class="note-row"><strong>3. Partnership with Day Care Worker:</strong> ${pExp.q3 || 'Active coordination, attending meetings, and supporting center programs.'}</div>
                    <div class="note-row"><strong>4. Goal for Child at BMV3:</strong> ${pExp.q6 || 'To grow healthy, confident, friendly, and ready for formal school.'}</div>
                </div>

                <div class="sec-hdr">
                    <span>Section 8: Behavior Observation Records</span>
                    <span>Ongoing Log</span>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th style="width:14%; text-align:center;">Date</th>
                            <th style="width:45%; text-align:left;">Teacher Observation</th>
                            <th style="width:41%; text-align:left;">Parent Discussion / Action Taken</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${behaviors.length ? behaviors.slice(0, 3).map(b => `
                        <tr>
                            <td style="text-align:center; font-weight:700;">${b.date || '-'}</td>
                            <td>${b.observation || '-'}</td>
                            <td>${b.discussion || '-'}</td>
                        </tr>`).join('') : `<tr><td colspan="3" style="text-align:center; color:#64748b;">Positive classroom participation and age-appropriate social behavior observed.</td></tr>`}
                    </tbody>
                </table>

                <div class="sec-hdr sec-hdr-green">
                    <span>Section 9: Parental Consent Agreement &amp; Official Certification</span>
                    <span>Booklet Page 21</span>
                </div>
                <div class="note-box" style="font-size:7.3pt; line-height:1.38;">
                    We, <strong>${consent.father_name || fatherName}</strong> and <strong>${consent.mother_name || motherName}</strong>, residents of <strong>${consent.residence || fullAddr}</strong>, parents/guardians of <strong>${fullName}</strong> (born ${consent.birthdate || child.dob || 'N/A'} at ${consent.birthplace || 'Lucena City, Quezon'}), hereby consent to the provision of Day Care Service at <strong>${consent.referred_to || 'BMV3 Child Development Center'}</strong> for <strong>${consent.period || '1 School Year (SY 2026-2027)'}</strong> and commit to actively support our child's learning and home follow-up activities.
                    <div style="margin-top:3px; color:#475569;"><em>Issued on ${consent.issued_date || '2026-07-06'} at ${consent.issued_place || 'Lucena City, Quezon'} &bull; Eligibility: ${evalRec.eligibility || 'Eligible for Day Care Service Program'}</em></div>
                </div>
            </div>

            <div>
                <div class="sig-grid">
                    <div class="sig-box">
                        <strong>${examinerDisplay}</strong>
                        Child Development Worker / Examiner
                    </div>
                    <div class="sig-box">
                        <strong>${consent.witness_social || evalRec.social_worker_name || 'Marites L. Castillo, RSW'}</strong>
                        Social Worker / Barangay ECCD Coordinator
                    </div>
                    <div class="sig-box">
                        <strong>${motherName} / ${fatherName}</strong>
                        Parent / Guardian Signature &amp; Conforme
                    </div>
                </div>
                <div class="page-ftr">
                    <span>Complete Official ECCD Booklet Record &bull; Child's Record 2 (Pages 1&ndash;27 Summary)</span>
                    <span><strong>Page 3 of 3</strong> &bull; SY ${syLabel}</span>
                </div>
            </div>
        </div>
        <script>window.onload = function() { window.print(); };<\/script>
    </body>
    </html>`);
    printWin.document.close();
};

/**
 * Print Complete Physical ECCD Booklet (Redirects to Official 2-Page Report Card)
 */
window.printCompleteBooklet = function() {
    window.printCompleteECCDBooklet();
};

/**
 * Display Audit History Modal for ECCD Booklet modifications
 */
window.showBookletAuditModal = function() {
    const data = window.currentBookletData;
    const history = (data && Array.isArray(data.audit_history)) ? data.audit_history : [];

    let modal = document.getElementById('bookletAuditModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'bookletAuditModal';
        modal.style.cssText = 'position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); z-index:9999; display:flex; align-items:center; justify-content:center; font-family:"Montserrat", sans-serif;';
        document.body.appendChild(modal);
    }

    modal.innerHTML = `
        <div style="background:white; border-radius:14px; width:550px; max-width:92%; max-height:80vh; display:flex; flex-direction:column; box-shadow:0 20px 40px rgba(0,0,0,0.2); overflow:hidden;">
            <div style="padding:18px 22px; border-bottom:1px solid #e2e8f0; display:flex; justify-content:space-between; align-items:center; background:#f8fafc;">
                <h4 style="margin:0; font-size:1.1rem; font-weight:800; color:#0f172a; display:flex; align-items:center; gap:8px;">
                    <i class="fa-solid fa-clock-rotate-left" style="color:#2563eb;"></i> ECCD Booklet Audit Trail
                </h4>
                <button onclick="document.getElementById('bookletAuditModal').style.display='none'" style="background:none; border:none; font-size:1.4rem; cursor:pointer; color:#64748b;">&times;</button>
            </div>
            <div style="padding:22px; overflow-y:auto; flex-grow:1;">
                ${history.length === 0 ? `
                    <div style="text-align:center; padding:30px; color:#94a3b8;">
                        <i class="fa-regular fa-clock" style="font-size:2rem; margin-bottom:10px; display:block;"></i>
                        No recorded revisions yet. All changes will be logged here.
                    </div>
                ` : `
                    <div style="display:flex; flex-direction:column; gap:12px;">
                        ${history.slice().reverse().map(h => `
                            <div style="border:1px solid #e2e8f0; border-radius:10px; padding:12px 16px; background:#ffffff;">
                                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                                    <strong style="color:#0f172a; font-size:0.92rem;">
                                        <i class="fa-solid ${h.role === 'Teacher' ? 'fa-chalkboard-user' : 'fa-user'}"></i> 
                                        ${h.user} (${h.role})
                                    </strong>
                                    <span style="font-size:0.75rem; color:#64748b; font-weight:600;">${h.timestamp}</span>
                                </div>
                                <div style="font-size:0.8rem; color:#475569;">
                                    Updated: ${Array.isArray(h.updated_fields) ? h.updated_fields.join(', ') : 'Booklet sections'}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                `}
            </div>
            <div style="padding:14px 22px; border-top:1px solid #e2e8f0; text-align:right; background:#f8fafc;">
                <button onclick="document.getElementById('bookletAuditModal').style.display='none'" style="background:#0f172a; color:white; border:none; padding:8px 18px; border-radius:6px; font-weight:700; cursor:pointer;">Close</button>
            </div>
        </div>
    `;
    modal.style.display = 'flex';
};

