export type DepartmentOption = 'Obstetrics' | 'Gynecology' | 'General OPD';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  focusLine: string;
  category: string;
  description: string;
  department: DepartmentOption;
  imageSrc?: string;
  whenToVisit: string[];
  whatToExpect: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  meta: string;
  timeAgo: string;
  rating: number;
  text: string;
}

export interface MythFactItem {
  id: string;
  topic: string;
  myth: string;
  fact: string;
}

export const CLINIC_INFO = {
  name: 'Aureva Healthcare – Multispeciality Clinics',
  shortName: 'Aureva Healthcare',
  tagline: 'Multispeciality Clinics',
  address: 'SCO-419, TDI South Ex 2, Sector 117, Sahibzada Ajit Singh Nagar, Punjab – 160055',
  landmarkNote: 'About a 3-minute walk or drive from Industrial Area, Sector 117, Mohali',
  phoneDisplay: '078884 18189',
  phoneHref: 'tel:+917888418189',
  whatsappNumber: '917888418189',
  whatsappUrl: 'https://wa.me/917888418189',
  clinicTimings: 'Monday – Sunday: 10:30 AM – 7:00 PM',
  sundayNote: 'Some directories list Sunday as closed — please call ahead to confirm Sunday availability.',
  doctorOpdTimings: '4:30 PM – 7:00 PM',
  googleRating: '5.0',
  googleReviewCount: 14,
  googleMapsShareUrl: 'https://share.google/dIYbg3FZiZUjsRbw7',
  googleMapsPlaceUrl:
    'https://www.google.com/maps/place/Aureva+Healthcare+-+Multispeciality+Clinics/data=!4m2!3m1!1s0x0:0x64add8cae8fb0331?sa=X&ved=1t:2428&ictx=111',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Aureva+Healthcare+Multispeciality+Clinics+SCO-419+TDI+South+Ex+2+Sector+117+Sahibzada+Ajit+Singh+Nagar+Punjab+160055&output=embed',
  instagramUrl: 'https://www.instagram.com/aureva_healthcare/',
  instagramHandle: '@aureva_healthcare',
  logoSrc: '/assets/aistudio/Aureva_Healthcare_logo_7c1da188.jpg',
};

export const CLINIC_IMAGES = {
  hero: '/src/assets/images/hero_consultation_1797582472496.jpg',
  obstetrics: '/src/assets/images/obstetrics_maternity_1797582472268.jpg',
  gynecology: '/src/assets/images/gynecology_wellness_1797582472531.jpg',
  generalOpd: '/src/assets/images/general_outpatient_1797582472057.jpg',
  doctor: '/src/assets/images/doctor_profile_aureva_1797582473749.jpg',
  socialCard: '/src/assets/images/aureva_social_card_1797582473678.jpg',
  svcPregnancyConsult: '/src/assets/images/svc_pregnancy_consult_1797583719677.jpg',
  svcAntenatalCare: '/src/assets/images/svc_antenatal_care_1797583720407.jpg',
  svcPostpartumCare: '/src/assets/images/svc_postpartum_care_1797583721539.jpg',
  svcGynecConsult: '/src/assets/images/svc_gynec_consult_1797583722130.jpg',
  svcPcosPcod: '/src/assets/images/svc_pcos_pcod_1797583721861.jpg',
  svcLaparoscopyConsult: '/src/assets/images/svc_laparoscopy_consult_1797583722855.jpg',
  patientAvatarOne: '/src/assets/images/patient_avatar_one_1797584610324.jpg',
  patientAvatarTwo: '/src/assets/images/patient_avatar_two_1797584611774.jpg',
  patientAvatarThree: '/src/assets/images/patient_avatar_three_1797584611007.jpg',
  patientAvatarFour: '/src/assets/images/patient_avatar_four_1797584612798.jpg',
};

export const PATIENT_AVATARS = [
  {
    src: '/src/assets/images/patient_avatar_one_1797584610324.jpg',
    alt: 'Smiling Mohali patient at Aureva Healthcare',
  },
  {
    src: '/src/assets/images/patient_avatar_two_1797584611774.jpg',
    alt: 'Happy women wellness patient in Sector 117, Mohali',
  },
  {
    src: '/src/assets/images/patient_avatar_three_1797584611007.jpg',
    alt: 'Expecting mother smiling after maternity consultation',
  },
  {
    src: '/src/assets/images/patient_avatar_four_1797584612798.jpg',
    alt: 'Satisfied female patient at Aureva Healthcare clinic',
  },
];

const DOCTOR_PORTRAIT_ENHANCED =
  '/src/assets/images/doctor_akanksha_enhanced_1798185178092.jpg';
const DOCTOR_PORTRAIT_LOCAL =
  '/assets/aistudio/Screenshot_Capture_-_2026-12-25_-_13-19-17_884c0cf3.png';

export const DOCTOR_PROFILE = {
  name: 'Dr. Akanksha Bansal',
  specialisation: 'Obstetrician, Gynaecologist & Gynae Laparoscopic Surgeon',
  consultationFee: '₹600',
  opdTimings: '4:30 PM – 7:00 PM',
  imageSrc: DOCTOR_PORTRAIT_ENHANCED,
  imageOriginalSrc: DOCTOR_PORTRAIT_LOCAL,
  imageLocalFallback: CLINIC_IMAGES.doctor,
  summary:
    'Dr. Akanksha Bansal is an obstetrician, gynecologist, and laparoscopic gynecologic surgeon practicing in Mohali (SAS Nagar), Punjab, with affiliations at Amar Hospital and Aureva Healthcare.',
  affiliations: ['Amar Hospital', 'Aureva Healthcare'],
  experience: '12+ to 15 years',
  languages: ['English', 'Hindi', 'Punjabi'],
  education: [
    {
      degree: 'MBBS',
      institution: 'Dayanand Medical College and Hospital, Ludhiana',
    },
    {
      degree: 'DNB in Obstetrics & Gynaecology',
      institution: 'Batra Hospital and Medical Research Centre, New Delhi',
    },
    {
      degree: 'Fellowship in Advanced Gynaecological Endoscopic Surgery (FAGES)',
      institution: 'Mahatma Gandhi Medical College & Hospital, Jaipur',
    },
  ],
};

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Patient-First Approach',
    detail: 'Every visit begins with listening closely to your history, comfort, and questions.',
  },
  {
    title: 'Compassionate Consultations',
    detail: 'Unrushed clinical conversations where medical guidance is explained in clear, simple language.',
  },
  {
    title: 'Personalised Healthcare',
    detail: 'Care plans thoughtfully tailored to your stage of life, symptoms, and health goals.',
  },
  {
    title: 'Comfortable Clinical Environment',
    detail: 'A serene, private, and welcoming consultation setting inside TDI South Ex 2, Sector 117.',
  },
  {
    title: 'Dedicated Medical Guidance',
    detail: 'Supportive continuity across pregnancy care, women’s wellness, and everyday outpatient needs.',
  },
];

export const OBSTETRICS_SERVICES: ServiceItem[] = [
  {
    id: 'obs-pregnancy',
    number: '01',
    title: 'Pregnancy Consultations',
    focusLine: 'Early Confirmation · Trimester Roadmap',
    category: 'Early & Antenatal',
    description:
      'Early and ongoing maternity consultations to review symptoms, answer questions, and plan your prenatal care.',
    department: 'Obstetrics',
    imageSrc: CLINIC_IMAGES.svcPregnancyConsult,
    whenToVisit: [
      'Positive home pregnancy test and first confirmation visit',
      'Questions on early pregnancy symptoms, diet, and rest',
      'Planning trimester-by-trimester follow-up visits',
    ],
    whatToExpect:
      'An unhurried conversation reviewing your health history, symptoms, and personalised schedule for upcoming maternity check-ins.',
  },
  {
    id: 'obs-antenatal',
    number: '02',
    title: 'Antenatal Care & Monitoring',
    focusLine: 'Routine Check-ins · Maternal Wellness',
    category: 'Early & Antenatal',
    description:
      'Regular trimester-wise clinical check-ins to monitor maternal well-being and support a healthy pregnancy.',
    department: 'Obstetrics',
    imageSrc: CLINIC_IMAGES.svcAntenatalCare,
    whenToVisit: [
      'Scheduled monthly or fortnightly antenatal check-ups',
      'Reviewing blood pressure, weight, and maternal comfort',
      'Discussing routine pregnancy milestones with your obstetrician',
    ],
    whatToExpect:
      'Consistent, calm monitoring throughout every trimester with clear explanations of what changes to expect next.',
  },
  {
    id: 'obs-maternal',
    number: '03',
    title: 'Maternal Health Guidance',
    focusLine: 'Nutrition · Daily Lifestyle Care',
    category: 'Early & Antenatal',
    description:
      'Practical nutrition, lifestyle, and wellness counselling tailored to each stage of your pregnancy.',
    department: 'Obstetrics',
    whenToVisit: [
      'Guidance on balanced pregnancy nutrition and hydration',
      'Managing everyday fatigue, sleep posture, and safe activity',
      'Understanding supplement routines prescribed by your doctor',
    ],
    whatToExpect:
      'Practical, everyday guidance shaped around your routine, dietary preferences, and stage of pregnancy.',
  },
  {
    id: 'obs-concerns',
    number: '04',
    title: 'Pregnancy-Related Concerns',
    focusLine: 'Timely Evaluation · Reassurance',
    category: 'Support & Postpartum',
    description:
      'Attentive medical evaluation and reassurance whenever unexpected discomforts or clinical questions arise.',
    department: 'Obstetrics',
    whenToVisit: [
      'Persistent nausea, backache, swelling, or pelvic discomfort',
      'Clarifying sudden changes or questions between routine visits',
      'Seeking calm, prompt obstetric guidance',
    ],
    whatToExpect:
      'A careful clinical assessment that listens to every symptom thoroughly and explains clear next steps without rushing.',
  },
  {
    id: 'obs-postpartum',
    number: '05',
    title: 'Postpartum Consultations',
    focusLine: 'After-Delivery Recovery · Mother Care',
    category: 'Support & Postpartum',
    description:
      'Post-delivery follow-up consultations focused on maternal recovery, comfort, and emotional well-being.',
    department: 'Obstetrics',
    imageSrc: CLINIC_IMAGES.svcPostpartumCare,
    whenToVisit: [
      'Post-delivery physical recovery and healing check-ins',
      'Guidance on energy, rest, and postpartum nutrition',
      'Addressing mood changes or post-birth comfort concerns',
    ],
    whatToExpect:
      'Supportive mother-centred follow-up care focused on helping you heal comfortably after childbirth.',
  },
  {
    id: 'obs-reproductive',
    number: '06',
    title: "Women's Reproductive Health Guidance",
    focusLine: 'Pre-Conception · Fertility Readiness',
    category: 'Support & Postpartum',
    description:
      'Pre-conception discussions and reproductive health planning to help you prepare with clarity.',
    department: 'Obstetrics',
    whenToVisit: [
      'Planning a pregnancy in the coming months',
      'Reviewing menstrual cycle regularity prior to conception',
      'Pre-pregnancy wellness and lifestyle readiness',
    ],
    whatToExpect:
      'Clear, encouraging guidance on preparing your body and addressing any health questions ahead of pregnancy.',
  },
];

export const GYNECOLOGY_SERVICES: ServiceItem[] = [
  {
    id: 'gyn-consult',
    number: '01',
    title: 'Gynecological Consultations',
    focusLine: 'Private Check-ups · Open Dialogue',
    category: 'Counselling & Wellness',
    description:
      'Comprehensive women’s health consultations in a confidential, respectful, and supportive clinical environment.',
    department: 'Gynecology',
    imageSrc: CLINIC_IMAGES.svcGynecConsult,
    whenToVisit: [
      'Annual preventive women’s health check-in',
      'Pelvic discomfort, unusual discharge, or general worries',
      'First-time gynecology visit in a reassuring setting',
    ],
    whatToExpect:
      'A private, respectful consultation where you are heard patiently and every step is explained before proceeding.',
  },
  {
    id: 'gyn-menstrual',
    number: '02',
    title: 'Menstrual Health & Period-Related Concerns',
    focusLine: 'Cycle Rhythm · Pain & Flow Relief',
    category: 'Cycle & Hormonal',
    description:
      'Thorough evaluation and personalised medical guidance for irregular cycles, discomfort, or heavy bleeding.',
    department: 'Gynecology',
    whenToVisit: [
      'Delayed, missed, or unpredictable menstrual cycles',
      'Painful cramps or unusually heavy menstrual flow',
      'Mid-cycle spotting or sudden changes in cycle pattern',
    ],
    whatToExpect:
      'Detailed cycle history review and clear, tailored medical guidance to help bring comfort and predictability back.',
  },
  {
    id: 'gyn-pcos',
    number: '03',
    title: 'PCOS/PCOD Consultations',
    focusLine: 'Ovarian Balance · Long-Term Guidance',
    category: 'Cycle & Hormonal',
    description:
      'Structured medical guidance and long-term cycle management strategies for PCOS and PCOD concerns.',
    department: 'Gynecology',
    imageSrc: CLINIC_IMAGES.svcPcosPcod,
    whenToVisit: [
      'Irregular periods alongside acne, weight shifts, or fatigue',
      'Understanding existing PCOS/PCOD findings clearly',
      'Long-term cycle regulation and wellness planning',
    ],
    whatToExpect:
      'Step-by-step medical and lifestyle guidance designed to be practical, sustainable, and easy to follow.',
  },
  {
    id: 'gyn-hormonal',
    number: '04',
    title: 'Hormonal Health Concerns',
    focusLine: 'Endocrine Harmony · Life Stages',
    category: 'Cycle & Hormonal',
    description:
      'Careful clinical assessment of hormonal symptoms across adolescence, reproductive years, and midlife.',
    department: 'Gynecology',
    whenToVisit: [
      'Mood fluctuations, unexplained fatigue, or sleep changes',
      'Teenage cycle transitions or adult hormonal shifts',
      'Reviewing hormone-related symptoms with a specialist',
    ],
    whatToExpect:
      'Thoughtful evaluation connecting your symptoms with clear, evidence-based explanations and supportive care.',
  },
  {
    id: 'gyn-contraception',
    number: '05',
    title: 'Contraception & Family Planning Counselling',
    focusLine: 'Informed Choices · Judgement-Free',
    category: 'Counselling & Wellness',
    description:
      'Evidence-based, judgement-free counselling to help you choose safe, suitable family planning options.',
    department: 'Gynecology',
    whenToVisit: [
      'Comparing everyday and long-acting contraception options',
      'Postpartum spacing and family planning discussions',
      'Questions about switching methods or side effects',
    ],
    whatToExpect:
      'Open, confidential counselling explaining effectiveness, suitability, and comfort for every option.',
  },
  {
    id: 'gyn-reproductive',
    number: '06',
    title: 'Reproductive Health Counselling',
    focusLine: 'Fertility Awareness · Preventive Care',
    category: 'Counselling & Wellness',
    description:
      'Open, private discussions addressing fertility questions, preventive care, and reproductive wellness.',
    department: 'Gynecology',
    whenToVisit: [
      'Questions about fertility, ovulation, and cycle timing',
      'Confidential reproductive wellness discussions',
      'Guidance for young women navigating adult health',
    ],
    whatToExpect:
      'Warm, supportive dialogue in complete privacy so you leave feeling informed and confident.',
  },
  {
    id: 'gyn-menopause',
    number: '07',
    title: 'Menopause-Related Consultations',
    focusLine: 'Midlife Comfort · Transition Care',
    category: 'Specialist Care',
    description:
      'Supportive medical guidance for perimenopause and menopause transitions, comfort, and bone-heart wellness.',
    department: 'Gynecology',
    whenToVisit: [
      'Hot flashes, night sweats, or irregular perimenopause cycles',
      'Sleep disruption, mood changes, or dryness discomfort',
      'Guidance on staying active and well during midlife',
    ],
    whatToExpect:
      'Empathetic, practical support tailored to easing menopause symptoms and protecting long-term wellness.',
  },
  {
    id: 'gyn-laparoscopy',
    number: '08',
    title: 'Gynaecological Laparoscopic Surgery Consultations',
    focusLine: 'Keyhole Evaluation · Specialist Opinion',
    category: 'Specialist Care',
    description:
      'Specialist surgical consultations evaluating minimally invasive laparoscopic options and recovery guidance.',
    department: 'Gynecology',
    imageSrc: CLINIC_IMAGES.svcLaparoscopyConsult,
    whenToVisit: [
      'Seeking a specialist consultation on laparoscopic gynae options',
      'Second-opinion review of gynaecological surgical recommendations',
      'Understanding minimally invasive evaluation and recovery',
    ],
    whatToExpect:
      'Clear, detailed consultation with Dr. Akanksha Bansal covering surgical suitability, expectations, and questions.',
  },
];

export const GENERAL_OPD_SERVICES: ServiceItem[] = [
  {
    id: 'opd-physician',
    number: '01',
    title: 'General Physician Consultations',
    focusLine: 'Adult & Family Care',
    category: 'General OPD',
    description:
      'Accessible everyday outpatient consultations for adults and families in Sector 117, Mohali.',
    department: 'General OPD',
    whenToVisit: ['Routine medical consultations for adults and elders'],
    whatToExpect: 'Attentive outpatient review and clear daily care recommendations.',
  },
  {
    id: 'opd-illness',
    number: '02',
    title: 'Common Illness Consultations',
    focusLine: 'Fevers, Colds & Fatigue',
    category: 'General OPD',
    description:
      'Timely outpatient evaluation and guidance for seasonal fevers, colds, fatigue, and routine ailments.',
    department: 'General OPD',
    whenToVisit: ['Seasonal viral symptoms, cough, or persistent tiredness'],
    whatToExpect: 'Prompt symptom assessment and practical recovery guidance.',
  },
  {
    id: 'opd-preventive',
    number: '03',
    title: 'Preventive Healthcare Guidance',
    focusLine: 'Healthy Routines',
    category: 'General OPD',
    description:
      'Practical medical advice on preventive habits, routine wellness check-ins, and healthy daily routines.',
    department: 'General OPD',
    whenToVisit: ['Annual wellness discussions and lifestyle guidance'],
    whatToExpect: 'Structured recommendations suited to your age and routine.',
  },
  {
    id: 'opd-general',
    number: '04',
    title: 'General Health Concerns',
    focusLine: 'Day-to-Day Clarity',
    category: 'General OPD',
    description:
      'Patient-centred outpatient discussions for day-to-day physical concerns that need clinical clarity.',
    department: 'General OPD',
    whenToVisit: ['Everyday aches, digestive discomfort, or mild symptoms'],
    whatToExpect: 'Clear explanations and attentive listening without rushing.',
  },
  {
    id: 'opd-followup',
    number: '05',
    title: 'Follow-up Consultations',
    focusLine: 'Recovery Check-ins',
    category: 'General OPD',
    description:
      'Continuity visits to review ongoing recovery, symptom changes, and next steps in your care plan.',
    department: 'General OPD',
    whenToVisit: ['Reviewing progress after an earlier outpatient visit'],
    whatToExpect: 'Thoughtful continuity of care focused on comfortable recovery.',
  },
  {
    id: 'opd-assessment',
    number: '06',
    title: 'Basic Health Assessment Guidance',
    focusLine: 'Vitals & Symptoms Review',
    category: 'General OPD',
    description:
      'Clear outpatient review of general vitals, symptoms, and personalised recommendations for follow-up care.',
    department: 'General OPD',
    whenToVisit: ['Routine vital checks and general physical guidance'],
    whatToExpect: 'Calm, straightforward summary of next health steps.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Compassionate Medical Care',
    description: 'Warm, respectful consultations where empathy and clinical precision work together.',
  },
  {
    title: 'Patient-Centred Approach',
    description: 'Unrushed appointments focused on listening carefully and answering every question.',
  },
  {
    title: 'Personalised Consultations',
    description: 'Individualised advice aligned with your symptoms, comfort, and life stage.',
  },
  {
    title: 'Comfortable Environment',
    description: 'A calm, hygienic, and private clinic designed to make women feel genuinely at ease.',
  },
  {
    title: "Women's Healthcare Focus",
    description: 'Dedicated expertise spanning obstetrics, gynaecology, and reproductive health counselling.',
  },
  {
    title: 'Convenient Mohali Location',
    description: 'Located at SCO-419, TDI South Ex 2, Sector 117 — roughly 3 minutes from Industrial Area.',
  },
];

export const VERIFIED_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'DrTanya Sharma',
    meta: '5 reviews',
    timeAgo: '5 months ago',
    rating: 5,
    text: 'I had an excellent experience with Dr. Akanksha Bansal. She is extremely professional, kind, and compassionate. She listened patiently to all my concerns, explained everything clearly, and made me feel comfortable throughout the consultation. I truly appreciated the personalized care and attention I received. I highly recommend Dr. Akanksha Bansal to anyone looking for a knowledgeable and caring gynecologist. Thank you for the outstanding service🌸',
  },
  {
    id: 'rev-2',
    author: 'Himani Sharma',
    meta: '2 reviews',
    timeAgo: '5 months ago',
    rating: 5,
    text: 'I had a wonderful experience with Dr. Akanksha Bansal. She is extremely kind, patient, and professional. She listens carefully to every concern, explains everything in a simple and reassuring way, and provides the best treatment.',
  },
  {
    id: 'rev-3',
    author: 'Tungish Bansal',
    meta: 'Local Guide · 17 reviews',
    timeAgo: '5 months ago',
    rating: 5,
    text: 'Dr. Akanksha Bansal is a top notch gynecologist. She has a very compassionate and detail oriented approach towards the case. She listens to the complaints thoroughly and is never in a rush.',
  },
  {
    id: 'rev-4',
    author: 'divya bansal',
    meta: '4 reviews',
    timeAgo: '5 months ago',
    rating: 5,
    text: 'A very good surgeon and gynaecologist with laproscopic skills for all your gynae-obgy needs. You can trust her all your gynaecological and obstretic needs. Her skills are very fine and precise.',
  },
  {
    id: 'rev-5',
    author: 'Aman Pathania',
    meta: 'Google Review',
    timeAgo: '5 months ago',
    rating: 5,
    text: 'Dr akasksha banshal is the best doctor in tricity mohali.......mam ka behavior bhut hi Acha h......hr chij ka solution dete h ache se guide krte h',
  },
  {
    id: 'rev-6',
    author: 'Om Creation om g kurti wale',
    meta: 'Local Guide · 2 reviews',
    timeAgo: '5 months ago',
    rating: 5,
    text: 'Achi service hai',
  },
];

export const EMERGENCY_CONTRACEPTION_MYTHS_FACTS: MythFactItem[] = [
  {
    id: 'ec-1',
    topic: 'How It Works',
    myth: 'Emergency contraceptive pills cause an abortion.',
    fact: 'Oral emergency contraception works primarily by delaying or preventing ovulation before fertilisation occurs. It does not terminate or disrupt an established pregnancy.',
  },
  {
    id: 'ec-2',
    topic: 'Fertility Safety',
    myth: 'Using emergency contraception causes permanent infertility.',
    fact: 'Emergency contraceptive pills have no lasting effect on future fertility. Normal menstrual cycles and ovulation typically resume promptly after use.',
  },
  {
    id: 'ec-3',
    topic: 'Regular Use vs Backup',
    myth: 'It can replace regular, ongoing birth control methods.',
    fact: 'It is intended strictly as a backup option after unprotected intercourse or contraceptive failure. Regular ongoing methods are more effective and suitable for routine contraception.',
  },
  {
    id: 'ec-4',
    topic: 'Timing Window',
    myth: 'It is only effective the morning right after intercourse.',
    fact: 'Depending on the prescribed method, emergency contraception is most effective when taken as soon as possible, and oral options can be used within 72 to 120 hours (3–5 days).',
  },
  {
    id: 'ec-5',
    topic: 'STI Protection',
    myth: 'Emergency contraceptive pills protect against sexually transmitted infections.',
    fact: 'Emergency contraception only helps prevent unintended pregnancy and offers no protection against STIs. Barrier methods such as condoms are needed for STI protection.',
  },
];

export interface MemoryItem {
  id: string;
  originalUrl: string;
  highResUrl: string;
  alt: string;
  caption: string;
  tag: string;
  orientation: 'landscape' | 'portrait' | 'tall';
}

function toHighResGooglePhoto(url: string): string {
  return url.replace(/=[^=]+$/, '=s1200');
}

const RAW_MEMORIES: Array<{
  id: string;
  url: string;
  alt: string;
  caption: string;
  tag: string;
  orientation: 'landscape' | 'portrait' | 'tall';
}> = [
  {
    id: 'mem-1',
    url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7jAp5Uf4wAnN0KkJ11JBR-MwbKLhi6UhlXBXvdqvoDyy_lLGhhYfsQ7RgkNYc8VNWbQQKTysNM7FCXi1V7Z7N9m6ysgIjo2KyiGwxfG_0SPQhtOdyiQfmQQHPi-UPKY-W2mxR0AYDrDYUU=s680-w680-h510-rw',
    alt: 'Heartwarming moment shared between Dr. Akanksha Bansal and patients at Aureva Healthcare',
    caption: 'Warm smiles and heartfelt gratitude after care',
    tag: 'Featured Moment',
    orientation: 'landscape',
  },
  {
    id: 'mem-2',
    url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7fa9zzMLrVBk5TVw4AuuJNT0mlTZSyjweLeqNmJ4STwqCQ6h7F1WFXDDjpM7SrWLqEh1-EptVzfgqphDuhBp5rmGRw588n6EGexsq4cvsiMPNPQpTB-vV9CzBsJIJn_d-EhgDv=w141-h235-n-k-no-nu',
    alt: 'Cherished patient memory with Dr. Akanksha Bansal in Mohali',
    caption: 'Celebrating happy beginnings together',
    tag: 'Patient Bond',
    orientation: 'tall',
  },
  {
    id: 'mem-3',
    url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4AqeCZ9e5xJq_NarJhwhtVG5TYioBSZehCX7lt5aZOhg5inliejWO8-fmbxyuB0YjgT1rChLNqs_Jwullh4LFRShnWhyD1THakp45O3LAcWibM77C_Rdk4GA9zwCdsifE73sUK=w141-h101-n-k-no-nu',
    alt: 'Joyful family moment with Dr. Akanksha Bansal at Aureva Healthcare',
    caption: 'Moments of comfort and shared joy',
    tag: 'Family Care',
    orientation: 'landscape',
  },
  {
    id: 'mem-4',
    url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7R82eXkVg1NbzrKMpVJGaIia9hfZEgHqROdBtnsvIiDEBRPIDqaSMm6xKkx1KuvolqQDg9awN0w3EPoP0x0lVXWPeJsevGyhzLhQGKYnc6WB3humaklY8_RfsPCdukoROHbTok=w141-h101-n-k-no-nu',
    alt: 'Smiling patient visit captured at Aureva Healthcare Mohali',
    caption: 'Reassuring visits that feel like family',
    tag: 'Clinic Memory',
    orientation: 'landscape',
  },
  {
    id: 'mem-5',
    url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb55Y81EC55QOzxwCiBrZftdsyrQ9wCWfx06vQOPThYallmYeMWOotipFhNqhcC-NXtFfrCluCOXm0h3LXPidttHI6qw5Ul0SRHqabG9Eqgg1iEsp_UAYH3898_L9PfIv455DC21DyAugGA=w141-h101-n-k-no-nu',
    alt: 'Happy milestone celebrated with Dr. Akanksha Bansal',
    caption: 'Every milestone deserves a smile',
    tag: 'Milestone',
    orientation: 'landscape',
  },
  {
    id: 'mem-6',
    url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4_YlP_zRqwq1o30owLklmf5e4VnyoYtKOpdOLNjqN0azIIsUqwfqUWS2jJKyYprSRbp0_lNaMdozxvLYEiPKq2UNRHvFcbJNL7uv1Bj80kS6sia1lmy-3MxB2OXnRRIhcBCrkG_A=w141-h235-n-k-no-nu',
    alt: 'Emotional keepsake photo with Dr. Akanksha Bansal and family',
    caption: 'Memories built on trust and compassion',
    tag: 'Trust & Care',
    orientation: 'tall',
  },
  {
    id: 'mem-7',
    url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7dJTkwx96VIGg0UZy8QEC-wXIpFXZ0j9cedmiciHVJ8tHeohYdMFyQ2Mmtd7BPhSZ92Cwdbh8AcJaHulBPw9vE800ZdazbR5wFoM4xAMmNCgNJmC7gjdJBup8r7MTmwwxwn2dL=w141-h101-n-k-no-nu',
    alt: 'Warm interaction between Dr. Akanksha Bansal and her patients',
    caption: 'Listening with heart, guiding with care',
    tag: 'With Patients',
    orientation: 'landscape',
  },
  {
    id: 'mem-8',
    url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4lu36cFA-u-us5SsTX9J64Ary8XRMlVGSwqdZtFPj2Q_nXprzr4n_Qqwja3QnfKfHk5Bc2gA_WHQLnBn4AB6ifmFHD_RKYzhpTZ_er45PCN1rJAsg3eqcEvtZcudZgnw_di2yhGg=w141-h101-n-k-no-nu',
    alt: 'Grateful family photo from Aureva Healthcare Mohali',
    caption: 'Heartfelt moments with grateful families',
    tag: 'Gratitude',
    orientation: 'landscape',
  },
  {
    id: 'mem-9',
    url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb7GAzF1QburpofREyicWV6_SwMAHWK5HVuah2o5vxBDKTZUY30EK_ita3-1eBVIuG5qnXUAz3KMfI1mtewYv7OEeBnVTBtUzEK6b_S_dfYXzcL3ljGEZZTOE0mliL3pqppty6Q=w141-h118-n-k-no-nu',
    alt: 'Welcoming moment inside Aureva Healthcare with Dr. Akanksha Bansal',
    caption: 'Where empathy meets clinical care',
    tag: 'Warm Welcome',
    orientation: 'landscape',
  },
  {
    id: 'mem-10',
    url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb4n4b8-qP66lA6jt5Q80qmRHj6HVyINj_7X9nBGz07eYrqoP_zoaT96baz3bgm5sORpxdM1UKI_y9pb0_I5JPgL3rJbfeqs_ZaFcciULQmaMJQPu4eKgpUFq3sVXx_HATRGE8tV=w141-h101-n-k-no-nu',
    alt: 'Shared happiness with patients at Aureva Healthcare',
    caption: 'Stories of strength and recovery',
    tag: 'Happy Stories',
    orientation: 'landscape',
  },
  {
    id: 'mem-11',
    url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb68Mg7ZN26j2zoPSU3FUt13balfCAO9DKbwL-Qz8hzL4jq7tarvTuuyLZKBYX1gXtVyLcmapZnM2bZg0wVyLOkkoDOVkv87pVkbFiHrNda5iYdF3z91I2AeaI5O6Gin16Yz1xQ=w141-h235-n-k-no-nu',
    alt: 'Special portrait memory with Dr. Akanksha Bansal',
    caption: 'Cherished connections beyond the clinic',
    tag: 'Cherished Bond',
    orientation: 'tall',
  },
  {
    id: 'mem-12',
    url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb6DxZRNaQiZQKRbiu7VGcUIR2rAIBWLm2nrtpjVfTUBcb86vhZdAAMhHjo7aRMYCSSrpUfVlggl51ZkWevKe5sshgFgNY9OvGYsk0BOw5A2jDb2os7Fi4BhGtXQca9GxLVf5ZP4=w141-h101-n-k-no-nu',
    alt: 'Positive patient experience with Dr. Akanksha Bansal',
    caption: 'Confidence, comfort, and lasting trust',
    tag: 'Patient Joy',
    orientation: 'landscape',
  },
  {
    id: 'mem-13',
    url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb49mPaHG_F0nDh7Cy9473J-Zw-WxQ-UVBEtcwbMEaJW2xbAOVoUK_dODB9tJZHFYQgy_pWcZAKc2olaBecrBkw2dOTDj7Q0usvG5lVbgJIJZJcD2rnXac6D-G8FfrkhOdHXOUt_9Q=w141-h176-n-k-no-nu',
    alt: 'Heartfelt appreciation moment with Dr. Akanksha Bansal',
    caption: 'Thank-you moments we hold close',
    tag: 'Appreciation',
    orientation: 'portrait',
  },
  {
    id: 'mem-14',
    url: 'https://lh3.googleusercontent.com/gps-cs-s/ALf8eb5L_urQh-Do6DBv2FZAl9s1QsaMrMwUZT0UbF1Dfx_8nWuPu982PhLD1FDqCsKlOxQ7I6e230r8VvkrBVlZDKcKHoIUiu37xixuF1gg2ohZ_xY5DwNrl2TsotU8yRTqo0f1zXA3=w141-h176-n-k-no-nu',
    alt: 'Joyful keepsake photo at Aureva Healthcare Mohali',
    caption: 'Supporting every step with warmth',
    tag: 'With Care',
    orientation: 'portrait',
  },
];

export const PATIENT_MEMORIES: MemoryItem[] = RAW_MEMORIES.map((item) => ({
  id: item.id,
  originalUrl: item.url,
  highResUrl: toHighResGooglePhoto(item.url),
  alt: item.alt,
  caption: item.caption,
  tag: item.tag,
  orientation: item.orientation,
}));

