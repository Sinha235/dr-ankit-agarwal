import { Clock3, Mail, MapPin, PhoneCall } from 'lucide-react'

const aboutTimelineItems = [
  {
    title: 'MBBS',
    institution: 'GMC, Patiala',
    note: 'First',
    text: 'The foundation of clinical training in surgery.',
  },
  {
    title: 'MS',
    institution: 'PGIMER, Chandigarh',
    note: 'First',
    text: 'General surgery residency refined surgical judgment.',
  },
  {
    title: 'MCh',
    institution: 'AIIMS, New Delhi',
    note: 'Gold Medalist',
    text: 'Plastic, reconstructive and burns surgery.',
  },
  {
    title: 'Clinical Observership',
    institution: 'Harvard Medical School, Boston, USA',
    text: 'Observership at Brigham and Women’s Hospital.',
  },
  {
    title: 'Advanced Plastic Surgery Training',
    institution: 'IAAPS Fellowships — Delhi • Surat',
    text: 'Two focused fellowships in aesthetic and wound care.',
  },
]

const philosophyCards = ['Natural Results', 'Personalised Care', 'Safety First']

const aboutMemberships = [
  { name: 'IAAPS', full: 'Indian Association of Aesthetic Plastic Surgeons', logo: '/iaaps logo.png' },
  { name: 'ISAPS', full: 'International Society of Aesthetic Plastic Surgery', logo: '/ISAPS logo.png' },
  { name: 'IWCA', full: 'Inter-professional Wound Care Association', logo: '/IWCA logo.png' },
  { name: 'APSI', full: 'Association of Plastic Surgeons of India', logo: '/APSI logo.png' },
]

const aboutAwards = [
  {
    title:
      'Best paper award — Reliability and learning curve of surgeon-conducted colour Doppler ultrasound in mapping ALT flap perforators',
    event: 'DAPSICON',
    year: '2026',
  },
  {
    title:
      'Cash prize winner — Biodegradable Temporising Matrix (BTM) vs Matriderm in Dermal Reconstruction: A Prospective Comparative Study',
    event: 'IWCAcon',
    year: '2026',
  },
  {
    title: 'WHO travel grant for surveillance of lymphedema patients in high endemic regions of India',
    event: 'World Health Organization',
    year: '2025',
  },
  {
    title: 'Silver medal in North Zonal Chess competition',
    event: '',
    year: '2010',
  },
]

const aboutPublications = [
  {
    citation:
      'Aggarwal A, Irrinki S, Kurdia KC, et al. Modified enhanced recovery after surgery (ERAS) protocol versus non-ERAS protocol in patients undergoing emergency laparotomy for acute intestinal obstruction: a Randomized Controlled Trial.',
    source: 'World J Surg. 2023;47(12):2990-9.',
  },
  {
    citation:
      'Aggarwal A, Tiwari R, R M, Gupta K, Singhal M. A comparative analysis of different cartilage grafts used for secondary correction of nasal deformities in cleft lip and palate patients: a case series.',
    source: 'J Postgrad Med Edu Res. 2025;59(3):124-129.',
  },
  {
    citation: 'Dash S, Aggarwal A, Tiwari R. Multiple schwannomas of the median nerve.',
    source: 'J Peripher Nerve Surg. 2025;9:70-74.',
  },
  {
    citation:
      'Manju R, Tiwari R, Nayyar R, Singhal M, Aggarwal A, Komal G. A systematic review on the role of robotic microsurgery for brachial plexus reconstruction.',
    source: 'J Peripher Nerve Surg. 2025;9:2-9.',
  },
  {
    citation:
      'Aggarwal A, Manju R, Gupta K, Singhal M, Tiwari R. A rare anatomical variation of the musculocutaneous nerve and its clinical implications in double fascicular transfer: a case report.',
    source: 'J Postgrad Med Edu Res. (Accepted).',
  },
  {
    citation:
      'Aggarwal A, Tiwari R, Dash S. Evaluating the efficacy of smartwatch-based mobility reminders in pressure sore prevention: a pilot observational study.',
    source: 'Int Surg J. 2025;12.',
  },
  {
    citation:
      'Gupta K, Aggarwal A, Singhal M, Tiwari R. Single-stage chimeric temporoparietal fascia flap for complex dorsal thumb reconstruction following paediatric electrical burn.',
    source: 'BMJ Case Reports. (Under review).',
  },
  {
    citation:
      'Aggarwal A, Singhal M, Tiwari R. Rhinoplasty in Binder syndrome: the multicomponent costal cartilage reconstruction technique.',
    source: 'J Craniofacial Surg. (Under review).',
  },
  {
    citation:
      'Aggarwal A, Tiwari R, Singhal M, Chauhan S, Manas RK, Goel A. Quantifying the color Doppler ultrasound learning curve for ALT flap perforator mapping: a prospective blinded study.',
    source: 'Indian J Plast Surg. 2025;58(Suppl 1):A179.',
  },
]

const aboutBookChapters = [
  {
    citation: 'Aggarwal A, Tiwari R. Temporoparietal fascia flap.',
    source: 'In: A to Z of Flaps — Mastering Reconstructive Microsurgery, 2024.',
  },
  {
    citation: 'Aggarwal A, Tiwari R. Syndromic and atypical cleft anatomy, pathology and management.',
    source:
      'In: Speech Rehabilitation in Craniofacial Anomalies, Laryngectomy, and Tracheostomy: A Multidisciplinary Guide, 2026.',
  },
]

const aboutPatents = [
  {
    title: 'Patient-specific Surgical Guide System and Method for Auricular Reconstruction',
    inventors: 'Saumyam Dwivedi, Shivangi Saha, Maneesh Singhal, Ankit Aggarwal',
    ref: 'International Application No. A61B001717000',
  },
]

const aboutExpectations = [
  'Super-speciality MCh Plastic Surgeon from AIIMS, Delhi',
  'Individualised Treatment Planning',
  'Honest, Evidence-Based Guidance',
  'Advanced Surgical Techniques',
  'Focus on Natural, Proportionate Results',
  'Comprehensive Follow-up Care',
]

const aboutGalleryImages = [
  '/aboutme1.webp',
  '/aboutme2.webp',
  '/aboutme3.jpg',
  '/aboutme4.JPG',
  '/aboutme5.JPG',
  '/aboutme7.jpg',
]

const journeyTiles = [
  {
    step: '01',
    title: 'Consult and map',
    text: 'We begin with a focused consultation, image review, and a clear sense of what your skin needs now.',
  },
  {
    step: '02',
    title: 'Build the plan',
    text: 'Treatments, timelines, and maintenance are sequenced so progress feels structured rather than overwhelming.',
  },
  {
    step: '03',
    title: 'Track and refine',
    text: 'Follow-ups, photo checks, and practical adjustments keep the journey responsive to real life.',
  },
]

const beforeAfterCases = [
  {
    title: 'Blepharoplasty',
    before: '/blepharoplasty_preop.jpeg',
    after: '/blepharoplasty_postop.jpeg',
  },
  {
    title: 'Facelift',
    before: '/facelift_preop.jpeg',
    after: '/facelift_postop.jpeg',
  },
  {
    title: 'Rhinoplasty',
    before: '/rhinoplasty_preop.jpeg',
    after: '/rhinoplasty_postop.jpeg',
  },
  {
    title: 'Tummy Tuck',
    before: '/tummytuck_preop.jpeg',
    after: '/tummytuck_postop.jpeg',
  },
  {
    title: 'Gynecomastia',
    before: '/gyanecomasti_preop.jpeg',
    after: '/gyanecomasti_postop.jpeg',
  },
]

const faqSectionData = [
  {
    question: 'Can I self-host Spectrum?',
    answer: 'Yes, you can self-host Spectrum and use your own phone number. However, we recommend using Spectrum Cloud, which is free for personal use with up to 10 users. With Spectrum Cloud, you\'ll receive a managed phone number at no additional cost, along with access to more advanced features and a fully managed experience.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, debit cards, and PayPal. For annual subscriptions, we also offer invoicing for business customers.',
  },
  {
    question: 'Can I upgrade or downgrade my plan?',
    answer: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we\'ll prorate the difference on your next billing cycle.',
  },
  {
    question: 'What does "Auto Scale Required" mean for Business tier?',
    answer: 'Auto Scale Required means that as your usage grows, the system will automatically allocate additional resources to handle the increased load without any manual intervention needed on your end.',
  },
  {
    question: 'When will WhatsApp, SMS/RCS, and Phone Call be available?',
    answer: 'These features are currently in active development and will be rolled out in Q3 2026. Beta access will be available for Business tier customers starting next month.',
  },
  {
    question: 'Do I need technical expertise to use Spectrum?',
    answer: 'Not at all. Spectrum is designed to be intuitive and user-friendly. The cloud version requires zero technical setup, and we provide comprehensive documentation and support for self-hosted deployments.',
  },
]

const serviceCategories = [
  {
    slug: 'procedure',
    label: 'Procedures',
    services: [
      {
        slug: 'rhinoplasty',
        title: 'Rhinoplasty',
        tagline: 'Nose reshaping for balance, proportion, and breathing.',
        overview: 'A surgical procedure that reshapes the nose to improve facial harmony, refine the profile, or correct airflow issues. The approach is tailored to your anatomy — open or closed technique — with every step planned around your features.',
        benefits: ['Better facial balance and proportion', 'Improved nasal airflow and breathing', 'Refined profile from any angle', 'Results that settle into a natural look'],
        expectations: ['Swelling peaks at 48–72 hours and fades gradually', 'External cast removed at about one week', 'Visible refinement by 3–6 months', 'Final result evaluated at the one-year mark'],
        recovery: 'Most patients return to work within 7–10 days. Strenuous activity is avoided for 4–6 weeks.',
      },
      {
        slug: 'facelift',
        title: 'Facelift',
        tagline: 'Turning back time. Without changing who you are.',
        overview: 'A facelift is a specialized surgical procedure designed to restore a more youthful, refreshed appearance to the lower two-thirds of the face and the neck. Rather than simply pulling the skin tight, a modern facelift addresses the underlying structural changes caused by time, gravity, and a natural loss of tissue elasticity.',
        benefits: ['Improves jowls and jawline definition', 'Softens deep nasolabial folds and marionette lines', 'Addresses midface hollowness and neck laxity', 'Creates a refreshed, natural-looking result rather than a tight or pulled appearance'],
        expectations: ['General anaesthesia', '3 to 4 hours with overnight stay', 'Results may remain noticeable for approximately 8 to 12 years or longer', 'Recovery is usually 1–2 weeks'],
        recovery: 'Most patients can return to desk-based work within 1–2 weeks and to social outings within about two to three weeks.',
      },
      {
        slug: 'blepharoplasty',
        title: 'Blepharoplasty',
        tagline: 'Eyelid surgery for brighter, more awake eyes.',
        overview: 'Removes excess skin and fat from the upper or lower eyelids to reduce puffiness, heaviness, and tired-looking eyes. In severe upper-lid cases it can also improve the field of vision.',
        benefits: ['Brighter, more awake appearance', 'Reduced under-eye bags and puffiness', 'Clearer field of vision in severe cases', 'Incisons hidden in natural creases'],
        expectations: ['Stitches removed at 5–7 days', 'Swelling and bruising settle in 2–4 weeks', 'Scars fade into natural lid creases'],
        recovery: 'Cold compresses and head elevation speed healing. Light screen-based work is possible from day two.',
      },
      {
        slug: 'brow-lift',
        title: 'Brow Lift Surgery',
        tagline: 'Where Subtle Elevation Changes Everything',
        overview: 'A brow lift is a specialized surgical procedure designed to restore a youthful, refreshed position to the eyebrows and smooth the forehead. Over time, gravity, tissue relaxation, and repetitive facial expressions cause the brow to shift downward. This drooping can make you look tired, angry, or worried—even when you feel completely energized. By gently elevating a descended brow, this procedure brightens the upper face, opens up heavy or hooded eyes, and softens vertical frown lines and horizontal forehead creases.',
        benefits: ['Brightens the upper face and opens up heavy or hooded eyes', 'Softens vertical frown lines and horizontal forehead creases', 'Endoscopic technique hides incisions behind the hairline', 'Minimal scarring, no skin removal, and rapid recovery'],
        expectations: ['General or local anaesthesia', '1 to 2.5 hours depending on the technique', 'Day care with same-day discharge', 'Most patients resume desk work within 4–5 days'],
        recovery: 'Sutures are typically removed at 5–7 days. Temporary numbness or itching of the scalp may persist for 4–6 weeks as the nerves heal.',
      },
      {
        slug: 'buccal-fat-removal',
        title: 'Buccal Fat Removal',
        tagline: 'Refine the cheeks. Reveal the contours.',
        overview: 'Buccal fat removal is a specialized facial contouring procedure that removes part of the deep fat pad in the lower cheek. The result is a slimmer, more contoured mid-face, with more defined cheekbones and a sharper jawline. It takes about 30 to 45 minutes, is performed through a small incision inside the mouth, and leaves no visible scar.',
        benefits: ['Slimmer, more contoured mid-face', 'More defined cheekbones and jawline', 'No visible scar — incision inside the mouth', 'Permanent results'],
        expectations: ['Mild internal swelling for a few days', 'Soft diet for the first 2–3 days', 'Contour improves as swelling settles', 'Final result at 1–3 months'],
        recovery: 'Most patients return to work within 2–3 days. Swelling inside the cheeks settles over the first week.',
      },
      {
        slug: 'facial-fat-grafting',
        title: 'Facial Fat Grafting',
        tagline: 'Restore what time has gently taken away.',
        overview: 'As we age, the face doesn\'t just develop wrinkles — it slowly loses volume. Cheeks flatten, temples hollow, under-eyes sink, and the skin begins to look tired even when you feel well-rested. Facial fat grafting restores this lost volume using your own fat from areas like the abdomen, flanks, or thighs, giving the face a softer, healthier, more youthful appearance.',
        benefits: ['Restores natural facial volume', 'Uses your own fat — no foreign material', 'Improves skin quality with regenerative cells', 'Long-lasting, natural-looking results'],
        expectations: ['Swelling settles over 2–3 days', 'Some transferred fat is naturally reabsorbed', 'Results refine over 3 months', 'A touch-up is sometimes needed'],
        recovery: 'Minimal downtime. Expect 2–3 days of swelling and mild soreness at the donor site; most return to work within a week.',
      },
      {
        slug: 'dimpleplasty',
        title: 'Dimpleplasty',
        tagline: 'Create a smile that leaves an impression.',
        overview: 'A smile with dimples has universal appeal — it signals warmth, confidence, and youth. For people who don\'t have natural dimples, dimpleplasty offers a safe, reliable way to create them. It is a minimally invasive procedure performed entirely from inside the mouth, tailored to your face shape and smile dynamics so the results blend perfectly with natural expressions.',
        benefits: ['No visible scar — entirely intraoral', 'Permanent, natural-looking dimples', 'Done in under an hour', 'Tailored to your smile dynamics'],
        expectations: ['Mild swelling or tightness for 1–2 days', 'Soft food and antiseptic mouth rinse initially', 'Dimple settles into its natural shape over 3–4 weeks', 'Permanent attachment forms over a few weeks'],
        recovery: 'You walk out within an hour and can resume routine tasks the same day.',
      },
      {
        slug: 'liposuction',
        title: 'Liposuction',
        tagline: 'Body contouring for stubborn, diet-resistant fat.',
        overview: 'Uses thin cannulas to gently remove localized fat deposits from the abdomen, thighs, waist, arms, or back. Liposuction sculpts, tones, and defines — it is not a weight-loss tool.',
        benefits: ['Sculpted waist, thighs, and arms', 'Better fit of clothing', 'Contours that last with stable weight', 'Can be combined with skin tightening'],
        expectations: ['Compression garment worn for 4–6 weeks', 'Swelling decreases over several months', 'Final contours visible by 6 months'],
        recovery: 'Most return to work in 3–5 days. Light activity resumes from week two.',
      },
      {
        slug: 'abdominoplasty',
        title: 'Tummy Tuck',
        tagline: 'Removing excess skin and tightening the abdominal wall.',
        overview: 'Removes loose, excess skin from the abdomen and repairs separated abdominal muscles (diastasis), producing a flatter, firmer midsection. Especially beneficial after pregnancy or significant weight loss.',
        benefits: ['Flatter, firmer abdomen', 'Repaired muscle laxity and improved core strength', 'Removal of stretch-mark-dense skin', 'Improved posture and clothing fit'],
        expectations: ['Drains removed within 1–2 weeks', 'Scar matures and fades over a year', 'Final result visible around 6 months'],
        recovery: 'Expect 2–4 weeks before normal activity. A compression garment is worn for 4–6 weeks.',
      },
      {
        slug: 'high-definition-liposuction',
        title: 'High-Definition Liposuction',
        tagline: 'Where Stubborn Fat Ends, Definition Begins',
        overview: 'Stubborn fat doesn\'t always respond to healthy eating or regular exercise. Liposuction is a body contouring procedure designed to remove these resistant fat deposits and improve body proportions. It is not a weight-loss treatment. Instead, the goal is to create smoother, more balanced contours in areas such as the abdomen, flanks, back, thighs, arms, and chin. Utilizing advanced fluid-infiltration and micro-cannula technologies, Dr Aggarwal can sculpt virtually any area of the body with minimal downtime and completely natural-looking results.',
        benefits: ['Sculpted waist, thighs, and arms', 'Better fit of clothing', 'Contours that last with stable weight', 'Can be combined with skin tightening', 'High-definition sculpting reveals natural muscular anatomy'],
        expectations: ['Compression garment worn for 4–6 weeks', 'Swelling decreases over several months', 'Final contours visible by 6 months'],
        recovery: 'Most return to work in 3–5 days. Light activity resumes from week two.',
      },
      {
        slug: 'mommy-makeover',
        title: 'Mommy Makeover',
        tagline: 'After Motherhood, Feel Like Yourself Again',
        overview: 'Mommy Makeover Surgery is a customized cosmetic surgery designed to restore a woman\'s body after pregnancy and childbirth. Dr. Aggarwal creates personalized treatment plans that may combine tummy tuck, breast lift, breast augmentation, and liposuction to help women regain confidence and achieve natural-looking body contours. Mommy makeover procedures are tailored according to each patient\'s goals and medical condition. By combining procedures like a tummy tuck, breast lift or augmentation, and high-definition liposuction into a single surgical plan, a Mommy Makeover comprehensively restores your core strength, rejuvenates breast contours, and harmonizes your overall body proportions.',
        benefits: ['Restores core strength by repairing diastasis recti', 'Rejuvenates breast contours through lift, augmentation, or both', 'Removes stubborn fat deposits with high-definition liposuction', 'Comprehensive body restoration in a single surgical plan', 'Natural-looking, proportionate results'],
        expectations: ['General anaesthesia', '3 to 4 hours', '2-3 days hospital stay', '7-10 days early recovery'],
        recovery: 'Most patients return to desk work within 10-14 days. Light cardio at week 4, full exercise at 6-8 weeks.',
      },
      {
        slug: 'arm-lift',
        title: 'Arm Lift Surgery (Brachioplasty)',
        tagline: 'Freedom to Go Sleeveless Again. Let Your Arms Match the Weight You\'ve Lost.',
        overview: 'Arm lift surgery, also called brachioplasty, is a procedure that removes excess skin and may reduce localized fat from the upper arms. It can be considered when loose or sagging skin develops after significant weight loss, ageing or changes in skin elasticity. Dr. Aggarwal provides individualized assessment for arm lift surgery, with the surgical technique selected according to the amount and location of excess skin, your overall health and your aesthetic goals.',
        benefits: ['Removes excess, hanging skin from upper arms', 'Can address post-weight loss skin laxity (GLP-1 medications)', 'Improves arm contour and proportion', 'Mini or standard incision options available'],
        expectations: ['General anaesthesia', '1 to 2 hours', 'Day care', '5-7 days early recovery'],
        recovery: 'Most patients return to desk work within 5-7 days. Avoid heavy lifting for 6 weeks.',
      },
      {
        slug: 'thigh-lift',
        title: 'Thigh Lift Surgery (Thighplasty)',
        tagline: 'Where Weight Loss Ends, Refinement Begins. Refine the Thighs. Redefine the Silhouette.',
        overview: 'Thigh lift surgery or thighplasty, is a body-contouring procedure designed to remove excess skin and fat from the thighs. The procedure can improve the contour and proportion of the thighs, particularly when loose skin remains after significant weight loss, ageing or changes in body shape. Depending on the location and amount of excess skin, different thigh lift techniques may be considered, including an inner or medial thigh lift, a vertical thigh lift or other customized approaches. The appropriate technique depends on your skin quality, anatomy, weight stability and aesthetic goals.',
        benefits: ['Removes excess skin and fat from thighs', 'Addresses post-weight loss skin laxity (GLP-1 medications)', 'Can reduce inner thigh chafing and irritation', 'Multiple technique options: crescent, vertical, spiral'],
        expectations: ['General anaesthesia', '1 to 2 hours', 'Day care', '5-7 days early recovery'],
        recovery: 'Most patients return to desk work within 10-14 days. Low-impact cardio at week 4, full exercise at 6-8 weeks.',
      },
      {
        slug: 'gynecomastia',
        title: 'Gynecomastia',
        tagline: 'A flatter chest. A more confident you.',
        overview: 'Gynecomastia surgery is a highly effective procedure designed to reduce enlarged breast tissue in men, restoring a flatter, firmer, and more masculine chest contour. Enlarged male breasts can be caused by genetics, hormonal imbalances, weight fluctuations, or certain medications, and the condition often persists despite intensive diet and exercise.',
        benefits: ['Addresses true gynecomastia, pseudogynecomastia, or mixed gynecomastia', 'Combines advanced liposuction with precise surgical excision', 'Can remove glandular tissue that cannot be burned off through diet or weight loss', 'Provides a flatter, firmer, and more masculine chest contour'],
        expectations: ['General anaesthesia', '1 to 2 hours', 'Day care', '2–3 days early recovery with final contour refining over 6 months'],
        recovery: 'Many patients can return to desk-based work within a few days to about one week, depending on the extent of surgery and individual recovery.',
      },
      {
        slug: 'breast-augmentation',
        title: 'Breast Augmentation',
        tagline: 'Confidence, shaped to suit you.',
        overview: 'Breast augmentation is a surgical procedure that increases breast volume using implants, the patient’s own fat, or a combination of both techniques. The decision to undergo breast augmentation is not simply about increasing the size. It is about proportions, long-term comfort, lifestyle compatibility, and creating a result that remains appropriate years after surgery.',
        benefits: ['Breast implants, fat transfer, or hybrid augmentation can be selected', 'Implants provide predictable volume and shape improvement', 'Fat transfer offers natural tissue feel with simultaneous body contouring through liposuction', 'Hybrid augmentation softens contours, improves cleavage, and reduces implant visibility'],
        expectations: ['General anaesthesia', '1 to 1.5 hours', 'Day care', '3–4 days early recovery with final position seen by 3–6 months'],
        recovery: 'Desk based work can be resumed within 3–4 days. Walking and lower-body exercise are generally permitted during the first 1 to 2 weeks, while high-impact activity and upper-body training remain restricted.',
      },
      {
        slug: 'breast-reduction',
        title: 'Breast Reduction',
        tagline: 'Less weight. More freedom. More you.',
        overview: 'Breast reduction surgery is a highly transformative procedure designed to remove excess breast tissue, fat, and skin to achieve a breast size that is proportional to your body frame. Unlike purely cosmetic procedures, a breast reduction is frequently functional and therapeutic, providing profound relief from the chronic physical pain, skeletal strain, and skin irritation caused by overly heavy, large breasts.',
        benefits: ['Removes excess breast tissue, fat, and skin', 'Provides relief from back, shoulder and neck pain', 'Improves posture, mobility, and daily comfort', 'Reshapes and lifts the breasts to a higher, lighter position'],
        expectations: ['General anaesthesia', '2 to 3 hours', 'Overnight stay', '7–10 days early recovery'],
        recovery: 'Most patients feel comfortable returning to remote desk work or office duties by day 5 to 7, as long as heavy pulling or lifting is avoided.',
      },
      {
        slug: 'mastopexy',
        title: 'Breast Lift Surgery',
        tagline: 'Lift, reshape, and firm sagging breasts.',
        overview: 'A breast lift, or mastopexy, is a specialized surgical procedure designed to elevate, reshape, and firm sagging breasts. Over time, factors such as gravity, pregnancy, breastfeeding, significant weight fluctuations, and natural aging cause the skin envelope of the breast to lose its elasticity, leading to a deflated or drooping appearance.',
        benefits: ['Removes excess skin and tightens surrounding tissue', 'Repositions the nipple-areola complex to a higher position', 'Improves breast shape and firmness', 'Can be tailored to the degree of ptosis and excess skin'],
        expectations: ['General anaesthesia', '2 to 3 hours', 'Overnight stay', '7–10 days early recovery'],
        recovery: 'Many patients can return to light daily activities within about a week and desk-based work within 1–2 weeks. Heavy lifting, strenuous exercise, and upper-body workouts are usually restricted for 4–6 weeks.',
      },
      {
        slug: 'otoplasty',
        title: 'Otoplasty',
        tagline: 'Ear reconstruction for shape, position, and proportion.',
        overview: 'Ear reconstruction is a specialized surgical procedure designed to modify the size, shape, position, or proportion of the ears. Most commonly performed to bring prominent or “projecting” ears closer to the head, this surgery can also correct structural asymmetries or birth defects.',
        benefits: ['Prominent ears can be brought closer to the head', 'Asymmetry can be improved', 'Microtia and ear lobule deformities can be addressed', 'Facial harmony and self-confidence can improve in both children and adults'],
        expectations: ['General / Local anaesthesia', '1 to 2 hours', 'Usually day care', '5–7 days early recovery with nighttime headband use continuing for 4 to 6 weeks'],
        recovery: 'Most patients can return to school, office work, and routine activities within approximately one week. A supportive headband may be advised for longer, particularly while sleeping or during physical activity.',
      },
      {
        slug: 'hair-transplant',
        title: 'Hair Transplant',
        tagline: 'Permanent, natural regrowth through FUE grafting.',
        overview: 'Follicular Unit Extraction (FUE) transplants your own hair follicles to thinning or balding areas with no linear scar. The result is permanent, natural-looking density.',
        benefits: ['Permanent coverage with your own hair', 'No linear scar with FUE technique', 'Natural direction and density', 'Minimal downtime'],
        expectations: ['Crusts fall off at 7–10 days', 'Shedding at 3–4 weeks is normal', 'New growth visible at 4–6 months', 'Full result at 12–18 months'],
        recovery: 'Return to light duties the next day. Avoid heavy exertion for a week.',
      },
      {
        slug: 'lip-contouring',
        title: 'Lip Contouring',
        tagline: 'Beautifully defined. Naturally yours.',
        overview: 'Lip contouring is a personalised treatment designed to improve the shape, definition, symmetry and proportion of the lips while preserving their natural softness and movement. It is not simply about making the lips bigger.',
        benefits: ['Can improve lip volume, border definition, symmetry and projection', 'Can focus on hydration and subtle enhancement without significantly increasing size', 'May use lip fat grafting for longer-lasting enhancement', 'May include surgical lip lift or corrective contouring depending on anatomy'],
        expectations: ['Local anaesthesia', '30 to 45 minutes', 'Day care', '2–3 days early recovery with final contour assessed more accurately around 2 weeks'],
        recovery: 'Mild swelling, tenderness, redness or bruising may occur for the first 24–48 hours. Most visible swelling begins to settle by days 3 to 7.',
      },
      {
        slug: 'chin-augmentation',
        title: 'Chin Augmentation',
        tagline: 'Define the chin. Refine the profile.',
        overview: 'Chin augmentation using chin implant surgery or fat grafting, improve the projection and shape of the chin to create better facial balance. It can be performed using a medical-grade silicone implant or injecting fat to reshaoe the chin profile. Both procedures are performed through an incision inside the mouth, leaving no visible scar on the face.',
        benefits: ['A small increase in projection can strengthen the profile', 'Improves jawline definition and facial balance', 'Silicone implant provides a stable, lasting result', 'Fat grafting uses your own tissue for structural projection'],
        expectations: ['Genral / Local anaesthesia', '30 to 45 minutes', 'Day care', '2–3 days early recovery with clearer contour over 2 to 3 weeks'],
        recovery: 'Most patients return to desk-based work within 2 to 3 days. A soft diet for a couple of days, with frequent mouth rinses, helps early healing.',
      },
      {
        slug: 'jawline-contouring',
        title: 'Jaw Contouring Surgery',
        tagline: 'A jawline that frames you beautifully.',
        overview: 'Jawline contouring is a comprehensive treatment approach designed to sharpen, define, and sculpt the lower face. A crisp, strong jawline frames the face, creates visual separation between the face and neck, and conveys an athletic, youthful appearance.',
        benefits: ['Can address submental and jowl fat', 'Can treat structural recession with fat grafting or implant placement', 'Targets the exact tissue layer responsible for hiding the jawbone', 'Treatment can combine surgical or minimally invasive techniques'],
        expectations: ['Genral / Local anaesthesia', '1 to 2 hours', 'Day care', '3–5 days early recovery with refined contour becoming clearer over 2 to 3 weeks'],
        recovery: 'Most patients return to desk-based work within 3–5 days. A soft or liquid diet may be required during the early recovery period.',
      },
      {
        slug: 'axillary-fat-removal',
        title: 'Axillary Fat Removal',
        tagline: 'Smoother underarms. Better contour. More confidence.',
        overview: 'Axillary fat removal reduces unwanted fullness or bulging around the underarm area, particularly where the upper arm meets the side of the chest or breast. Not every underarm bulge is simply excess fat — in some people it may contain accessory breast tissue or glandular tissue, so a proper examination determines which treatment is appropriate.',
        benefits: ['Smoother underarm contour', 'Improved transition between upper arm, underarm and chest', 'Better fit in sleeveless clothing, fitted tops and bras', 'Reduced rubbing or pressure discomfort'],
        expectations: ['Local anaesthesia with sedation or general anaesthesia', '1–2 hours', 'Day care', 'Settle into clear contour over 2–3 months'],
        recovery: 'Most people return to desk work within 2–7 days. Heavy lifting and upper-body workouts are avoided for 2–4 weeks.',
      },
      {
        slug: 'post-massive-weight-loss-body-contouring',
        title: 'Post–Massive Weight Loss Body Contouring',
        tagline: 'After the weight is gone, the excess skin may remain.',
        overview: 'After significant weight loss, the skin does not always shrink back completely, leaving loose hanging skin around the abdomen, arms, breasts, chest, thighs, back and buttocks. Body contouring refers to a group of surgical procedures designed to remove excess skin, reshape underlying tissues and improve overall body proportion.',
        benefits: ['Removes loose, hanging skin', 'Improves comfort, hygiene and mobility', 'Reshapes underlying tissues for better proportion', 'Staged plan prioritises the areas that matter most'],
        expectations: ['General anaesthesia', '2–5 hours depending on the areas treated', 'May require an overnight stay', 'Final contour becomes increasingly clear over several months'],
        recovery: 'Recovery varies with the extent of surgery. Most patients resume light daily activities by 3–7 days and routine exercise between 6–12 weeks.',
      },
      {
        slug: 'genital-rejuvenation',
        title: 'Female Genital Rejuvenation',
        tagline: 'Comfort. Confidence. Care designed around you.',
        overview: 'Female genital rejuvenation refers to a group of procedures that address changes in the appearance, proportion, comfort or function of the external genital area. Concerns may develop naturally, after childbirth, with ageing, following significant weight changes, or because of individual anatomy. The right treatment depends entirely on your anatomy, symptoms and personal goals.',
        benefits: ['Safe, private and judgement-free consultation', 'Improved comfort during exercise and daily activity', 'Restored proportion and a natural appearance', 'Treatment planned around anatomy and function'],
        expectations: ['Local anaesthesia with sedation or general anaesthesia', '1–2 hours', 'Day care', 'Final contour becomes apparent over 2–3 months'],
        recovery: 'Most patients return to light routine within about 1 week. Exercise and sexual activity are generally avoided until 4–6 weeks.',
      },
      {
        slug: 'hair-restoration',
        title: 'Hair Restoration',
        tagline: 'Restore hair. Preserve naturalness.',
        overview: 'Hair restoration is a personalised approach designed to improve hair density, hairline definition and areas of thinning or baldness. Hair transplantation redistributes healthy follicles from areas resistant to hair loss to areas where hair has become thin or absent, creating a natural hairline with appropriate density and direction.',
        benefits: ['Permanent redistribution of healthy follicles', 'Natural hairline designed for age and facial proportion', 'Donor preservation protects future options', 'Judged in months, not weeks — gradual and lasting'],
        expectations: ['Local anaesthesia', '4–8 hours', 'Day care', 'Early crusting settles by 7 days, growth appears from 3–4 months'],
        recovery: 'Most patients return to routine social and professional activity within 2–7 days.',
      },
      {
        slug: 'hair-booster-therapy',
        title: 'Hair Booster Therapy',
        tagline: 'Support your hair. Strengthen what you still have.',
        overview: 'Hair booster therapy refers to a group of minimally invasive scalp treatments designed to support thinning, weak or miniaturising hair follicles. Depending on your pattern of hair loss and scalp condition, treatment may include PRP, GFC, exosome therapy or peptide therapy. These treatments work differently, but they share one principle: they support follicles that are still present.',
        benefits: ['Minimally invasive with no downtime', 'Supports follicles that are still alive but weakening', 'Treatment matched to the actual cause of shedding', 'Can complement a hair transplant plan'],
        expectations: ['Topical anaesthesia', '30–40 minutes per session', 'Not required — same day', 'Improvement in quality and density assessed over months'],
        recovery: 'Same day. Pinpoint redness and mild tenderness settle within 24–48 hours.',
      },
    ],
  },
  {
    slug: 'concern',
    label: 'Concerns',
    services: [
      {
        slug: 'acne-scars',
        title: 'Acne Scars',
        tagline: 'Smoothing texture with a staged, in-clinic plan.',
        overview: 'A combination of microneedling, chemical peels, subcision, and laser resurfacing — sequenced to flatten, soften, and even out scarred skin. Plans are matched to scar type, not a one-size-fits-all laser.',
        benefits: ['Smoother skin texture', 'Reduced depth of rolling and boxcar scars', 'More even tone', 'Customized sessions based on scar mapping'],
        expectations: ['A series of 3–6 sessions is typical', 'Improvement is cumulative over months', 'Redness settles within 1–2 days per session'],
        recovery: 'Mild redness for 1–2 days; sunscreen is mandatory between sessions.',
      },
      {
        slug: 'hair-fall',
        title: 'Hair Fall & Thinning',
        tagline: 'Trichoscopy-based diagnosis with a clear treatment roadmap.',
        overview: 'Hair loss is diagnosed with trichoscopy and shedding-pattern analysis before any treatment. Medical therapy, PRP, low-level laser, and transplant are matched to the cause — not guesswork.',
        benefits: ['Reduced shedding within weeks', 'Thicker, denser regrowth over months', 'Treatment matched to the actual cause', 'Long-term maintenance plan'],
        expectations: ['Monthly PRP sessions for 3–4 months initially', 'Progress reviewed at 6 months with photography', 'Medical therapy takes 3–6 months to show effect'],
        recovery: 'No downtime — return to work the same day.',
      },
      {
        slug: 'melasma-pigmentation',
        title: 'Melasma & Pigmentation',
        tagline: 'Fading patches with targeted, sun-safe treatment.',
        overview: 'Melasma responds to a combined approach: strict sun protection, depigmenting topicals, chemical peels, tranexamic acid, and laser toning — selected by pigment depth and skin type.',
        benefits: ['Faded, more even patches', 'Reduced recurrence with maintenance', 'Safe protocols for Indian skin types', 'Clearer, brighter complexion'],
        expectations: ['Typically 4–8 sessions', 'Improvement is gradual and cumulative', 'Maintenance sessions keep results stable'],
        recovery: 'Mild flaking for 2–3 days after peels; rigorous sun protection after any laser.',
      },
      {
        slug: 'wrinkles',
        title: 'Wrinkles & Fine Lines',
        tagline: 'Softening expression lines without a frozen look.',
        overview: 'Neuromodulators relax dynamic wrinkles on the forehead, crow\'s feet, and frown lines, while dermal fillers restore volume to static creases. Dosing is deliberately conservative.',
        benefits: ['Smoother forehead and eye area', 'Softer nasolabial and marionette lines', 'Effects that look natural, not frozen', 'Reversible and adjustable'],
        expectations: ['Effects begin at 3–7 days', 'Results last 3–6 months', 'Fillers last 6–18 months depending on product'],
        recovery: 'Minimal downtime; avoid lying flat and vigorous exercise for 4 hours.',
      },
      {
        slug: 'dark-circles',
        title: 'Dark Circles & Tired Eyes',
        tagline: 'Treating the cause — pigment, vessels, or hollows.',
        overview: 'Under-eye darkness can be pigmented, vascular, or hollow. Diagnosis with examination and imaging determines whether fillers, PRP, laser, or a combination will give the best result.',
        benefits: ['Brighter under-eye area', 'Reduced hollowness where present', 'Faded pigment and veins', 'Natural volume restoration'],
        expectations: ['1–3 sessions depending on the cause', 'Fillers give immediate improvement', 'PRP results build over months'],
        recovery: 'Mild swelling for 1–2 days; ice compresses speed resolution.',
      },
      {
        slug: 'double-chin',
        title: 'Double Chin',
        tagline: 'Non-surgical contouring of submental fullness.',
        overview: 'Targeted fat-reduction and skin-tightening treatments refine the jawline without surgery. Sessions are quick, comfortable, and require no downtime.',
        benefits: ['Sharper jawline contour', 'Reduced fullness under the chin', 'No surgical scar or downtime', 'Gradual, natural-looking change'],
        expectations: ['2–4 sessions spaced weeks apart', 'Results build over 2–3 months', 'Maintenance at 12 months for best longevity'],
        recovery: 'Mild tenderness and warmth for a day or two.',
      },
      {
        slug: 'skin-laxity',
        title: 'Skin Laxity & Sagging',
        tagline: 'Energy-based tightening for firmer skin without surgery.',
        overview: 'Radiofrequency, focused ultrasound, and combined-energy devices stimulate collagen to firm mild-to-moderate sagging in the face, neck, and body — a surgical-free alternative.',
        benefits: ['Firmer, tighter-feeling skin', 'Improved jawline and cheek definition', 'No incisions or anesthesia', 'Cumulative collagen-building effect'],
        expectations: ['1–3 sessions depending on device and area', 'Results build over 2–6 months', 'Yearly maintenance sustains the effect'],
        recovery: 'No downtime; occasional mild redness for a few hours.',
      },
      {
        slug: 'stretch-marks',
        title: 'Stretch Marks',
        tagline: 'Reducing redness, texture, and visibility.',
        overview: 'Microneedling, fractional lasers, and targeted topical protocols remodel the skin to flatten and fade stretch marks. Early marks respond best, but mature marks also improve.',
        benefits: ['Faded redness in recent marks', 'Flatter, smoother texture', 'Less noticeable appearance', 'Safe for multiple body areas'],
        expectations: ['A series of sessions is required', 'Improvement is gradual over months', 'Results vary with age and site of the marks'],
        recovery: 'Mild redness for 1–2 days per session.',
      },
    ],
  },
]

const glanceDefaults = {
  rhinoplasty: [
    { label: 'Anaesthesia', value: 'General' },
    { label: 'Duration', value: '1.5–3 hours' },
    { label: 'Hospital stay', value: 'Day care' },
    { label: 'Recovery', value: '7–10 days' },
  ],
  facelift: [
    { label: 'Anaesthesia', value: 'Local + sedation / General' },
    { label: 'Duration', value: '3–4 hours' },
    { label: 'Hospital stay', value: '1 night' },
    { label: 'Recovery', value: '2 weeks' },
  ],
  liposuction: [
    { label: 'Anaesthesia', value: 'Local + sedation / General' },
    { label: 'Duration', value: '1–3 hours' },
    { label: 'Hospital stay', value: 'Day care' },
    { label: 'Recovery', value: '3–5 days' },
  ],
  abdominoplasty: [
    { label: 'Anaesthesia', value: 'General' },
    { label: 'Duration', value: '2–4 hours' },
    { label: 'Hospital stay', value: '1–2 nights' },
    { label: 'Recovery', value: '2–4 weeks' },
  ],
  'breast-augmentation': [
    { label: 'Anaesthesia', value: 'General' },
    { label: 'Duration', value: '1 to 1.5 hours' },
    { label: 'Hospital stay', value: 'Day care' },
    { label: 'Recovery', value: '3–4 days' },
  ],
  gynecomastia: [
    { label: 'Anaesthesia', value: 'General' },
    { label: 'Duration', value: '1 to 2 hours' },
    { label: 'Hospital stay', value: 'Day care' },
    { label: 'Recovery', value: '2–3 days' },
  ],
  'breast-reduction': [
    { label: 'Anaesthesia', value: 'General' },
    { label: 'Duration', value: '2 to 3 hours' },
    { label: 'Hospital stay', value: 'Overnight stay' },
    { label: 'Recovery', value: '7–10 days' },
  ],
  mastopexy: [
    { label: 'Anaesthesia', value: 'General' },
    { label: 'Duration', value: '2 to 3 hours' },
    { label: 'Hospital stay', value: 'Overnight stay' },
    { label: 'Recovery', value: '7–10 days' },
  ],
  otoplasty: [
    { label: 'Anaesthesia', value: 'Local + sedation' },
    { label: 'Duration', value: '1–2 hours' },
    { label: 'Hospital stay', value: 'Day care' },
    { label: 'Recovery', value: '1 week' },
  ],
  'hair-transplant': [
    { label: 'Anaesthesia', value: 'Local' },
    { label: 'Duration', value: '6–8 hours' },
    { label: 'Hospital stay', value: 'Day care' },
    { label: 'Recovery', value: '1 day' },
  ],
  'axillary-fat-removal': [
    { label: 'Anaesthesia', value: 'Local + sedation / General' },
    { label: 'Duration', value: '1–2 hours' },
    { label: 'Hospital stay', value: 'Day care' },
    { label: 'Recovery', value: '2–7 days' },
  ],
  'post-massive-weight-loss-body-contouring': [
    { label: 'Anaesthesia', value: 'General' },
    { label: 'Duration', value: '2–5 hours' },
    { label: 'Hospital stay', value: '1–2 nights' },
    { label: 'Recovery', value: '2–4 weeks' },
  ],
  'genital-rejuvenation': [
    { label: 'Anaesthesia', value: 'Local + sedation / General' },
    { label: 'Duration', value: '1–2 hours' },
    { label: 'Hospital stay', value: 'Day care' },
    { label: 'Recovery', value: '1–2 weeks' },
  ],
  'hair-restoration': [
    { label: 'Anaesthesia', value: 'Local anaesthesia' },
    { label: 'Duration', value: '4–8 hours' },
    { label: 'Hospital stay', value: 'Day care' },
    { label: 'Recovery', value: '3–5 days' },
  ],
  'hair-booster-therapy': [
    { label: 'Anaesthesia', value: 'Topical anaesthesia' },
    { label: 'Treatment time', value: '30–40 minutes' },
    { label: 'Hospital stay', value: 'Not required' },
    { label: 'Recovery', value: 'Same day' },
  ],
}

const procedureDetails = {
  gynecomastia: {
    definition:
      'Gynecomastia surgery is a highly effective procedure designed to reduce enlarged breast tissue in men, restoring a flatter, firmer, and more masculine chest contour. Enlarged male breasts can be caused by genetics, hormonal imbalances, weight fluctuations, or certain medications, and the condition often persists despite intensive diet and exercise. By combining advanced liposuction with precise surgical excision, this procedure permanently removes excess glandular tissue and fat, providing a major boost to self-confidence and body image.',
    photo: '/Gynaecomastia.png',
    glance: [
      { label: 'Anaesthesia', value: 'General' },
      { label: 'Duration', value: '1 to 2 hours' },
      { label: 'Hospital stay', value: 'Day care' },
      { label: 'Recovery', value: '2–3 days' },
    ],
    options: [
      {
        title: 'True Gynecomastia (Glandular Tissue)',
        problem:
          'This involves dense, firm, rubbery breast gland tissue directly beneath the nipple-areola complex. It is driven by hormonal shifts and cannot be burned off through diet or weight loss.',
        technique:
          'It must be surgically excised. Treatment planning focuses on whether gland alone or a combination of gland and fat is present.',
        result: 'Firm glandular fullness is directly treated rather than left behind after weight loss.',
      },
      {
        title: 'Pseudogynecomastia (Adipose Tissue)',
        problem:
          'This is an accumulation of soft fatty tissue spread across the entire chest wall, often associated with weight gain.',
        technique:
          'It can be easily treated using body-sculpting liposuction.',
        result: 'Soft fatty fullness is reduced to improve chest contour.',
      },
      {
        title: 'Mixed Gynecomastia',
        problem:
          'The most common scenario, where a patient has a dense glandular core surrounded by a layer of soft chest fat.',
        technique:
          'A combination of liposuction and gland removal is chosen. Grade I and IIA may be treated without an incision over the nipple, while Grade IIB and III may require gland removal plus skin tightening or skin reduction.',
        result: 'A combination approach yields the most natural, athletic results.',
      },
    ],
    steps: [
      {
        title: 'Anesthesia',
        text: 'You receive general anesthesia, ensuring you remain completely relaxed and pain-free throughout the procedure.',
      },
      {
        title: 'High-Definition Liposuction',
        text: 'A tiny, hidden 2-3 mm puncture is made near the fold of the armpit. A specialized, ultra-thin cannula is inserted to break up and vacuum out excess fatty tissue from the periphery of the chest, tapering the edges seamlessly into the abdomen and shoulders.',
      },
      {
        title: 'Direct Glandular Excision',
        text: 'In case of Grade I and IIA, no additional incision is given and gland is removed from the same armpit incision site. In Grade IIB and III, a small, semi-circular incision is made in nipple-areola to remove the firm gland tissue and skin tightening is done to redrape the skin better.',
      },
      {
        title: 'Closure',
        text: 'The incisions are closed using fine, dissolvable internal sutures. A supportive, medical-grade compression vest is placed over your chest.',
      },
    ],
    timeline: [
      {
        phase: 'First few days',
        text: 'Most patients experience soreness, tightness, and swelling rather than severe pain, which gradually improves over the first few days.',
      },
      {
        phase: 'Return to work',
        text: 'Many patients can return to desk-based work within a few days to about one week, depending on the extent of surgery and individual recovery.',
      },
      {
        phase: 'Exercise and final result',
        text: 'Walking is encouraged early. Strenuous exercise, heavy lifting, and chest workouts are usually restricted for 6-7 weeks and resumed gradually after your surgeon reviews your recovery. The chest usually appears flatter immediately, but swelling can temporarily obscure the final contour. The result continues to refine over the following 6 months.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to surgery, not because they are common. In a properly selected patient, operated on by a qualified plastic surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Bleeding',
      'Bruising',
      'Infection',
      'temporary chest tightness',
      'Temporary altered sensation/ numbness in the nipples',
      'Soreness sensation in underlying muscles (temporary)',
    ],
    faqs: [
      {
        q: 'Can exercise or weight loss correct gynecomastia?',
        a: 'Weight loss can reduce excess fatty tissue in the chest, but it cannot reliably remove firm glandular tissue. Therefore surgery is required to remove the gland.',
      },
      {
        q: 'Will there be scars?',
        a: 'A small scar looking like an acne will be seen in the hidden area near armpit. In case of excess loose skin, scars will be planned after thorough discussion with the patient during the consultation.',
      },
      {
        q: 'Is gynecomastia surgery painful?',
        a: 'Most patients experience soreness, tightness, and swelling rather than severe pain, which gradually improves over the first few days.',
      },
      {
        q: 'When can I return to work?',
        a: 'Many patients can return to desk-based work within a few days to about one week, depending on the extent of surgery and individual recovery.',
      },
      {
        q: 'When can I start exercising again?',
        a: 'Walking is encouraged early. Strenuous exercise, heavy lifting, and chest workouts are usually restricted for 6-7 weeks and resumed gradually after your surgeon reviews your recovery.',
      },
      {
        q: 'Will I need to wear a compression garment?',
        a: 'Usually, yes. A compression garment helps control swelling, supports the healing tissues, and assists the chest in settling into its new contour.',
      },
      {
        q: 'When will I see the final result?',
        a: 'The chest usually appears flatter immediately, but swelling can temporarily obscure the final contour. The result continues to refine over the following 6 months.',
      },
      {
        q: 'Can gynecomastia come back after surgery?',
        a: 'Recurrence is uncommon when the underlying glandular tissue has been adequately treated. However, significant weight gain, hormonal changes, certain medications, anabolic steroids, or other medical conditions can cause new enlargement.',
      },
      {
        q: 'Does gynecomastia surgery affect nipple sensation?',
        a: 'Temporary numbness or altered nipple sensation can occur and often improves gradually. Rarely, some sensory change may persist.',
      },
    ],
  },
  blepharoplasty: {
    definition:
      'Blepharoplasty, or eyelid surgery, refines the upper eyelids, lower eyelids, or both by addressing excess skin and fat that can make the eyes look tired, heavy, or older than you feel.',
    photos: ['/Blepharoplasty1.png', '/Blepharoplasty2.png'],
    glance: [
      { label: 'Anaesthesia', value: 'General' },
      { label: 'Duration', value: '30 minutes – 1 hour' },
      { label: 'Hospital stay', value: 'Day care' },
      { label: 'Recovery', value: '5–7 days' },
    ],
    options: [
      {
        title: 'Upper Blepharoplasty (For Heavy, Hooded Eyes)',
        problem:
          'Aging causes the upper eyelid skin to stretch and lose elasticity. This creates a heavy fold that hangs down over the natural crease, sometimes even blocking your peripheral vision.',
        technique: 'A precise incision is hidden directly inside the natural horizontal crease of the upper lid.',
        result: 'A clean, open eye appearance that looks naturally alert.',
      },
      {
        title: 'Lower Blepharoplasty (For Under-Eye Bags & Shadows)',
        problem:
          'Natural fat pads beneath the eye shift forward over time, creating puffiness, deep tear-trough hollows, and dark shadows.',
        techniques: [
          {
            name: 'Internal Approach (Transconjunctival)',
            text: 'The incision is made completely inside the lower eyelid to remove or reposition the under-eye bags, leaving zero external scar. This technique is suitable for patients with under-eye bags but good skin elasticity.',
          },
          {
            name: 'External Approach (Subciliary)',
            text: 'A fine incision is made just beneath the lower lash line. This technique is done when under-eye bags are accompanied by significant loose hanging skin.',
          },
        ],
        result:
          'A smooth, flat transition from the lower eyelid directly into the cheek, eliminating a chronically tired look.',
      },
      {
        title: 'Asian Blepharoplasty',
        problem: 'Absence of an upper eyelid crease creates an Asian eyelid.',
        techniques: [
          {
            name: 'Incision Technique',
            text: 'This technique uses a fine incision along the planned crease line. If there is excess skin or puffiness, it allows precise correction. The crease is then created using carefully placed sutures so the fold sits in a stable, natural position.',
          },
          {
            name: 'Stitch Technique',
            text: 'Often called the double eyelid stitch technique in India, this uses tiny punctures and sutures rather than a long incision. It is usually best when there is minimal extra skin, and the eyelids are not very heavy. It can be a good option for patients who want a less invasive approach, when suitable.',
          },
        ],
        result: 'A natural-looking eyelid fold is created with a refreshed and rejuvenated look.',
      },
    ],
    steps: [
      {
        title: 'Consultation and planning',
        text: 'A detailed consultation covers your eye concerns, medical history, and examination. Photographs are taken, the eyelid anatomy is assessed, and the approach — upper, lower, or both — is agreed together.',
      },
      {
        title: 'Anaesthesia and marking',
        text: 'The procedure is performed under local anaesthesia with sedation, or general anaesthesia. Fine marks are drawn along the planned crease or lash line to guide exact placement.',
      },
      {
        title: 'The incisions',
        text: 'For upper lids, the incision sits inside the natural crease. For lower lids, it is placed inside the lid (transconjunctival) or just beneath the lash line, depending on the technique chosen.',
      },
      {
        title: 'Reshaping the eyelid',
        text: 'Excess skin and protruding fat are gently removed or repositioned, and the wound is closed with fine sutures that sit within the natural contours of the eye.',
      },
      {
        title: 'Suture removal and review',
        text: 'Sutures are removed at 5–7 days. Swelling settles over the following weeks, and the refined eyelid shape becomes apparent as the area heals.',
      },
    ],
    timeline: [
      {
        phase: 'First 48 hours',
        text: 'True pain is very low — you will mostly feel mild tightness, soreness, or watery eyes. Mild to moderate swelling, bruising, and tightness around the eyes are expected. Sleep with the head elevated and use cool compresses to reduce swelling, and wear sunglasses outdoors during this period.',
      },
      {
        phase: 'Days 3 to 7',
        text: 'Swelling around the eyes decreases significantly. Reading, screen time, and normal daily activities are resumed. Glasses and light eye makeup often help conceal residual bruising, allowing a confident return to desk jobs and social outings.',
      },
      {
        phase: 'Beyond 2 weeks',
        text: 'Scars begin to soften and fade. The final shape of the eyelids becomes increasingly apparent. Upper-eyelid scars generally become extremely difficult to identify, and transconjunctival lower-lid surgery leaves no visible external scar at all.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to surgery, not because they are common. In a properly selected patient, operated on by a qualified plastic surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Bleeding',
      'Bruising',
      'Infection',
      'Blurry vision',
      'Damage from excessive sun exposure',
      'Itchiness around the eye area',
      'Muscle damage',
      'Visible scars',
    ],
    faqs: [
      {
        q: 'Will the scars be visible?',
        a: 'No. Upper-lid incisions are hidden in the natural eyelid crease, and the transconjunctival lower-lid approach leaves no external scar at all. Any subciliary scar fades into the lash line over several months.',
      },
      {
        q: 'When can I return to work?',
        a: 'Most patients return to desk work within 5–7 days. Sunglasses and light makeup help conceal bruising during the first week.',
      },
      {
        q: 'Is the procedure painful?',
        a: 'True pain is very low. You will mostly feel tightness, soreness, and watery eyes during the first 48 hours, which settle quickly with head elevation and cool compresses.',
      },
      {
        q: 'How long do the results last?',
        a: 'Blepharoplasty results are long-lasting — usually many years. The aging process continues, so skin laxity may gradually return, but the removal of excess skin and fat is permanent.',
      },
      {
        q: 'Can blepharoplasty improve my vision?',
        a: 'Yes. When heavy upper-lid skin blocks the peripheral field of vision, upper blepharoplasty can measurably improve it, in addition to the cosmetic benefit.',
      },
    ],
  },
  'brow-lift': {
    definition:
      'A brow lift is a specialized surgical procedure designed to restore a youthful, refreshed position to the eyebrows and smooth the forehead. Over time, gravity, tissue relaxation, and repetitive facial expressions cause the brow to shift downward. This drooping can make you look tired, angry, or worried—even when you feel completely energized. By gently elevating a descended brow, this procedure brightens the upper face, opens up heavy or hooded eyes, and softens vertical frown lines and horizontal forehead creases.',
    photos: ['/Browlift1.png', '/Browlift2.png', '/Browlift3.png'],
    glance: [
      { label: 'Anaesthesia', value: 'General or local' },
      { label: 'Duration', value: '1 to 2.5 hours' },
      { label: 'Hospital stay', value: 'Day care (same day discharge)' },
      { label: 'Recovery', value: '5–7 days' },
    ],
    options: [
      {
        title: 'Endoscopic Brow Lift (The Modern, Minimally Invasive Standard)',
        problem:
          'Best for patients with mild-to-moderate brow sagging and a normal hairline.',
        technique:
          'The surgeon makes 3 to 5 tiny, short incisions (less than an inch long) completely hidden behind the hairline. A specialized camera (an endoscope) and delicate instruments are inserted through these small openings. The surgeon views the underlying tissues on a monitor, carefully releases the attachments holding the brow down, and lifts and secures the entire forehead structure into a higher position.',
        result: 'Minimal scarring, no skin removal, and a very rapid recovery.',
      },
      {
        title: 'Temporal / Lateral Brow Lift (The Eye-Opening Lift)',
        problem:
          'Best for patients whose central brow is in a good position, but the outer tail of the eyebrow is drooping, causing crowding at the outer corners of the eyes. It is also an excellent option when performed in conjunction with upper eyelid surgery (blepharoplasty).',
        technique:
          'Incisions are limited strictly to the hairline above the temples (the sides of the forehead). This technique focuses exclusively on lifting the outer (lateral) portion of the eyebrow.',
        result:
          'Highly effective at creating a subtle, attractive flare to the outer brow with minimal downtime.',
      },
      {
        title: 'Direct Brow Lift',
        problem:
          'Often reserved for patients with thick brow hair, or patients experiencing facial asymmetry due to nerve conditions (like Bell\'s Palsy).',
        technique: 'Incisions are made immediately above the eyebrow hairs.',
        result: 'Powerful, precise control over brow positioning.',
      },
    ],
    steps: [
      {
        title: 'Anaesthesia',
        text: 'The procedure is performed under deep sedation or general anesthesia, ensuring you are completely comfortable and feel no pain.',
      },
      {
        title: 'Duration',
        text: '1 to 2.5 hours depending upon the technique.',
      },
      {
        title: 'Incision',
        text: 'Based on the chosen technique discussed during your consultation, the precise incisions are made in hidden or discrete areas.',
      },
      {
        title: 'Technique',
        text: 'The deep structural tissue and muscle layers responsible for deep furrowing are gently released and elevated. The brows are secured into their new, youthful home using dissolvable internal fixation devices or sutures.',
      },
      {
        title: 'Hospital stay',
        text: 'Day care procedure with same-day discharge.',
      },
    ],
    timeline: [
      {
        phase: 'First 48 hours',
        text: 'The "drifting" bruise. Swelling and bruising are normal. Because of gravity, any bruising from a brow lift naturally drifts downward, often settling around the upper eyelids and cheeks over the first few days. Don\'t be alarmed if you look like you have a mild "black eye"—this is a routine part of the healing process. Sleeping with the head elevated and using cool compresses helps reduce swelling.',
      },
      {
        phase: 'Week 1',
        text: 'Swelling around the eyes and brows decreases significantly allowing the majority of patients to comfortably return to public life, social activities, and desk work. Sutures are typically removed on day 5 to 7.',
      },
      {
        phase: 'Week 2 and Beyond',
        text: 'The final shape of the eyebrows becomes increasingly apparent. Temporary numbness or a slight itching sensation in the scalp may persist for 4–6 weeks as the sensory nerves completely awaken and heal.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to surgery, not because they are common. In a properly selected patient, operated on by a qualified plastic surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Bleeding',
      'Bruising',
      'Infection',
      'Temporary numbness/itching of the scalp',
      'Tightness across the forehead',
      'Damage from excessive sun exposure',
      'Brow asymmetry',
      'Unfavourable scarring',
      'Hair thinning or hair loss around the incisions',
    ],
    faqs: [
      {
        q: 'How do I know whether I need a brow lift or eyelid surgery?',
        a: 'A brow lift addresses drooping of the eyebrows and forehead tissues, whereas upper blepharoplasty removes excess skin and, when required, fat from the upper eyelids. In some patients, what appears to be excess upper-eyelid skin is partly caused by a lowered brow. A detailed facial assessment is therefore essential before deciding whether you need a brow lift, blepharoplasty, or a combination of both procedures.',
      },
      {
        q: 'Will a brow lift make me look surprised?',
        a: 'A well-planned brow lift should not create an excessively elevated or surprised appearance. The aim is to restore the brow to a balanced, youthful position while maintaining your natural expressions and facial identity. The amount and direction of elevation are customized according to your eyebrow shape, forehead height, facial proportions, and aesthetic preferences.',
      },
      {
        q: 'Where will the scars be placed?',
        a: 'Scar placement depends on the technique used. Most brow-lift incisions are positioned within or close to the hairline so that they remain discreet.',
      },
      {
        q: 'When can I wash my hair after surgery?',
        a: 'Hair washing is usually permitted after the initial dressings have been removed, which is usually after 2-3 days.',
      },
      {
        q: 'When can I return to work?',
        a: 'Many patients with desk-based or non-strenuous jobs return to work within approximately 4-5 days. Those with physically demanding work, significant public interaction, or greater swelling may require additional 1 week recovery time.',
      },
      {
        q: 'Are the results permanent?',
        a: 'A brow lift provides long-lasting improvement, but it cannot stop the natural ageing process. The brow and forehead will continue to age gradually due to gravity, changes in skin elasticity, sun exposure, genetics, and lifestyle factors. Maintaining a stable weight, avoiding smoking, using sun protection, and following an appropriate skincare routine can help preserve the result.',
      },
      {
        q: 'Is a non-surgical brow lift an alternative?',
        a: 'Small changes in brow shape or position may sometimes be achieved using botulinum toxin. However, the improvement is subtle and temporary and cannot replace surgery when there is significant brow descent or tissue laxity. Thread lifts and energy-based treatments may be appropriate in selected patients, but their effects, longevity, and indications differ from those of a surgical brow lift.',
      },
    ],
  },
  'buccal-fat-removal': {
    definition:
      'Buccal fat removal is a specialized facial contouring procedure that removes part of the deep fat pad in the lower cheek. The result is a slimmer, more contoured mid-face, with more defined cheekbones and a sharper jawline. It takes about 30 to 45 minutes, is performed through a small incision inside the mouth, and leaves no visible scar.',
    photos: ['/Buccal Fat Removal1.png'],
    glance: [
      { label: 'Anaesthesia', value: 'General' },
      { label: 'Duration', value: '30–45 minutes' },
      { label: 'Hospital stay', value: 'Day care' },
      { label: 'Recovery', value: '5–7 days' },
    ],
    options: [
      {
        title: 'Understanding the Procedure',
        problem:
          'This surgery targets a specific structural fat pocket to enhance natural facial geometry.',
        technique:
          'The Target Area: The buccal fat pad is a distinct pocket of fat located deep within the lower cheek, beneath the cheekbones. The Problem: Large buccal fat pads are typically genetic and do not go away with diet or exercise. They can cause a round, soft, or permanently "baby-faced" appearance, even in individuals who are at a healthy weight. ("Chipmunk cheeks")',
        result:
          'The Goal: The procedure does not remove all cheek fat; it simply reduces the volume of this specific pocket to hollow out the lower face slightly, making the cheekbones and jawline appear more prominent.',
      },
    ],
    steps: [
      {
        title: 'Consultation and planning',
        text: 'A detailed consultation assesses your cheek fullness, facial proportions, and expectations. Photographs are taken, and the plan — how much fat to remove and from where — is agreed together.',
      },
      {
        title: 'Anaesthesia and preparation',
        text: 'The procedure is performed under general anaesthesia, or local anaesthesia with sedation. The inside of the mouth is cleaned with an antiseptic solution to prepare the surgical area.',
      },
      {
        title: 'The incision',
        text: 'A small incision is made inside the mouth along the cheek, well hidden from view. No cut is made on the outside of the face.',
      },
      {
        title: 'Removing the fat',
        text: 'The surgeon applies gentle external pressure to the cheek, causing the buccal fat pad to naturally tease out through the small internal opening. The precise amount of fat is carefully sculpted and removed.',
      },
      {
        title: 'Closure and early recovery',
        text: 'The incision is closed with fine dissolvable sutures. You leave the same day, and the internal wound heals on its own over the following days — with no visible scar.',
      },
    ],
    timeline: [
      {
        phase: 'First 48 hours',
        text: 'Mild swelling and tightness inside the cheeks are expected. Eat soft foods, avoid hot or spicy meals, and rinse gently with an antiseptic mouthwash after eating. There is usually no visible external swelling.',
      },
      {
        phase: 'Days 3 to 7',
        text: 'Swelling subsides and a normal diet and routine resume. The incision inside the mouth heals on its own with dissolvable sutures — no stitches need to be removed.',
      },
      {
        phase: 'Beyond 2 weeks',
        text: 'As the last of the swelling settles over the following weeks, the refined cheek and jawline contour becomes fully visible. The results are permanent.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to surgery, not because they are common. In a properly selected patient, operated on by a qualified plastic surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Bleeding',
      'Bruising',
      'Infection',
      'Asymmetry',
      'Temporary swelling',
      'Damage to the parotid duct',
    ],
    faqs: [
      {
        q: 'Will Buccal Fat Removal Leave a Visible Scar?',
        a: 'No. It is performed through a small incision inside the mouth, so there is no external incision and no facial scar. The intraoral incision heals with absorbable sutures that do not need removing.',
      },
      {
        q: 'Can Buccal Fat Removal Make Me Look Older?',
        a: 'Yes, if too much is removed or it is done on the wrong patient. The pad shrinks naturally with age, so aggressive removal in your 20s can leave you gaunt by your 40s — which is why measured technique and careful selection matter, and why this practice declines patients for whom it would likely age the face.',
      },
      {
        q: 'Will Buccal Fat Grow Back?',
        a: 'No. Once removed, the pad does not grow back; the result is permanent for the fat taken. The remaining fat continues to age naturally, which is another reason a measured removal is the safer long-term choice.',
      },
      {
        q: 'What Is the Best Age for Buccal Fat Removal?',
        a: 'Most appropriate candidates are between their mid-20s and late-30s, when the face has finished maturing but has not begun later-life volume loss. Early-20s removal carries a higher risk of hollow cheeks later; after 40, careful assessment is needed.',
      },
      {
        q: 'Is Buccal Fat Removal Painful?',
        a: 'Only mild discomfort, well managed with medication. Most patients describe tightness and pressure for the first few days rather than pain, usually under local anaesthesia with light sedation.',
      },
      {
        q: 'How Long Is Recovery?',
        a: 'Patients can resume desk work the day after surgery, with most visible swelling settling within two weeks and the final contour emerges over 2 to 3 months.',
      },
      {
        q: 'Will Buccal Fat Removal Change My Smile or Expression?',
        a: 'No. It does not affect the muscles or nerves that control expression, which sit in a separate plane to the fat pad. Some temporary stiffness or numbness is normal early on and resolves.',
      },
      {
        q: 'Can I Combine Buccal Fat Removal With Other Procedures?',
        a: 'Yes — frequently with chin augmentation, facial fat grafting, or rhinoplasty for a more balanced lower face or profile in a single recovery. This is discussed at consultation based on your goals.',
      },
    ],
  },
  'facial-fat-grafting': {
    definition:
      'As we age, the face doesn\'t just develop wrinkles — it slowly loses volume. Cheeks flatten, temples hollow, under-eyes sink, and the skin begins to look tired even when you feel well-rested. Facial fat grafting is a natural way to restore this lost volume using your own fat from areas like the abdomen, flanks, or thighs, giving the face a softer, healthier, more youthful appearance. The goal is not to change how you look, but to bring back balance, freshness, and natural fullness.',
    photos: ['/Facial fat grafting1.png', '/Facial fat grafting2.png'],
    glance: [
      { label: 'Anaesthesia', value: 'General / Local' },
      { label: 'Duration', value: '1–2 hours' },
      { label: 'Hospital stay', value: 'Day care' },
      { label: 'Recovery', value: '5–7 days' },
    ],
    options: [
      {
        title: 'Facial Fat Grafting',
        problem:
          'Aging is not just skin deep — it is fundamentally a loss of structural support beneath the surface. Fat pads in the temples, under-eyes (tear troughs), cheeks, and jawline shrink and shift downward, creating a hollow, shadowed appearance.',
        technique:
          'Your own body fat is harvested through a small incision, carefully processed, and injected in microscopic droplets across multiple anatomical planes using blunt-tipped micro-cannulas.',
        result:
          'Natural-looking and potentially long-lasting volume. Because your own tissue is used, an allergic reaction to the transferred fat is unlikely.',
      },
      {
        title: 'Dermal Fillers',
        problem:
          'Fillers are better suited when you want a quick, targeted enhancement with minimal downtime — or when you prefer to avoid surgery and recovery.',
        technique:
          'An injectable gel, usually hyaluronic acid, is injected directly into the desired areas to restore volume immediately.',
        result:
          'Immediate but temporary results, requiring maintenance treatments roughly every year.',
      },
      {
        title: 'Common Treatment Zones',
        problem:
          'Volume loss appears in different areas for different people — cheeks and midface, under-eye tear troughs, temples, and the folds around the nose and mouth.',
        technique:
          'Cheeks & midface — restores a soft, youthful apple-of-the-cheek contour and lifts sagging lower-face tissue. Under-eyes (tear troughs) — fills the deep, hollow channels beneath the eyes, removing tired, dark shadows. Temples — corrects the skeletonized, hollow look at the sides of the forehead. Nasolabial folds & marionette lines — softens deep structural creases running around the nose and mouth.',
        result:
          'Erased shadows and restored soft, youthful curves in each treatment zone.',
      },
    ],
    comparisonTable: {
      title: 'Facial Fat Grafting vs Fillers',
      subtitle: 'Many patients compare fat grafting vs fillers. The difference lies in longevity and tissue quality.',
      headers: ['Feature', 'Facial Fat Grafting', 'Dermal Fillers'],
      rows: [
        { feature: 'What is used', fatGrafting: 'Your own body fat', fillers: 'Injectable gel, usually hyaluronic acid' },
        { feature: 'How it is performed', fatGrafting: 'Fat is harvested through a small incision, carefully processed, and injected.', fillers: 'The filler is injected directly into the desired areas' },
        { feature: 'Results', fatGrafting: 'Natural-looking and potentially long-lasting', fillers: 'Immediate but temporary' },
        { feature: 'Downtime', fatGrafting: 'Minimal swelling will be there for 2-3 days', fillers: 'Minimal downtime' },
        { feature: 'Sessions', fatGrafting: 'Sometimes requires a touch-up', fillers: 'Requires maintenance treatments every yearly' },
        { feature: 'Longevity', fatGrafting: 'Provide long lasting volume', fillers: 'Temporary' },
        { feature: 'Allergy risk', fatGrafting: 'Because your own tissue is used, an allergic reaction to the transferred fat is unlikely', fillers: 'Reactions are uncommon but depend on the product used' },
      ],
    },
    steps: [
      {
        title: 'Anaesthesia',
        text: 'Under general or local with IV sedation.',
      },
      {
        title: 'Fat harvest',
        text: 'A small amount of adipose tissue is gently drawn from a donor site (like the abdomen or hips) using specialized, low-pressure cannulas to keep the delicate fat cells alive.',
      },
      {
        title: 'Purification and isolation',
        text: 'The collected fat tissue is processed — typically via centrifugation or specialized filtration — to separate the pure, viable fat cells and regenerative stem cells (ASCs) from redundant fluids, free oils, and broken cells.',
      },
      {
        title: 'Multi-layer microinjection',
        text: 'The purified fat is loaded into fine syringes. Using blunt-tipped micro-cannulas, the surgeon meticulously injects microscopic droplets into the face in multiple anatomical planes. This creates a lattice of cells, ensuring each droplet sits close to a blood vessel for maximum survival (neovascularization).',
      },
      {
        title: 'Stay',
        text: 'Day care (same day discharge).',
      },
    ],
    timeline: [
      {
        phase: 'First 48 hours',
        text: 'Expect swelling in the face and mild soreness at the donor site (abdomen, flanks, or thighs). Sleep with the head elevated, avoid pressure on the face, and wear a compression garment over the donor area as advised.',
      },
      {
        phase: 'Days 3 to 7',
        text: 'Facial swelling settles considerably and bruising fades. Most patients return to work and light activity within a week. Some of the transferred fat is naturally reabsorbed during this period.',
      },
      {
        phase: 'Beyond 2 weeks',
        text: 'The surviving fat settles over 2–3 months as the final, long-lasting result becomes apparent. A touch-up session can be considered at around 3 months if more volume is desired.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to surgery, not because they are common. In a properly selected patient, operated on by a qualified plastic surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Bleeding',
      'Bruising',
      'Infection',
      'Temporary swelling',
      'Asymmetry',
      'Soreness and mild bruising at the donor liposuction site',
      'Temporary tightness when smiling',
    ],
    faqs: [
      {
        q: 'How long do facial fat grafting results last?',
        a: 'Facial fat grafting uses living fat cells from your own body. Once these fat cells successfully integrate with the surrounding tissues, they become a permanent part of the face. It is normal for a small percentage of the transferred fat to be absorbed by the body in the first few months. After this settling phase, the remaining fat provides long-lasting volume restoration. Many patients enjoy stable results for several years without the need for frequent touch-ups.',
      },
      {
        q: 'Is facial fat grafting safer than dermal fillers?',
        a: 'Facial fat grafting is considered very safe because it uses your own fat, eliminating the risk of allergic reactions or rejection. Unlike synthetic fillers, autologous fat transfer carries no risk of foreign-body response. When performed by an experienced surgeon using sterile techniques, facial fat grafting offers a high safety profile with natural-looking outcomes.',
      },
      {
        q: 'Can facial fat grafting be repeated if needed?',
        a: 'Yes. Facial fat grafting can be safely repeated if additional volume is required or if you want further enhancement in the future. Some patients choose a second session to fine-tune results or treat additional facial areas. The timing of repeat treatment is usually decided after the initial results have fully settled, typically a few months after the first procedure.',
      },
      {
        q: 'Will my face look overfilled or unnatural after fat grafting?',
        a: 'No. When performed correctly, facial fat grafting enhances natural contours rather than exaggerating them. Dr Rajat Gupta follows a conservative, layered injection approach that restores volume gradually and evenly. The goal is subtle rejuvenation, so your face looks refreshed and balanced, not puffy or artificial.',
      },
      {
        q: 'Can facial fat grafting improve skin quality as well as volume?',
        a: 'Yes. In addition to restoring volume, facial fat grafting can improve skin texture and tone, especially when nano fat techniques are used. Nano fat contains regenerative components that help improve fine lines, skin quality, and under-eye texture. This makes fat grafting a unique option for patients looking for both volume restoration and overall facial rejuvenation.',
      },
      {
        q: 'When will I see the final results after facial fat grafting?',
        a: 'You will notice an immediate improvement in facial fullness after the procedure, but this includes some temporary swelling. Over the next few weeks, swelling reduces, and the transferred fat settles. Final, stable results are typically visible within 2 to 3 months, once the surviving fat cells have fully integrated into the facial tissues.',
      },
    ],
  },
  dimpleplasty: {
    definition:
      'A smile with dimples has universal appeal. It signals warmth, confidence, and youth. For people who don\'t have natural dimples, dimpleplasty now offers a safe, reliable way to create them. It is a minimally invasive procedure performed entirely from inside the mouth, and each procedure is tailored to the person\'s face shape and smile dynamics so the results blend perfectly with natural expressions.',
    photos: ['/Dimpleplasty1.png'],
    stepsImage: '/Dimpleplasty2(under procedure).png',
    glance: [
      { label: 'Anaesthesia', value: 'Local' },
      { label: 'Duration', value: '30–40 minutes' },
      { label: 'Hospital stay', value: 'Day care' },
      { label: 'Recovery', value: '1 day' },
    ],
    options: [],
    steps: [
      {
        title: 'Anaesthesia',
        text: 'Local anaesthesia ensures complete comfort throughout the procedure.',
      },
      {
        title: 'Internal incision',
        text: 'A tiny incision is made inside the mouth — there is no external cut.',
      },
      {
        title: 'Suture placement',
        text: 'A dissolvable stitch joins the cheek skin to the underlying muscle, creating a small inward pull.',
      },
      {
        title: 'Healing and formation',
        text: 'Over a few weeks, the connection heals naturally to form a permanent attachment, creating a dimple that deepens when you smile.',
      },
    ],
    timeline: [
      {
        phase: 'Days 1–2',
        text: 'Mild swelling or tightness in the cheek. Eat soft food and use an antiseptic mouth rinse.',
      },
      {
        phase: 'Days 3–5',
        text: 'Swelling settles and you can comfortably resume work or social activity.',
      },
      {
        phase: 'Weeks 1–2',
        text: 'The dimple appears fixed even without smiling — this is a temporary stage of healing.',
      },
      {
        phase: 'Weeks 3–4',
        text: 'The dimple settles into a natural, smile-responsive shape as the permanent attachment forms.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to surgery, not because they are common. In a properly selected patient, operated on by a qualified plastic surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Bleeding',
      'Bruising',
      'Infection',
      'Asymmetry',
      'Dimples may remain fixed for the initial 1–2 weeks',
      'Temporary tightness when smiling',
    ],
    faqs: [
      {
        q: 'Will My Surgical Dimple Look Natural?',
        a: 'Yes. Dimpleplasty recreates the same anatomical attachment responsible for naturally occurring dimples. Once healing is complete, the dimple appears during smiling and facial expression in a way that is usually indistinguishable from a naturally occurring dimple.',
      },
      {
        q: 'Will the Dimple Be Visible When I Am Not Smiling?',
        a: 'Immediately after surgery, the dimple is commonly visible at rest because of swelling and the initial tension created by the suture. As healing progresses over several weeks, the dimple softens and generally becomes noticeable only when smiling. Patients with thinner cheek tissue may retain a subtle resting indentation.',
      },
      {
        q: 'Are Surgical Dimples Permanent?',
        a: 'Yes. Dimple creation surgery produces a permanent result. During healing, scar tissue replaces the dissolvable suture and permanently anchors the skin to the underlying muscle. The dimple remains present for life, although its appearance may evolve naturally with ageing and weight changes.',
      },
      {
        q: 'Can Dimple Creation Be Reversed?',
        a: 'Reversal may be possible in selected cases, particularly during the early healing phase, but it cannot be guaranteed. Once the permanent scar attachment has formed, reversal becomes more complex and may not completely restore the original appearance. Dimpleplasty should therefore be approached as a permanent decision.',
      },
      {
        q: 'Will Dimple Creation Leave a Visible Scar?',
        a: 'No. Dimple creation treatment at this practice is performed through a small incision inside the mouth. There are no external facial incisions and therefore no visible facial scars. The dimple itself is a planned facial feature rather than a scar.',
      },
      {
        q: 'How Long Is Recovery After Dimpleplasty?',
        a: 'Most patients return to work and social activities within 2 to 3 days after dimpleplasty. Initial swelling improves during the first week, while the dimple continues to soften and appear more natural over four to eight weeks. The final result is typically established by two to three months.',
      },
      {
        q: 'Can I Eat Normally After Dimple Surgery?',
        a: 'A soft diet is recommended for the first few days after surgery to protect the healing incision inside the cheek. Most patients gradually return to their normal diet within a week, depending on comfort and healing progress.',
      },
      {
        q: 'Is Dimple Creation Painful?',
        a: 'Dimple creation surgery involves very little pain. Local anaesthesia keeps the procedure comfortable, and recovery is usually limited to mild soreness inside the cheek for a few days. Most patients manage comfortably with standard pain medication.',
      },
      {
        q: 'What Is the Best Age for Dimple Creation Surgery?',
        a: 'There is no single ideal age for dimpleplasty. Most patients undergo the procedure after the age of 18, when they are able to make an informed decision about a permanent cosmetic change. There is no upper age limit provided overall health is suitable for surgery.',
      },
      {
        q: 'Will Dimple Creation Affect My Smile or Speech?',
        a: 'No. Dimple creation does not interfere with the muscles responsible for smiling or speaking. Temporary tightness may be noticed during the first few days of healing, but normal expression and speech return quickly. The procedure adds a dimple to the smile without changing how the smile functions.',
      },
    ],
  },
  facelift: {
    definition:
      'A facelift is a specialized surgical procedure designed to restore a more youthful, refreshed appearance to the lower two-thirds of the face and the neck. Rather than simply pulling the skin tight, a modern facelift addresses the underlying structural changes caused by time, gravity, and a natural loss of tissue elasticity. By repositioning deep tissues and removing excess skin, this procedure effectively tightens a sagging jawline, smooths deep creases around the mouth, and cleans up the contours of the neck.',
    photos: ['/Facelift1.png'],
    optionsImage: '/facelift3(below all techniques).png',
    whyNeeded: {
      title: 'Why is a Facelift Needed?',
      label: 'A facelift is designed to improve several common signs of facial ageing, including:',
      content: 'As we age, the skin gradually becomes thinner and loses elasticity, while the deeper muscles and fat of the face begin to shift downward. These changes can make the face appear tired, heavy, or older — even when you still feel energetic and confident.',
      points: [
        'Jowls: Sagging tissue along the jawline that reduces facial definition.',
        'Deep nasolabial folds: Prominent lines extending from the sides of the nose towards the corners of the mouth.',
        'Marionette lines: Creases that run downward from the corners of the mouth.',
        'Midface hollowness: Drooping cheek tissues that can create flattened cheeks or a hollow appearance beneath the eyes.',
        'Neck laxity: Loose skin, excess fat, or muscle bands beneath the chin and around the neck.',
      ],
      closing: 'During surgery, the deeper facial tissues are lifted and repositioned, and the skin is gently redraped without excessive tension. This helps create a refreshed, natural-looking result rather than a tight or "pulled" appearance. A well-planned facelift does not stop the ageing process, but it can turn back visible signs of ageing and allow the face to continue ageing naturally. Depending on the technique used, skin quality, lifestyle, and individual healing, the results may remain noticeable for approximately 8 to 12 years or longer.',
    },
    glance: [
      { label: 'Anaesthesia', value: 'General' },
      { label: 'Duration', value: '3–4 hours' },
      { label: 'Hospital stay', value: 'Overnight stay' },
      { label: 'Recovery', value: '1–2 weeks' },
    ],
    options: [
      {
        title: 'Technique 1: Endoscopic Midface Lift',
        problem:
          'This procedure is generally best suited to patients with early to moderate midface ageing, good skin elasticity, and limited neck laxity. It can help improve flattened or sagging cheeks, early midface descent, deepening nasolabial folds, hollowness or a tired appearance beneath the eyes, and loss of a smooth transition between the lower eyelid and cheek.',
        technique:
          'Through a few small incisions hidden within the hairline, a fine camera and specialized instruments are used to carefully release and elevate the cheek tissues without the longer incisions of a traditional facelift.',
        result:
          'Improved cheek position with smaller, well-concealed incisions and no excessive tension on the skin. It may also be combined with a brow lift, lower eyelid surgery, neck liposuction, or facial fat grafting.',
        image: '/Facelift2(under technique 1).png',
      },
      {
        title: 'Technique 2: Mini Facelift',
        problem:
          'It is commonly suited to patients in their 40s and early 50s who have mild jowl formation, early jawline softening, and good skin elasticity.',
        technique:
          'Addresses early facial ageing through shorter incisions and more limited tissue repositioning.',
        result:
          'Recovery is generally quicker than with more extensive facelift procedures, but the longevity of results is also more limited.',
      },
      {
        title: 'Technique 3: SMAS Facelift',
        problem: 'Moderate facial aging where the deeper support layer of the face has begun to descend.',
        technique:
          'Lifts the superficial musculoaponeurotic system (SMAS) — the deeper support layer beneath the skin — as well as the skin itself.',
        result:
          'Improved cheek position, better jawline definition, reduced jowls, and natural-looking correction. Longer-lasting results than skin-only approaches. For many patients, the SMAS facelift remains the most balanced option between recovery, durability, and surgical complexity.',
      },
      {
        title: 'Technique 4: Deep Plane Facelift',
        problem: 'Significant mid-face descent, pronounced nasolabial folds, established jowls, and neck ageing.',
        technique:
          'Releases and repositions the deeper retaining ligaments of the face, moving the skin and underlying tissues together as one anatomical unit.',
        result: 'Restores facial volume and contour without creating tension on the skin.',
      },
      {
        title: 'Facelift and Neck Lift Combination',
        problem:
          'Loose neck skin, platysmal bands, fullness beneath the chin, and loss of jawline definition that extend beyond the face alone.',
        technique:
          'Combining a facelift with a neck lift treats the face and neck in the same surgery.',
        result:
          'Simultaneous correction of the face, jawline, and neck creates a more balanced and harmonious result.',
      },
    ],
    steps: [
      {
        title: 'Consultation and planning',
        text: 'Your facial anatomy, skin quality, and ageing pattern are assessed in detail. Photographs are taken, the correct technique — endoscopic, mini, SMAS, or deep plane — is selected, and the plan is agreed together.',
      },
      {
        title: 'Anaesthesia',
        text: 'The procedure is performed under general anaesthesia. The face is cleansed and the planned incision lines are marked while you are comfortably asleep.',
      },
      {
        title: 'Incision placement',
        text: 'Incisions are designed to be discreet, typically hidden in front of the ear, within the ear crease, and along the hairline, so scars blend naturally with the contours of the face.',
      },
      {
        title: 'Lifting and repositioning',
        text: 'The deeper facial tissues are lifted and repositioned, and the skin is gently redraped without excessive tension. When combined with a neck lift, loose neck skin, platysmal bands, and submental fullness are treated at the same time.',
      },
      {
        title: 'Closure and dressing',
        text: 'The incisions are closed with fine sutures and a light dressing or support garment is applied. Most patients stay overnight and are discharged the following day.',
      },
      {
        title: 'Recovery and follow-up',
        text: 'Bandages and sutures are removed at the follow-up visit. Swelling and bruising settle over the following weeks, with the final result appearing over several months.',
      },
    ],
    timeline: [
      {
        phase: 'Days 1–3',
        text: 'Dressings and drains are in place, and swelling with bruising is expected. The head is kept elevated, cold compresses are used, and pain is well controlled with simple medication.',
      },
      {
        phase: 'Days 4–7',
        text: 'Bandages are removed and sutures or clips are taken out around day five to seven. The face begins to look much calmer, and light desk-based work can usually resume.',
      },
      {
        phase: 'Weeks 2–3',
        text: 'Most bruising and visible swelling have settled. Social outings are generally comfortable, and heavier activity remains limited.',
      },
      {
        phase: 'Weeks 4–8',
        text: 'Swelling continues to resolve and scars begin to fade. As the tissues settle into their new position, the natural, refreshed result becomes fully apparent.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to surgery, not because they are common. In a properly selected patient, operated on by a qualified plastic surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Bleeding',
      'Bruising',
      'Infection',
      'Visible scars',
      'Hematoma',
      'Temporary numbness',
      'Minor asymmetry',
      'Scar related concerns',
      'Facial nerve: The facial nerve controls facial movement and expression. Temporary weakness caused by swelling is uncommon but it usually resolves with healing. Permanent facial nerve injury is rare.',
    ],
    faqs: [
      {
        q: 'How long do facelift results last?',
        a: 'Depending on the technique used, skin quality, lifestyle, and individual healing, results may remain noticeable for approximately 8 to 12 years or longer. A well-planned facelift does not stop the ageing process, but it turns back visible signs of ageing.',
      },
      {
        q: 'Will I look pulled or unnatural?',
        a: 'No. The deeper tissues are lifted and the skin is gently redraped without excessive tension, creating a refreshed, natural-looking result rather than a tight or "pulled" appearance.',
      },
      {
        q: 'When can I return to work?',
        a: 'Most patients can return to desk-based work within 1–2 weeks and to social outings within about two to three weeks. Heavy exercise is avoided for roughly four weeks.',
      },
      {
        q: 'Which facelift technique is right for me?',
        a: 'There is no universally superior facelift. The correct technique depends entirely on your anatomy and the degree of ageing — the options range from the endoscopic midface lift to the mini, SMAS, and deep plane techniques.',
      },
      {
        q: 'Should I combine a facelift with a neck lift?',
        a: 'Many patients benefit from treating both areas together. This allows simultaneous correction of loose neck skin, platysmal bands, fullness beneath the chin, and loss of jawline definition for a more balanced result.',
      },
    ],
  },
  rhinoplasty: {
    definition:
      'Rhinoplasty – a nose job or nose reshaping – improves the shape, proportion, or function of the nose. It can correct a dorsal hump, refine the tip, improve symmetry after injury, or address breathing difficulties from a deviated septum. It is often both a cosmetic and a functional procedure.',
    photos: ['/Rhinoplasty1.png'],
    glance: [
      { label: 'Anaesthesia', value: 'General' },
      { label: 'Duration', value: '1.5 to 2.5 hours' },
      { label: 'Hospital stay', value: 'Day care (same day discharge)' },
      { label: 'Recovery', value: '7–14 days' },
    ],
    options: [
      {
        title: 'Open Rhinoplasty',
        problem:
          'Complexs structural reshaping, tip work, or septal corrections that require maximum visual accuracy.',
        technique:
          'A tiny, zig-zag incision is made across the columella (the narrow strip of tissue separating the nostrils), allowing the surgeon to gently lift the skin.',
        result:
          'Unparalleled, direct visual accuracy for complex reshaping. The resulting scar fades to become virtually invisible.',
      },
      {
        title: 'Closed Rhinoplasty',
        problem:
          'Minor tip refinement or straightforward adjustments that do not require an external incision.',
        technique: 'All incisions are placed completely inside the nostrils.',
        result:
          'Zero external scarring, with a faster initial recovery compared to the open approach.',
      },
      {
        title: 'Septorhinoplasty (Form Meets Function)',
        problem:
          'A deviated septum occurs when the internal wall of bone and cartilage dividing your nasal passages is crooked or displaced to one side, severely blocking airflow and making breathing difficult.',
        technique:
          'The surgeon straightens, realigns, or trims the crooked internal septal cartilage to fully clear the breathing passages along with reshaping of the external nasal framework for aesthetic balance. Because the cartilage removed during the internal airway straightening serves as the perfect structural grafting material to rebuild the external nose, combining these two steps provides the absolute best functional and cosmetic result.',
        result:
          'The best combined functional and cosmetic outcome — clear breathing passages and a balanced external nose.',
      },
      {
        title: 'Revision Rhinoplasty',
        problem:
          'Persistent, recurrent, or newly developed aesthetic or functional concerns following previous nasal surgery. It is generally more complex than primary rhinoplasty because scar tissue, altered anatomy, weakened structural support, or limited available cartilage may be present.',
        technique:
          'Additional cartilage grafting from the septum, ear, or rib may sometimes be required. Commonly done after 12 months of the initial operation.',
        result:
          'Correction of concerns from previous nasal surgery with improved shape, function, or both.',
      },
    ],
    steps: [
      {
        title: 'Anaesthesia',
        text: 'The procedure is performed under general anaesthesia, ensuring you remain completely comfortable and pain-free throughout.',
      },
      {
        title: 'Incision',
        text: 'Depending on the agreed approach, incisions are placed either completely inside the nostrils (closed) or across the columella with additional internal incisions (open), keeping any external scar virtually invisible.',
      },
      {
        title: 'Reshaping the nasal framework',
        text: 'The bone and cartilage are carefully reshaped — reducing a dorsal hump, refining the tip, correcting symmetry, and straightening the septum where required. Cartilage grafts from the septum, ear, or rib may be used to build or support the framework.',
      },
      {
        title: 'Closure and splinting',
        text: 'The incisions are closed with fine sutures. A hard plastic splint is taped over the nasal bridge, and soft silicone splints may be placed inside the nostrils to support the internal septum.',
      },
      {
        title: 'Hospital stay',
        text: 'Day care procedure with same-day discharge.',
      },
    ],
    timeline: [
      {
        phase: 'Days 1–3',
        text: 'You will wake up with a hard plastic splint taped firmly over your nasal bridge, and potentially soft silicone splints inside your nostrils to support the internal septum. Swelling and bruising around the eyes and nose are expected. The soft silicone splints placed inside your nostril will be removed after 48 hours. Sleep with the head elevated, and do NOT blow your nose under any circumstances; instead, gently dab any light fluid leakage with a clean tissue.',
      },
      {
        phase: 'Days 7 to 10',
        text: 'The unveiling. The external splint will be removed after 7-10 days. This is an exciting and comfortable process. Once the splint is off, you will see your new profile immediately — keep in mind that the nose will still look puffy, particularly around the tip and upper bridge. Most patients feel completely comfortable returning to school, desk jobs, and casual social outings at this stage, as the majority of bruising will have faded or can be easily hidden with concealer.',
      },
      {
        phase: 'Weeks 2 to 6',
        text: 'Easing into normalcy. You can begin using a gentle saline nasal spray as prescribed to keep the internal passages clean and moist. Light walking can begin immediately, but you must avoid strenuous workouts, heavy lifting, or running until week 3 or 4. To protect the healing nasal bones, you must avoid resting heavy eyeglasses or sunglasses directly on the bridge of your nose for up to 6 weeks.',
      },
      {
        phase: 'Months 2 to 12',
        text: 'The fine refinement. The bridge of the nose slims down quickly, but the thick skin around the nasal tip retains fluid the longest. Over the course of a full year, this subtle swelling evaporates, gradually revealing the final, sharp, and highly defined contours of your new nose.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to surgery, not because they are common. In a properly selected patient, operated on by a qualified plastic surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Bleeding',
      'Temporary bruising',
      'Infection',
      'Swelling',
      'Nasal stuffiness',
      'Asymmetry',
      'Unsatisfactory nasal shape',
      'Requirement of additional surgery',
    ],
    faqs: [
      {
        q: 'Will rhinoplasty improve my breathing as well as my appearance?',
        a: 'It can. When a deviated septum or internal airway obstruction is present, a septorhinoplasty straightens the internal septal cartilage to clear the breathing passages while reshaping the external nose for aesthetic balance.',
      },
      {
        q: 'Will there be a visible scar?',
        a: 'In a closed rhinoplasty, all incisions are inside the nostrils, leaving no external scar. In an open rhinoplasty, the tiny zig-zag incision across the columella fades to become virtually invisible.',
      },
      {
        q: 'How long does the swelling last?',
        a: 'Most visible swelling settles within the first few weeks, and the bridge slims down quickly. The thick skin around the nasal tip retains subtle swelling the longest, refining gradually over a full year.',
      },
      {
        q: 'When can I wear glasses again?',
        a: 'To protect the healing nasal bones, heavy eyeglasses or sunglasses should not rest directly on the bridge of your nose for up to 6 weeks. Lightweight alternatives or cheek rests can be used in the interim.',
      },
      {
        q: 'When can I return to work or social life?',
        a: 'Most patients feel completely comfortable returning to desk jobs, school, and casual social outings 7 to 10 days after surgery, once the splint is removed and the majority of bruising has faded.',
      },
      {
        q: 'What if I have had nose surgery before?',
        a: 'Revision rhinoplasty addresses persistent or new concerns after previous nasal surgery. It is more complex due to scar tissue and altered anatomy, may require cartilage grafting from the septum, ear, or rib, and is commonly performed at least 12 months after the initial operation.',
      },
    ],
  },
  otoplasty: {
    definition:
      'Ear reconstruction is a specialized surgical procedure designed to modify the size, shape, position, or proportion of the ears. Most commonly performed to bring prominent or “projecting” ears closer to the head, this surgery can also correct structural asymmetries or birth defects. Because the ears reach near-adult size by age 5 or 6, It is a unique procedure that is highly successful and frequently performed on both children and adults to restore facial harmony and boost self-confidence.',
    photos: ['/ear-reconstruction.png', '/ear-reconstruction2.png'],
    glance: [
      { label: 'Anaesthesia', value: 'General / Local' },
      { label: 'Duration', value: '1 to 2 hours' },
      { label: 'Hospital stay', value: 'Usually day care' },
      { label: 'Recovery', value: '5–7 days' },
    ],
    options: [
      {
        title: 'Prominent Ears',
        problem: 'Common concerns addressed by ear reshaping include ears that project noticeably away from the sides of the head.',
        technique:
          'The surgery targets specific structural cartilage elements to reshape the outer ear (auricle), creating or strengthening the natural ear fold.',
        result: 'Ears that sit closer to the head and appear naturally proportioned.',
      },
      {
        title: 'Asymmetry',
        problem: 'A noticeable difference in the size, shape, or position of the two ears.',
        technique:
          'Cartilage reshaping and repositioning are performed to bring the two ears into closer balance.',
        result: 'Improved symmetry between both ears.',
      },
      {
        title: 'Microtia',
        problem: 'Partial or complete absence of ear since birth.',
        technique:
          'Reconstruction builds a new ear using cartilage and surrounding tissue, restoring the structure of the external ear.',
        result: 'A reconstructed ear that restores form and facial harmony.',
      },
      {
        title: 'Ear Lobule Deformities',
        problem: 'Elongated, torn, or stretched earlobes caused by trauma or heavy jewelry.',
        technique:
          'The lobule is reshaped and repaired to restore its natural contour and proportion.',
        result: 'A neatly repaired earlobe, often combined with other ear correction surgery when appropriate.',
      },
    ],
    steps: [
      {
        title: 'Anaesthesia',
        text: 'The procedure is performed under local anaesthesia with sedation or general anaesthesia, depending on the patient\'s age, comfort, and the extent of correction required.',
      },
      {
        title: 'Planning and incision',
        text: 'The incision is placed discreetly behind the ear within the natural crease, keeping the resulting scar well concealed.',
      },
      {
        title: 'Cartilage reshaping',
        text: 'The ear cartilage is carefully reshaped to address the underlying concern. Depending on the anatomy, the surgeon may create or strengthen the natural ear fold.',
      },
      {
        title: 'Repositioning the ear',
        text: 'The cartilage is repositioned closer to the head and secured with internal stitches.',
      },
      {
        title: 'Dressing and support',
        text: 'A soft protective dressing or headband is placed around the ears to reduce swelling, protect the new shape, and prevent accidental bending during the early healing period. Most patients can return to school, office work, and routine activities within approximately one week. A supportive headband may be advised for longer, particularly while sleeping or during physical activity.',
      },
    ],
    timeline: [
      {
        phase: 'Days 1–3',
        text: 'The Compression Phase. You will wake up with a soft, thick head bandage wrapped over your ears. This must be kept completely dry and intact until your first follow-up appointment. It prevents fluid accumulation and keeps the ears perfectly immobilized. True surgical pain is typically mild. Patients usually describe a throbbing, aching, or tight sensation. You must sleep strictly on your back with your head elevated on 2–3 pillows.',
      },
      {
        phase: 'Days 4–7',
        text: 'Transitioning to the Headband. The head bandage is removed between days 5 to 7. You will see an immediate change in the position of your ears, though they will appear temporarily swollen and slightly pink. Once the bulky dressing is off, you will switch to wearing a soft, elastic headband. This must be worn 24/7 during this week to keep the ears protected. Children can typically return to school and adults to desk work by day 5 to 7, provided strenuous activities are avoided.',
      },
      {
        phase: 'Weeks 2–6',
        text: 'Protecting the Results. After week 2, you can stop wearing the headband during the day. However, you must continue wearing it every night while sleeping for an additional 4 to 6 weeks to prevent the ears from accidentally bending forward against the pillow. Avoid contact sports, swimming, heavy playground play, or any activities where the ears could be pulled or bumped for at least 6 weeks.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to surgery, not because they are common. In a properly selected patient, operated on by a qualified plastic surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Bleeding',
      'swelling',
      'Bruising',
      'Infection',
      'hematoma',
      'Temporary numbness',
      'Minor Asymmetry',
    ],
    faqs: [
      {
        q: 'Who is a suitable candidate for otoplasty?',
        a: 'Otoplasty may be suitable for children, teenagers, and adults who are concerned about absent, prominent, uneven, and unusually shaped ears.',
      },
      {
        q: 'At what age can ear reshaping surgery be performed?',
        a: 'The procedure is often considered once the ears have reached most of their adult size, usually around five to six years of age. It can also be performed safely in teenagers and adults.',
      },
      {
        q: 'Will the scars be visible?',
        a: 'The incisions are usually placed behind the ears within the natural crease, making the scars difficult to see.',
      },
      {
        q: 'How long is the recovery period?',
        a: 'Most patients can return to school or desk-based work within seven to ten days. Swelling and tenderness gradually improve over the following weeks.',
      },
      {
        q: 'Will I need to wear a headband after surgery?',
        a: 'A protective dressing is usually worn during the early recovery period. A soft headband may then be advised, particularly while sleeping, to protect the ears and prevent accidental bending.',
      },
      {
        q: 'When can I exercise again?',
        a: 'Light activities can usually be resumed after one to two weeks. Contact sports, swimming, and activities that may bend or injure the ears should be avoided usually until 4–6 weeks.',
      },
      {
        q: 'Are the results permanent?',
        a: 'The results are generally long-lasting because the ear cartilage is reshaped and secured in its new position. However, a small degree of recurrence or change may occasionally occur over time.',
      },
      {
        q: 'Can torn or stretched earlobes be repaired at the same time?',
        a: 'Yes. Torn, stretched, or elongated earlobes can often be repaired as a separate minor procedure or combined with other ear correction surgery when appropriate.',
      },
    ],
  },
  'breast-augmentation': {
    definition:
      'Breast augmentation is a surgical procedure that increases breast volume using implants, the patient’s own fat, or a combination of both techniques. The decision to undergo breast augmentation is not simply about increasing the size. It is about proportions, long-term comfort, lifestyle compatibility, and creating a result that remains appropriate years after surgery.',
    photos: [
      '/BreastAugmentation.png',
      '/BreastAugmentationProcedures.png',
      '/BreastAugmentationclosure.png',
      '/NaturalBreastAugmentation.png',
    ],
    glance: [
      { label: 'Anaesthesia', value: 'General' },
      { label: 'Duration', value: '1 to 1.5 hours' },
      { label: 'Hospital stay', value: 'Day care' },
      { label: 'Recovery', value: '3-4days' },
    ],
    options: [
      {
        title: 'Breast Implants',
        problem:
          'Patients considering breast augmentation typically need predictable volume increase and shape improvement tailored to anatomy and lifestyle.',
        technique:
          'A breast implant is a medical-grade device placed surgically into the breast to increase volume and improve shape. The implant selection process considers existing breast tissue, chest wall dimensions, desired breast shape, lifestyle factors, and long-term implant performance.',
        result:
          'Silicone implants are the most frequently chosen option because they closely resemble natural breast tissue in feel and movement. Round or teardrop, smooth or textured choices are matched to anatomy and aesthetic goals.',
      },
      {
        title: 'Fat Transfer Breast Augmentation',
        problem:
          'Some patients seek modest volume enhancement and wish to avoid implants.',
        technique:
          'Fat transfer breast augmentation uses the patient’s own fat, harvested through liposuction, processed, and reinjected into the breasts.',
        result:
          'Benefits include no implant placement, natural tissue feel, and simultaneous body contouring through liposuction, though volume increase is smaller and partial fat resorption can occur.',
      },
      {
        title: 'Hybrid Breast Augmentation',
        problem:
          'Patients with thinner tissues may need more than implants alone to soften transitions and improve cleavage.',
        technique:
          'Hybrid breast augmentation combines implants with strategic fat grafting.',
        result:
          'The implant provides predictable volume while the transferred fat softens contours, improves cleavage, reduces implant visibility, and creates a more natural transition between the chest wall and breast.',
      },
    ],
    steps: [
      {
        title: 'Procedure planning',
        text: 'Patients considering breast augmentation typically have three principal options available: breast implants, fat transfer, or hybrid augmentation.',
      },
      {
        title: 'Implant and technique selection',
        text: 'Implant selection considers existing breast tissue, chest wall dimensions, desired breast shape, lifestyle factors, and long-term implant performance. Round vs teardrop and smooth vs textured choices are discussed according to anatomy and goals.',
      },
      {
        title: 'Augmentation',
        text: 'Augmentation is performed using implants, the patient’s own fat, or a combination of both techniques depending on the chosen plan.',
      },
      {
        title: 'Support after surgery',
        text: 'Patients wear a supportive surgical support bra continuously after the procedure.',
      },
    ],
    timeline: [
      {
        phase: 'First 48 hours',
        text: 'Fast recovery is seen after breast augmentation. Patients are able to comfortably move their arms within 4 hours after the surgery. Only swelling and tightness across the chest may persist for a week. Daily activities can be resumed from the day after the surgery. Avoid lifting your elbows above your shoulders or lifting anything weighing more than 5-10 lbs.',
      },
      {
        phase: 'Week 1 to 2',
        text: 'Desk based work can be resumed within 3-4 days. Walking and lower-body exercise are generally permitted during this phase, while high-impact activity and upper-body training remain restricted.',
      },
      {
        phase: 'Week 3 and Beyond',
        text: 'Upper body exercises may be resumed under supervised guidance and side sleeping is commonly resumed during 4-6 weeks. The breasts begin to soften and settle into a more natural position and final position will be seen by 3-6 months.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to surgery, not because they are common. In a properly selected patient, operated on by a qualified plastic surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Bleeding',
      'Bruising',
      'Infection',
      'Asymmtery',
      'temporary numbness',
      'Implant specific complications: include capsular contracture, implant rupture or deflation, implant malposition, rippling, and temporary or permanent changes in nipple or breast sensation.',
      'Breast Implant-Associated Anaplastic Large Cell Lymphoma (BIA-ALCL), a rare condition associated with certain textured implants.',
    ],
    faqs: [],
  },
  'breast-reduction': {
    definition:
      'Breast reduction surgery is a highly transformative procedure designed to remove excess breast tissue, fat, and skin to achieve a breast size that is proportional to your body frame. Unlike purely cosmetic procedures, a breast reduction is frequently functional and therapeutic, providing profound relief from the chronic physical pain, skeletal strain (back, shoulder and neck pain), and skin irritation caused by overly heavy, large breasts (macromastia). By reshaping the underlying tissue and lifting the breasts to a higher, lighter position, this procedure dramatically improves physical mobility, resolves posture issues, and boosts self-confidence.',
    photo: '/BreastReduction.png',
    glance: [
      { label: 'Anaesthesia', value: 'General' },
      { label: 'Duration', value: '2 to 3 hours' },
      { label: 'Hospital stay', value: 'Overnight stay' },
      { label: 'Recovery', value: '7-10 days' },
    ],
    options: [
      {
        title: 'Vertical or “Lollipop” Reduction',
        problem:
          'Mild-to-moderate reductions where a moderate amount of skin and tissue needs to be removed.',
        technique:
          'A circular incision around the areola and a vertical line running straight down to the under-breast crease.',
        result: 'Restores excellent projection and fullness with less overall scarring.',
      },
      {
        title: 'Inverted-T or “Anchor” Reduction',
        problem:
          'Significant reductions involving large volumes of tissue and a high degree of excess skin removal.',
        technique:
          'A circle around the areola, a vertical line down, and a horizontal incision running along the natural crease beneath the breast.',
        result: 'Provides the surgeon with maximum access to reshape heavy tissue and meticulously contour the lower breast mound.',
      },
    ],
    steps: [
      {
        title: 'Anesthesia',
        text: 'You are placed safely under general anesthesia, ensuring you remain completely asleep and entirely pain-free throughout the surgery.',
      },
      {
        title: 'Meticulous Incisions',
        text: 'The surgeon makes the pre-calibrated incisions according to the customized blueprint mapped during the consultation.',
      },
      {
        title: 'Tissue & Fat Removal',
        text: 'Excess glandular breast tissue, fat compartments, and stretched skin are precisely measured and excised. Liposuction may be used along the outer sides near the armpit to smooth out transitions and give natural looks.',
      },
      {
        title: 'Repositioning & Lifting',
        text: 'The remaining internal breast tissue is structurally lifted and anchored to a higher position on the chest wall. The nipple-areola complex is moved upward to a natural, youthful focal point on the new breast mound.',
      },
      {
        title: 'Closure',
        text: 'The skin edges are brought together and meticulously sealed using deep, dissolvable internal stitches. A supportive post-surgical compression bra is applied.',
      },
    ],
    timeline: [
      {
        phase: 'Days 1-3',
        text: 'While you will feel immediate relief from back and neck weight, your chest will feel firm, swollen, and tight. Discomfort is moderate and easily managed with prescribed comfort medications. You must wear your front-closing surgical support bra 24/7 and sleep strictly on your back with your head and torso elevated on 2–3 pillows.',
      },
      {
        phase: 'Days 4 to 7',
        text: 'The early internal tightness begins to relax. Walking around gently at home is highly encouraged to promote healthy circulation. Most patients feel completely comfortable returning to remote desk work or office duties by day 5 to 7, as long as heavy pulling or lifting is avoided.',
      },
      {
        phase: 'Week 2 to 6',
        text: 'The initial high, tight appearance of the breasts will soften over these weeks, dropping into a highly natural, soft, and balanced teardrop profile. Low-impact walking can be increased steadily. You can typically return to standard low-impact workouts around week 3, but you must avoid heavy chest lifting, running, or high-impact bouncing exercises until week 6.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to surgery, not because they are common. In a properly selected patient, operated on by a qualified plastic surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Bleeding',
      'Temporary Bruising',
      'Infection',
      'Temporary Swelling',
      'Asymmetry',
      'Temporary numbness or hypersensitivity in the nipples',
      'Scar related concerns',
      'Breastfeeding difficulty in some patients',
    ],
    faqs: [],
  },
  mastopexy: {
    definition:
      'A breast lift, or mastopexy, is a specialized surgical procedure designed to elevate, reshape, and firm sagging breasts. Over time, factors such as gravity, pregnancy, breastfeeding, significant weight fluctuations, and natural aging cause the skin envelope of the breast to lose its elasticity, leading to a deflated or drooping appearance. A breast lift removes excess skin, tightens the surrounding tissue, and repositions the nipple-areola complex to a higher, more youthful position on the chest mound.',
    photos: ['/BreastLift.png', '/PeriareolarLiftProcedureOption.png', '/GradesOfBreaseLift.png'],
    glance: [
      { label: 'Anaesthesia', value: 'General' },
      { label: 'Duration', value: '2 to 3 hours' },
      { label: 'Hospital stay', value: 'Overnight stay' },
      { label: 'Recovery', value: '7-10 days' },
    ],
    options: [
      {
        title: 'Periareolar Lift (Donut Lift)',
        problem:
          'Mild sagging (Grade 1) or patients who want to reduce the size of enlarged areolas.',
        technique:
          'A single circular incision is made strictly around the perimeter of the dark skin of the nipple (areola).',
        result: 'Highly discreet, leaving a single hidden scar around the areola.',
      },
      {
        title: 'Vertical Lift (Lollipop Lift)',
        problem:
          'Moderate sagging (Grade 2) that requires significant reshaping and tightening of the lower breast tissue.',
        technique:
          'One circle around the areola and a vertical line extending straight down to the under-breast crease.',
        result: 'Restores a beautiful, round projection with excellent structural longevity.',
      },
      {
        title: 'Inverted-T Lift (Anchor Lift)',
        problem:
          'Severe sagging (Grade 3) or cases involving a massive loss of volume after weight-loss surgery.',
        technique:
          'Follows the “Lollipop” pattern but adds a horizontal incision along the natural fold underneath the breast, resembling an anchor.',
        result: 'Offers the maximum amount of tissue tightening and comprehensive reshaping possible.',
      },
    ],
    steps: [
      {
        title: 'Anesthesia',
        text: 'You are placed safely under general anesthesia, ensuring you remain completely asleep and entirely pain-free throughout the surgery.',
      },
      {
        title: 'Meticulous Incisions',
        text: 'The surgeon makes the pre-calibrated incisions according to the customized blueprint mapped during the consultation.',
      },
      {
        title: 'Tissue & Fat Removal',
        text: 'Excess glandular breast tissue, fat compartments, and stretched skin are precisely measured and excised. Liposuction may be used along the outer sides near the armpit to smooth out transitions and give natural looks.',
      },
      {
        title: 'Repositioning & Lifting',
        text: 'The remaining internal breast tissue is structurally lifted and anchored to a higher position on the chest wall. The nipple-areola complex is moved upward to a natural, youthful focal point on the new breast mound.',
      },
      {
        title: 'Closure',
        text: 'The skin edges are brought together and meticulously sealed using deep, dissolvable internal stitches. A supportive post-surgical compression bra is applied.',
      },
    ],
    timeline: [
      {
        phase: 'First week',
        text: 'Recovery is usually listed as 7-10 days. Many patients can return to light daily activities within about a week.',
      },
      {
        phase: 'Weeks 1–2',
        text: 'Desk-based work can often be resumed within 1–2 weeks.',
      },
      {
        phase: 'Weeks 4–6',
        text: 'Heavy lifting, strenuous exercise, and upper-body workouts are usually restricted for 4-6 weeks.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to surgery, not because they are common. In a properly selected patient, operated on by a qualified plastic surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Bleeding',
      'Temporary Bruising',
      'Infection',
      'Temporary Swelling',
      'Asymmetry',
      'Temporary numbness or hypersensitivity in the nipples',
      'Scar related concerns',
      'Breastfeeding difficulty in some patients',
    ],
    faqs: [
      {
        q: 'Does a breast lift increase breast size?',
        a: 'No. A breast lift primarily improves shape and position rather than volume. If you also want more fullness, especially in the upper part of the breast, a breast lift can be combined with an implant or fat grafting.',
      },
      {
        q: 'Can a breast lift reduce breast size?',
        a: 'A small amount of tissue may sometimes be removed during reshaping, but mastopexy is not primarily a breast-reduction procedure. If you have heavy or overly large breasts, breast reduction may be more appropriate.',
      },
      {
        q: 'What scars can I expect after a breast lift?',
        a: 'The scar pattern depends on the degree of sagging and the surgical technique used. Scars may be limited to around the areola, extend vertically downward, or include a horizontal scar within the breast fold. These usually soften and fade gradually with time.',
      },
      {
        q: 'Will the nipple be repositioned during surgery?',
        a: 'Yes. The nipple–areola complex is usually moved to a higher, more proportionate position while preserving its blood supply whenever possible.',
      },
      {
        q: 'Will I lose nipple sensation?',
        a: 'Temporary changes in nipple or breast sensation can occur after surgery. Most patients experience gradual improvement, although permanent altered sensation is possible in some cases.',
      },
      {
        q: 'How long is the recovery?',
        a: 'Many patients can return to light daily activities within about a week and desk-based work within 1–2 weeks. Heavy lifting, strenuous exercise, and upper-body workouts are usually restricted for 4-6 weeks.',
      },
      {
        q: 'How long do breast lift results last?',
        a: 'The results are long-lasting, but ageing, gravity, pregnancy, and major weight fluctuations can gradually affect breast shape over time. Maintaining a stable weight can help preserve the outcome.',
      },
    ],
  },
  'lip-contouring': {
    definition:
      'Lip contouring is a personalised treatment designed to improve the shape, definition, symmetry and proportion of the lips while preserving their natural softness and movement. It is not simply about making the lips bigger — depending on your facial structure and concerns, treatment may focus on defining the lip border, enhancing the Cupid\'s bow, correcting asymmetry, restoring age-related volume, or improving the balance between the upper and lower lips. The goal is to create lips that look naturally suited to your face — not overfilled or artificial.',
    photos: ['/Lip Contouring.png', '/Lip Contouring2.png'],
    glance: [
      { label: 'Anaesthesia', value: 'Local' },
      { label: 'Duration', value: '30–45 minutes' },
      { label: 'Hospital stay', value: 'Day care' },
      { label: 'Recovery', value: '2–3 days' },
    ],
    options: [
      {
        title: 'Hyaluronic Acid Lip Fillers',
        problem:
          'Thin or volume-deficient lips, poorly defined lip borders, lip asymmetry, or age-related volume loss.',
        technique:
          'Hyaluronic acid fillers improve lip volume, border definition, symmetry, and projection. Treatment can be tailored to create anything from subtle hydration and definition to more noticeable volume enhancement.',
        result: 'Lips with improved volume and shape that remain soft and natural in movement.',
      },
      {
        title: 'Lip Hydration and Subtle Enhancement',
        problem: 'Lips that feel dry, flat, or lined and need a fresher look without a fuller size.',
        technique:
          'A small amount of carefully selected filler is placed to improve hydration, smooth fine lines, and restore softness without significantly increasing lip size.',
        result: 'Lips that look fresher and more hydrated rather than fuller.',
      },
      {
        title: 'Lip Fat Grafting',
        problem: 'A desire for longer-lasting volume enhancement using your own tissue.',
        technique:
          'Fat is harvested from another area of your body — like the abdomen or thigh — processed, and carefully injected into the lips.',
        result:
          'Potentially longer-lasting enhancement, though some transferred fat is naturally absorbed and the final retained volume can vary.',
      },
      {
        title: 'Surgical Lip Lift',
        problem:
          'As we age, the upper lip naturally stretches and hangs lower, hiding the upper teeth and flattening the mouth.',
        technique:
          'A lip lift physically reverses this lengthening. By rolling the internal pink lip mucosal tissue outward (vermilion inversion), it creates a naturally fuller appearance.',
        result: 'A shorter, fuller-looking upper lip that repositions the resting mouth shape.',
      },
      {
        title: 'Lip Reduction or Corrective Contouring',
        problem:
          'Naturally large lips, disproportionate fullness, or correction of previous overfilling.',
        technique:
          'Suitable hyaluronic acid filler may be dissolved to let the lips settle, then the natural proportions are carefully restored.',
        result: 'Balanced, proportionate lips that suit the face.',
      },
    ],
    steps: [
      {
        title: 'Consultation and facial assessment',
        text: 'Your lips are assessed in relation to your nose, chin, smile, and overall facial proportions. The consultation covers your preferred degree of enhancement, upper-to-lower lip balance, lip symmetry and projection, and any previous fillers or procedures.',
      },
      {
        title: 'Personalised treatment planning',
        text: 'A tailored plan is created based on whether you require volume, hydration, definition, correction of asymmetry, or structural support. The aim is not to follow a standard lip shape, but to enhance the natural features already present.',
      },
      {
        title: 'Preparation and anaesthesia',
        text: 'The lips and surrounding skin are cleaned thoroughly. A topical numbing cream or local anaesthetic is used for complete comfort.',
      },
      {
        title: 'Precise treatment',
        text: 'Depending upon the technique used, filler is placed precisely, fat is grafted, or a surgical lift is performed to contour the lips.',
      },
      {
        title: 'Recovery and review',
        text: 'Mild swelling settles over the first days, and the final contour is assessed once the tissues have settled.',
      },
    ],
    timeline: [
      {
        phase: 'First 24–48 hours',
        text: 'Mild swelling, tenderness, redness, or bruising may occur. The lips may initially look fuller or slightly uneven because of swelling. Avoid repeatedly touching or pressing the treated area unless instructed.',
      },
      {
        phase: 'Days 3–7',
        text: 'Most visible swelling begins to settle. Minor bruising or tenderness may remain, and the lip contour gradually becomes softer and more natural.',
      },
      {
        phase: 'Around 2 weeks',
        text: 'Most swelling has resolved, and the result can be assessed more accurately.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to treatment, not because they are common. In a properly selected patient, treated by an experienced surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Swelling',
      'Bruising',
      'Tenderness',
      'Redness',
      'Temporary firmness',
      'Mild asymmetry during healing',
      'Lumps or irregularities',
      'Infection',
      'Rarely, filler may enter or compress a blood vessel — severe pain, blanching, dusky discolouration, or visual symptoms require immediate medical attention',
    ],
    faqs: [
      {
        q: 'Will my lips look artificial?',
        a: 'Not necessarily. A natural result depends on appropriate product selection, conservative volume, and precise placement. The aim is to improve your existing lip shape rather than create a completely different one.',
      },
      {
        q: 'Is lip contouring only about adding volume?',
        a: 'No. Lip contouring can improve definition, hydration, symmetry, proportion, projection, and the relationship between the upper and lower lips.',
      },
      {
        q: 'How much filler will I need?',
        a: 'The amount required depends on your anatomy, previous treatments, and desired result. A gradual approach is often preferable, particularly during a first treatment.',
      },
      {
        q: 'Are the results immediate?',
        a: 'An improvement is visible immediately after filler treatment, but early swelling may temporarily exaggerate the result. The final contour is better assessed after the swelling has settled.',
      },
      {
        q: 'How long do lip fillers last?',
        a: 'The duration varies according to the product used, the amount injected, individual metabolism, and lip movement. Maintenance treatment may be required to preserve the result.',
      },
      {
        q: 'Can lip filler be dissolved?',
        a: 'Many hyaluronic acid fillers can be dissolved using an enzyme called hyaluronidase when clinically appropriate. However, dissolving filler is itself a medical treatment and should only be performed after proper assessment.',
      },
      {
        q: 'Is lip contouring painful?',
        a: 'A numbing cream or local anaesthetic is generally used. Most patients experience pressure, mild pinching, or temporary discomfort rather than significant pain.',
      },
      {
        q: 'Can uneven lips be corrected?',
        a: 'Mild asymmetry can often be improved, although complete symmetry cannot always be guaranteed. Some asymmetry may also originate from the teeth, jaw, facial muscles, or underlying skeletal structure.',
      },
      {
        q: 'Is lip filler permanent?',
        a: 'Most commonly used hyaluronic acid fillers are temporary. Patients seeking longer-lasting structural change may be evaluated for fat grafting or surgical options, depending on their anatomy.',
      },
    ],
  },
  'chin-augmentation': {
    definition:
      'Chin augmentation using chin implant surgery or fat grafting improves the projection and shape of the chin to create better facial balance. It can be performed using a medical-grade silicone implant or by injecting fat to reshape the chin profile — both performed through an incision inside the mouth, leaving no visible scar on the face. The chin has a surprisingly important role in facial balance: even a small increase in projection can strengthen the profile, improve jawline definition, and bring the nose, lips, and chin into better proportion.',
    photos: ['/Chin Augmentation1.png', '/Chin Augmentation2.png'],
    photosWide: true,
    glance: [
      { label: 'Anaesthesia', value: 'General / Local' },
      { label: 'Duration', value: '30–45 minutes' },
      { label: 'Hospital stay', value: 'Day care' },
      { label: 'Recovery', value: '2–3 days' },
    ],
    options: [
      {
        title: 'Silicone Chin Implant',
        problem:
          'A chin that lacks projection or appears weak in profile, with a need for stable, lasting augmentation.',
        technique:
          'A medical-grade silicone implant, custom-sized to your anatomy, is placed securely over the existing chin bone through a small incision inside the mouth (intraoral chin implant approach). The implant is positioned, secured, and the incision is closed with absorbable sutures. The procedure typically takes about 20 to 30 minutes.',
        result:
          'No visible scar on the face, stable and lasting projection, and an implant that can be removed or exchanged in the future if the patient ever wishes.',
      },
      {
        title: 'Fat Grafting',
        problem:
          'Mild to moderate chin recession where a natural, injectable augmentation is preferred.',
        technique:
          'A small amount of excess fat is harvested from a donor site — typically the lower abdomen, flanks, or inner thighs — using specialized, low-pressure liposuction. The harvested fat is processed in a centrifuge to separate pure, healthy fat cells, then injected in microscopic droplets through ultra-fine, blunt-tipped needles into multiple layers of the chin and jawline until the desired projection and shape are achieved.',
        result:
          'Natural structural projection using your own tissue, with hidden incisions in the submental region or behind the ear lobule.',
      },
    ],
    steps: [
      {
        title: 'Anaesthesia',
        text: 'Usually general anaesthesia, occasionally local with sedation for straightforward implant cases.',
      },
      {
        title: 'Incision',
        text: 'An intraoral incision is placed inside the lower lip where it meets the gum. No incision is made on the face itself, so no visible scar results. For fat grafting, fat is injected in the chin through hidden incisions either in the submental region or behind the ear lobule.',
      },
      {
        title: 'Technique',
        text: 'For a silicone chin implant, the implant is placed through the intraoral incision based on the projection required according to the aesthetics and desires of the patient. For fat grafting, fat is injected in small aliquots into the chin region using a hidden incision for its augmentation.',
      },
      {
        title: 'Stay and discharge',
        text: 'Chin augmentation is a day care surgery with same-day discharge.',
      },
    ],
    timeline: [
      {
        phase: 'First 1–3 days',
        text: 'Your chin will look temporarily over-projected or swollen due to swelling. The chin area will feel tight, firm, and slightly tender. Avoid applying firm pressure to the chin, follow a soft diet for a couple of days, and use frequent mouth rinses to keep the intraoral incision clean.',
      },
      {
        phase: 'Days 4–7',
        text: 'Most visible swelling begins to settle. Most patients return to desk-based work within 2–3 days, and light social activity resumes. Eating returns to softer normal foods.',
      },
      {
        phase: 'Weeks 2–3',
        text: 'Most remaining swelling resolves and sensation continues to return. The new chin contour becomes clearer and the early results of the chin augmentation procedure become increasingly visible.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to surgery, not because they are common. In a properly selected patient, operated on by a qualified plastic surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Bleeding',
      'Bruising',
      'Infection',
      'Asymmetry',
      'Implant-specific considerations: implant movement (may occasionally require adjustment), implant exposure (rare), or the need to replace or remove the implant in the future',
      'Abnormal sensation',
      'Temporary swelling',
    ],
    faqs: [
      {
        q: 'Will Chin Augmentation Leave a Visible Scar?',
        a: 'No. Both chin implant surgery and sliding genioplasty are performed at this practice through an intraoral incision inside the mouth, so there is no scar on the face. The incision heals quickly and remains completely hidden from view.',
      },
      {
        q: 'What Is the Difference Between a Chin Implant and Sliding Genioplasty?',
        a: 'A chin implant uses a medical-grade silicone implant to improve chin projection. Sliding genioplasty moves the patient\'s own chin bone forward and secures it with small plates and screws. Chin implants suit most patients and usually involve a quicker recovery, while sliding genioplasty is reserved for more complex corrections or those who prefer to avoid an implant.',
      },
      {
        q: 'Is a Chin Implant Permanent?',
        a: 'A chin implant is designed to last indefinitely and most patients keep theirs lifelong. Implants do not degrade or dissolve and remain stable in position. They can, however, be removed or exchanged at any future point if the patient ever wishes.',
      },
      {
        q: 'Will a Chin Implant Change My Smile or Facial Expression?',
        a: 'No. A well-placed chin implant does not affect the muscles of facial expression or the smile, because it sits over the bone rather than within the muscle layers. Some temporary stiffness or numbness in the lower lip during the first few weeks is normal and resolves as healing progresses.',
      },
      {
        q: 'Is Chin Augmentation Painful?',
        a: 'Chin augmentation involves only mild to moderate discomfort, well managed with prescribed medication. Most patients describe a feeling of tightness and pressure for the first few days rather than significant pain. A soft diet and mouth rinses keep the intraoral incision comfortable while it heals.',
      },
      {
        q: 'How Long Is Recovery After Chin Augmentation?',
        a: 'Recovery from a chin augmentation procedure typically takes 2 to 3 days before returning to desk work, with most visible swelling settling by two weeks. Sliding genioplasty involves a slightly longer recovery of 3 to 5 days. The final result emerges over 2 to 3 months as residual swelling resolves.',
      },
      {
        q: 'Can Chin Augmentation Be Done With Rhinoplasty?',
        a: 'Yes, and it often is. The chin and nose together define the profile, and addressing both in a single operation often produces better facial balance than either alone. Chin implant with rhinoplasty Delhi is a common combination for patients seeking overall profile harmony.',
      },
      {
        q: 'Can a Chin Implant Be Removed?',
        a: 'Yes. A chin implant can be removed or exchanged at any time if the patient wishes. This is an important advantage of implants over more permanent changes, as it gives the patient the flexibility to alter or reverse the decision in future without significant difficulty.',
      },
      {
        q: 'Should I Try Chin Filler Before Surgery?',
        a: 'Many patients find chin filler a useful trial before committing to surgery, because it allows you to see how an enhanced chin looks on your face before any permanent change. Filler is reversible and lasts 12 to 18 months. For patients who want a durable long-term result, an implant or sliding genioplasty is the more economical and lasting choice over time.',
      },
    ],
  },
  'jawline-contouring': {
    definition:
      'Jawline contouring is a comprehensive treatment approach designed to sharpen, define, and sculpt the lower face. A crisp, strong jawline frames the face, creates visual separation between the face and neck, and conveys an athletic, youthful appearance. Because a soft jawline can be caused by different anatomical factors — such as stubborn fat pockets, loose skin, or a recessed bone structure — jawline contouring is tailored precisely to your unique anatomy using surgical or minimally invasive techniques.',
    photos: ['/Jawline Contouring1.png', '/Jawline Contouring2.png'],
    photosWide: true,
    glance: [
      { label: 'Anaesthesia', value: 'General / Local' },
      { label: 'Duration', value: '1–2 hours' },
      { label: 'Hospital stay', value: 'Day care' },
      { label: 'Recovery', value: '3–5 days' },
    ],
    options: [
      {
        title: 'Understanding the Concerns: What Blurs the Jawline?',
        problem:
          'An effective contouring plan targets the exact tissue layer responsible for hiding your natural jawbone.',
        techniques: [
          { name: 'Submental & Jowl Fat', text: 'Stubborn fat pockets beneath the chin (double chin) and along the sides of the jaw (jowls) drape over the bone, masking a sharp profile.' },
          { name: 'Muscle Laxity & Bands', text: 'Drooping neck muscles (the platysma) pull the tissue downward, melting the jawline into the neck.' },
          { name: 'Structural Recession', text: 'A naturally weak or set-back chin or jaw angle lacks the physical framework needed to hold the overlying skin taut.' },
          { name: 'Skin Elasticity Loss', text: 'As collagen diminishes, sagging skin pools along the lower jawline, disrupting a clean visual line.' },
        ],
        result: '',
      },
      {
        title: 'Jawline & Submental Liposuction (For Precision Fat Removal)',
        problem: 'Stubborn fat pockets beneath the chin and along the jaw that mask a sharp profile.',
        technique:
          'The Action: Tiny, hidden micro-punctures (2–3 mm) are placed under the chin and behind the earlobes. A specialized, ultra-thin cannula is used to permanently remove fat along the jawline and under-chin area.',
        result:
          'Eliminates stubborn jowls and double chin fat, revealing the natural bone structure beneath. Best for patients with good skin elasticity who just need fat reduction.',
      },
      {
        title: 'Structural Enhancement (For Building a Stronger Framework)',
        problem: 'A naturally weak or set-back chin or jaw angle that lacks the physical framework needed to hold the overlying skin taut.',
        technique:
          'The Action: To add physical projection, the surgeon uses autologous fat grafting (transferring your own purified fat cells) or places a custom, biocompatible jaw/chin implant directly onto the bone structure.',
        result:
          'Extends and sharpens the structural borders of the lower face, widening a narrow jaw or projecting a weak chin. Best for patients with an inherently weak or recessed bone profile.',
      },
    ],
    steps: [
      {
        title: 'Anaesthesia',
        text: 'Usually general anaesthesia, occasionally local with intravenous sedation.',
      },
      {
        title: 'Incision',
        text: 'Hidden incision behind the earlobule for chin liposuction and intraoral (placed inside the mouth) for implant placement.',
      },
      {
        title: 'Technique',
        text: 'Chin liposuction is done using small blunt tip cannulas to sculpt the jawline. In case of implant placement, implant is placed using intraoral incision and jawline is contoured as per the requirement and patient desires.',
      },
      {
        title: 'Hospital stay',
        text: 'Day care surgery with same day discharge.',
      },
    ],
    timeline: [
      {
        phase: 'First 1–3 days',
        text: 'Swelling, tightness, and mild discomfort are expected along the jawline and under the chin. Sleep with the head elevated, apply cold compresses, and follow a soft diet. There are no visible incisions on the face.',
      },
      {
        phase: 'Days 4–7',
        text: 'Most visible swelling settles and most patients return to desk-based work within 3–5 days. A compression garment may be advised depending on the technique used.',
      },
      {
        phase: 'Weeks 2–3',
        text: 'Remaining swelling resolves and the refined jawline becomes clearer. Final contouring continues to improve over the following months as the tissues settle.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to surgery, not because they are common. In a properly selected patient, operated on by a qualified plastic surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Bleeding',
      'Bruising',
      'Infection',
      'Asymmetry',
      'Implant-specific considerations: implant movement (may occasionally require adjustment), implant exposure (rare), or the need to replace or remove the implant in the future',
      'Abnormal sensation',
      'Temporary swelling',
      'Temporary tightness while opening the mouth',
    ],
    faqs: [
      {
        q: 'Am I a suitable candidate for jaw contouring?',
        a: 'You may be a suitable candidate if you are concerned about a wide, asymmetrical, or poorly defined jawline. The appropriate treatment depends on whether the concern arises from bone structure, muscle bulk, excess fat, loose skin, or a combination of these factors.',
      },
      {
        q: 'Is jaw contouring always a surgical procedure?',
        a: 'No. Jaw contouring may be surgical or non-surgical. Non-surgical options can include fillers, botulinum toxin injections for enlarged masseter muscles, or treatments targeting excess fat and skin laxity. Surgical options may involve jaw implants, bone reshaping, chin surgery, or liposuction.',
      },
      {
        q: 'Which jaw-contouring option is right for me?',
        a: 'There is no single technique suitable for everyone. A detailed facial assessment helps determine whether your jawline would benefit from augmentation, reduction, fat removal, muscle slimming, skin tightening, or a combination approach. The aim is to improve facial balance rather than create an exaggerated or artificial contour.',
      },
      {
        q: 'Can jaw contouring make my face look slimmer?',
        a: 'Yes, in appropriately selected patients. Reducing prominent jaw muscles, reshaping a broad lower jaw, or treating excess fat beneath the chin can create a slimmer and more tapered lower face.',
      },
      {
        q: 'Can jaw contouring be combined with other procedures?',
        a: 'Yes. Depending on your facial proportions, jaw contouring may be combined with facial fat grafting, rhinoplasty, facelift, or skin-tightening procedures.',
      },
      {
        q: 'Will I need to follow a special diet after surgery?',
        a: 'You may require a soft or liquid diet during the early recovery period. You may also be advised to maintain careful oral hygiene and use a prescribed mouth rinse.',
      },
    ],
  },
  'high-definition-liposuction': {
    definition:
      'Stubborn fat doesn\'t always respond to healthy eating or regular exercise. Liposuction is a body contouring procedure designed to remove these resistant fat deposits and improve body proportions. It is not a weight-loss treatment. Instead, the goal is to create smoother, more balanced contours in areas such as the abdomen, flanks, back, thighs, arms, and chin. Utilizing advanced fluid-infiltration and micro-cannula technologies, Dr Aggarwal can sculpt virtually any area of the body with minimal downtime and completely natural-looking results.',
    photos: ['/liposuction1.png', '/liposuction2.png', '/liposuction3.png'],
    glance: [
      { label: 'Anaesthesia', value: 'General' },
      { label: 'Duration', value: '1 to 3 hours' },
      { label: 'Hospital stay', value: 'Day care' },
      { label: 'Recovery', value: '3–5 days' },
    ],
    options: [
      {
        title: 'Suction-Associated Liposuction (SAL)',
        problem:
          'Resistant fat deposits that remain despite healthy eating and regular exercise.',
        technique:
          'SAL utilises a specialised cannula which is connected to a suction machine for liposuction.',
        result: 'Direct, reliable removal of stubborn fat deposits from targeted zones.',
      },
      {
        title: 'Power-Assisted Liposuction (PAL)',
        problem:
          'Larger treatment zones that require efficient, uniform fat removal.',
        technique:
          'PAL uses a rapidly vibrating cannula that allows efficient and uniform fat removal across larger treatment zones. It improves surgeon control, reduces tissue trauma, and helps achieve smooth contours.',
        result: 'Smooth contours with improved surgeon control and reduced tissue trauma.',
      },
      {
        title: 'High-Definition Liposuction',
        problem:
          'Fat removal alone may not reveal the natural muscular anatomy beneath.',
        technique:
          'High-definition liposuction goes beyond fat removal and focuses on revealing natural muscular anatomy. Using advanced PAL technology, selective fat sculpting around muscle groups creates a more athletic appearance while maintaining natural proportions.',
        result: 'A more athletic appearance while maintaining natural proportions.',
      },
    ],
    steps: [
      {
        title: 'Anesthesia',
        text: 'You receive general anesthesia, ensuring you remain completely relaxed and pain-free throughout the procedure.',
      },
      {
        title: 'Incision',
        text: 'A tiny, hidden puncture is made close to the treatment area so that access points heal discreetly.',
      },
      {
        title: 'Tumescent infiltration and fat removal',
        text: 'Tumescent fluid is first infused into the treatment area to reduce bleeding, improve comfort, and facilitate fat removal. Then the fat is removed through specialised cannulas.',
      },
      {
        title: 'Fat volume',
        text: 'A safe, considered amount of fat is removed. One of the most important principles in modern liposuction is understanding how much fat can be removed safely.',
      },
      {
        title: 'Compression garment',
        text: 'A compression garment is fitted at the end of surgery to control swelling and support your new contours as they heal.',
      },
    ],
    timeline: [
      {
        phase: 'Days 1–3',
        text: 'Mild soreness and swelling are expected. You walk on the same day and wear your compression garment continuously.',
      },
      {
        phase: 'Days 4–7',
        text: 'Most patients return to desk-based work within 3–5 days. Swelling and bruising begin to settle.',
      },
      {
        phase: 'Weeks 2–6',
        text: 'Contours refine as swelling resolves. Final results continue to improve over the following months.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to surgery, not because they are common. In a properly selected patient, operated on by a qualified plastic surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Bleeding',
      'Bruising',
      'Infection',
      'Asymmetry/ rippling/ unevenness',
      'Temporary swelling',
      'Deep vein thrombosis (DVT) is an uncommon but recognised risk of surgery. Early mobilisation, compression garments, careful patient assessment, and established preventive protocols help minimise the risk.',
    ],
    faqs: [
      {
        q: 'Is liposuction a weight-loss treatment?',
        a: 'No. Liposuction is a body contouring procedure designed to remove resistant fat deposits and improve body proportions. It is not a substitute for weight loss.',
      },
      {
        q: 'Which areas can be treated?',
        a: 'Liposuction is highly versatile and can be tailored to target specific fat compartments across the body — the midsection (abdomen, love handles/flanks, lower back), the lower body (outer thighs, inner thighs, buttocks), the upper body (arms, upper back, chest wall), and the face & neck (submental area/double chin and jawline).',
      },
      {
        q: 'When can I return to work?',
        a: 'Most patients return to desk-based work within 3–5 days, depending on the number of treatment areas and the volume of fat removed.',
      },
      {
        q: 'How long do I need to wear a compression garment?',
        a: 'A compression garment is worn continuously in the early recovery period to control swelling and help the skin settle into its new contours. Your surgeon will advise the exact duration for your plan.',
      },
      {
        q: 'Are the results permanent?',
        a: 'The fat cells removed during liposuction do not return. Maintaining stable weight through healthy eating and regular exercise preserves your new contours long term.',
      },
    ],
  },
  'mommy-makeover': {
    definition:
      'Mommy Makeover Surgery is a customized cosmetic surgery designed to restore a woman\'s body after pregnancy and childbirth. Dr. Aggarwal creates personalized treatment plans that may combine tummy tuck, breast lift, breast augmentation, and liposuction to help women regain confidence and achieve natural-looking body contours. Mommy makeover procedures are tailored according to each patient\'s goals and medical condition. By combining procedures like a tummy tuck, breast lift or augmentation, and high-definition liposuction into a single surgical plan, a Mommy Makeover comprehensively restores your core strength, rejuvenates breast contours, and harmonizes your overall body proportions.',
    photos: ['/mommymakeover1.png', '/mommymakeover2.png'],
    glance: [
      { label: 'Anaesthesia', value: 'General' },
      { label: 'Duration', value: '3 to 4 hours' },
      { label: 'Hospital stay', value: '2–3 days' },
      { label: 'Recovery', value: '7–10 days' },
    ],
    options: [
      {
        title: 'Abdominal Restoration (The Core Pillar)',
        problem:
          'Pregnancy forces the abdominal wall to expand, which frequently stretches the left and right vertical abdominal muscles apart—a condition known as Diastasis Recti. This leaves the core structurally weakened, causing a persistent lower belly protrusion or "pooch."',
        techniques: [
          {
            name: 'Full Tummy Tuck (Abdominoplasty)',
            text: 'The gold standard for post-pregnancy core repair. The surgeon brings separated rectus muscles back together and binds them with permanent internal sutures to rebuild a firm internal corset. The loose, stretched-out skin below the belly button is completely removed, and the navel is neatly repositioned.',
          },
          {
            name: 'Mini Tummy Tuck',
            text: 'Best if muscle separation and loose skin are strictly confined to the area below the belly button.',
          },
        ],
        result: 'A rebuilt, firm internal corset with a smoother, flatter midsection.',
      },
      {
        title: 'Breast Rejuvenation (The Upper Pillar)',
        problem:
          'Hormonal shifts during pregnancy and breastfeeding cause the internal breast tissue to expand and then contract. This cycle can leave the skin envelope stretched out, leading to sagging (Ptosis) or a deflated, hollowed appearance in the upper portion of the breasts.',
        techniques: [
          {
            name: 'Breast Lift (Mastopexy)',
            text: 'Removes excess, stretched skin, tightens the internal tissue, and raises the nipple-areola complex to a youthful, elevated position on the chest mound.',
          },
          {
            name: 'Breast Augmentation (Implant or Fat Transfer)',
            text: 'Restores volume, fullness, and upper-cleavage projection using cohesive silicone gel implants or micro-droplets of your own purified fat cells.',
          },
          {
            name: 'Breast Lift with Augmentation (Aug-Mastopexy)',
            text: 'The ultimate combination for patients experiencing both significant sagging and a loss of internal volume.',
          },
        ],
        result: 'Restored volume, youthful breast position, and rejuvenated contours.',
      },
      {
        title: 'High-Definition Liposuction (The Sculpting Pillar)',
        problem:
          'Hormonal changes often cause the body to store stubborn fat compartments around the flanks (love handles), lower abdomen, and hips that resist traditional weight loss methods.',
        technique:
          'Used simultaneously to vacuum out stubborn fat compartments from the flanks (love handles), lower back, or outer thighs. This steps up the results of your tummy tuck by beautifully narrowing the waistline and creating a smooth transition into the hips.',
        result: 'A narrowed waistline and a smooth transition into the hips.',
      },
    ],
    steps: [
      {
        title: 'Anesthesia',
        text: 'You are placed safely under general anesthesia, ensuring you remain completely asleep and entirely pain-free throughout the entire combination procedure.',
      },
      {
        title: 'Liposuction Contouring',
        text: 'The surgeon typically begins with high-definition liposuction to harvest fat and sculpt the waist, love handles, and back.',
      },
      {
        title: 'Breast Reshaping',
        text: 'Next, the breast lift, augmentation, or combination is performed. Incisions are hidden discreetly in the under-breast fold or around the areola.',
      },
      {
        title: 'Abdominal Core Repair',
        text: 'The horizontal tummy tuck incision is made low on the bikini line. The separated abdominal muscles are tightly sutured together in the midline, the skin is pulled down smoothly, excess tissue is removed, and fine external closures are placed.',
      },
      {
        title: 'Layered Dressing',
        text: 'Meticulous internal dissolvable stitches seal the skin layers. A supportive surgical bra and an abdominal compression binder are placed immediately to minimize fluid retention.',
      },
    ],
    timeline: [
      {
        phase: 'Days 1 to 3',
        text: 'The "bent over" and tight phase. Because your abdominal wall has been significantly tightened, you will walk with a slight forward hunch for the first 5 to 7 days to protect the low healing incision from tension. Your core and chest will feel firm, tight, and sore, resembling severe muscle soreness after an extreme full-body workout. You must wear your abdominal binder and supportive surgical bra 24/7.',
      },
      {
        phase: 'Days 4 to 7',
        text: 'Drain removal & easing movement. Standing upright becomes gradually easier as your tissues relax. Taking light, short walks around the house is highly encouraged from day one to maintain healthy circulation. If temporary surgical drains were placed under the abdominal skin, they are comfortably removed during your first follow-up visit once fluid output drops to a safe level.',
      },
      {
        phase: 'Weeks 2 to 4',
        text: 'Returning to routine. Most patients feel completely comfortable returning to remote desk work or standard office schedules within 10 to 14 days, provided heavy pulling, bending, or lifting is avoided. Early swelling drops off steadily. Your breasts will begin to soften and drop into a natural profile, and your midsection will appear beautifully flat and contoured.',
      },
      {
        phase: 'Month 2 and Beyond',
        text: 'Fully rebuilt. Light cardio walking can be increased steadily. You can return to standard cardiovascular gym workouts around week 4, but you must avoid direct abdominal exercises, heavy lifting, or high-impact bouncing sports until week 6 or 8, following your surgeon\'s explicit approval.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to surgery, not because they are common. In a properly selected patient, operated on by a qualified plastic surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Bleeding',
      'Bruising',
      'Infection',
      'Temporary swelling',
      'Scar related concerns',
      'Fluid collection (seroma)',
      'Areas of temporary or permanent numbness',
      'Delayed healing along the incision line',
      'Minor contour irregularities',
      'Need for revision surgery in uncommon cases',
      'Deep vein thrombosis (DVT) is an uncommon but recognised risk of surgery. Early mobilisation, compression garments, careful patient assessment, and established preventive protocols help minimise the risk.',
    ],
    faqs: [
      {
        q: 'Do I need to undergo all the procedures together?',
        a: 'No. A Mommy Makeover is not a fixed package. Some women may benefit mainly from a tummy tuck and breast lift, while others may require liposuction, breast augmentation, breast reduction, or a different combination. Your surgical plan should be based on what actually needs correction rather than simply combining multiple procedures.',
      },
      {
        q: 'How long after pregnancy should I wait?',
        a: 'Your body needs time to recover and stabilize after childbirth. Surgery is usually considered only after postpartum recovery is complete, your weight has stabilized, and breastfeeding has ended. The appropriate timing varies from patient to patient and should be decided during consultation.',
      },
      {
        q: 'Can I become pregnant again after a Mommy Makeover?',
        a: 'Yes, but another pregnancy can stretch the abdominal wall and breast tissues again and may alter your surgical results.',
      },
      {
        q: 'Can I lift my children during recovery?',
        a: 'You must strictly avoid lifting anything heavier than 5 to 10 lbs (including babies and toddlers) for the first 4 to 6 weeks. Lifting puts intense structural strain on your healing abdominal muscle repair and breast incisions. You can lift your child after 8-10 weeks of surgery.',
      },
      {
        q: 'Do I need to be at my ideal weight before undergoing surgery?',
        a: 'It is highly recommended that you are at a stable baseline weight within 10–15% of your target goal before scheduling surgery. A Mommy Makeover is a structural reshaping and contouring procedure, not a weight-loss operation. Significant weight loss after the surgery can cause the skin envelope to stretch and sag again, potentially altering your surgical results.',
      },
    ],
  },
  'arm-lift': {
    definition:
      'Arm lift surgery, also called brachioplasty, is a procedure that removes excess skin and may reduce localized fat from the upper arms. It can be considered when loose or sagging skin develops after significant weight loss, ageing or changes in skin elasticity. Dr. Aggarwal provides individualized assessment for arm lift surgery, with the surgical technique selected according to the amount and location of excess skin, your overall health and your aesthetic goals.',
    photos: ['/Brachioplasty1.png', '/Brachioplasty2.png'],
    glance: [
      { label: 'Anaesthesia', value: 'General' },
      { label: 'Duration', value: '1 to 2 hours' },
      { label: 'Hospital stay', value: 'Day care' },
      { label: 'Recovery', value: '5–7 days' },
    ],
    options: [
      {
        title: 'Minimal Incision / Mini-Brachioplasty',
        problem:
          'Best for patients with mild, loose skin restricted entirely to the upper third of the arm near the underarm.',
        technique:
          'A crescent or diamond-shaped incision is placed completely inside the natural fold of the armpit (axilla), leaving no visible scar on the arm itself.',
        result: 'Tightened upper-arm skin with no visible scar on the arm itself.',
      },
      {
        title: 'Standard (Full) Brachioplasty',
        problem:
          'Best for patients with a significant, hanging "apron" of loose skin extending across the entire length of the upper arm (classic after major weight loss).',
        technique:
          'An incision extending from the armpit down along the inside or the back of the upper arm, stopping just above the elbow.',
        result:
          'Comprehensive removal of redundant skin, with the scar placed where it is naturally hidden when your arms rest at your sides.',
      },
    ],
    steps: [
      {
        title: 'Anesthesia',
        text: 'You are placed safely under general anesthesia, ensuring you remain completely asleep and entirely pain-free throughout the surgery.',
      },
      {
        title: 'High-Definition Liposuction',
        text: 'The surgeon often begins by performing targeted liposuction across the upper arm to debulk the fatty tissue layers. This ensures a beautifully smooth, thin, and contoured transition between the arm and chest wall.',
      },
      {
        title: 'Meticulous Skin Excision',
        text: 'The predetermined pattern of loose, redundant skin is carefully measured and removed. The surgeon places the incision line as discreetly as possible along the inner arm so it is hidden against the body during normal posture.',
      },
      {
        title: 'Deep Tissue Tightening',
        text: 'The underlying, loose supportive fascial network is tightened and anchored with heavy-duty internal dissolvable sutures to create a firm structural foundation.',
      },
      {
        title: 'Seamless Closure',
        text: 'The skin edges are brought together and sealed using fine, layered internal stitches and surgical skin glue to minimize scar widening. A soft, elastic compression sleeve is immediately applied to the arms.',
      },
    ],
    timeline: [
      {
        phase: 'Days 1 to 3',
        text: 'The elevation & compression phase. Your upper arms will feel tight, firm, and sore—resembling severe muscle soreness after an intense upper-body workout. You must wear your medical compression sleeves 24/7. Keep your arms elevated on pillows above the level of your heart whenever you are resting to drastically accelerate fluid drainage and reduce swelling in the hands and forearms.',
      },
      {
        phase: 'Days 4 to 7',
        text: 'Softening & easing movement. Early stiffness begins to back off steadily. Light, casual movement of your hands and elbows is highly encouraged to maintain healthy blood circulation. Most patients feel completely comfortable returning to remote desk work, administrative duties, or office schedules within 5 to 7 days, as long as any heavy lifting or reaching is avoided.',
      },
      {
        phase: 'Weeks 2 to 6',
        text: 'Your new, athletic arm contour emerges as swelling usually resolves by this time. The incision lines will appear pink and slightly firm as they undergo early cellular healing. You can return to standard cardio workouts (like a stationary bike) at week 3, but you must avoid heavy upper-body weightlifting, tennis, swimming, or high-impact running until week 6, following explicit surgical clearance.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to surgery, not because they are common. In a properly selected patient, operated on by a qualified plastic surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Bleeding',
      'Bruising',
      'Infection',
      'Temporary swelling',
      'Scar related concerns',
      'Fluid collection (seroma)',
      'Areas of temporary numbness',
      'Delayed healing along the incision line',
      'Minor contour irregularities',
    ],
    faqs: [
      {
        q: 'How long should my weight be stable after using Mounjaro or Ozempic before I get an arm lift?',
        a: 'It is vital that your weight remains completely stable for at least 2-3 months before undergoing a brachioplasty. If you choose to have surgery while you are still actively losing weight on GLP-1 medications, your upper arm skin may continue to loosen afterward, compromising your surgical results.',
      },
      {
        q: 'Do I need to temporarily stop taking my Ozempic or Mounjaro injections before surgery?',
        a: 'Yes. Because these medications slow down your stomach\'s natural emptying process, general anesthesia requires specific safety adjustments. Most clinical protocols recommend temporarily pausing your weekly injections for at least 2 to 4 weeks prior to surgery, under the direct guidance of your surgical and prescribing team.',
      },
      {
        q: 'Where exactly are the scars located, and will they be noticeable?',
        a: 'For a standard arm lift, the incision runs along the inner side or the back crease of the upper arm. While the scar is long, it is placed precisely where it is naturally hidden when your arms rest at your sides. In mini-arm lift, the scar will be hidden in the armpit. Scars look pink initially but flatten, soften, and fade significantly over 6 to 12 months with proper silicone gel scar therapy.',
      },
      {
        q: 'Can I just build muscle to tighten my loose arm skin instead of surgery?',
        a: 'While building up your triceps and biceps is excellent for muscle tone, it cannot fix a stretched-out skin envelope. If you have a significant amount of loose, hanging skin, growing the muscle will not be enough to fill out that empty space. Surgery is the only definitive way to physically trim away the redundant skin.',
      },
      {
        q: 'Can I combine an arm lift with other post-weight loss surgeries?',
        a: 'Yes, absolutely. A brachioplasty is very frequently combined with other contouring procedures as part of a post-weight loss plan or a Mommy Makeover. Common combinations include a breast lift (mastopexy), a tummy tuck (abdominoplasty), or liposuction of neighboring areas like the upper back.',
      },
    ],
  },
  'thigh-lift': {
    definition:
      'Thigh lift surgery or thighplasty, is a body-contouring procedure designed to remove excess skin and fat from the thighs. The procedure can improve the contour and proportion of the thighs, particularly when loose skin remains after significant weight loss, ageing or changes in body shape. Depending on the location and amount of excess skin, different thigh lift techniques may be considered, including an inner or medial thigh lift, a vertical thigh lift or other customized approaches. The appropriate technique depends on your skin quality, anatomy, weight stability and aesthetic goals.',
    photos: ['/Thighplasty1.png', '/Thighplasty2.png'],
    glance: [
      { label: 'Anaesthesia', value: 'General' },
      { label: 'Duration', value: '1 to 2 hours' },
      { label: 'Hospital stay', value: 'Day care' },
      { label: 'Recovery', value: '5–7 days' },
    ],
    options: [
      {
        title: 'Crescent (Inner Thigh) Lift',
        problem:
          'Best for patients with mild-to-moderate loose skin restricted strictly to the upper third of the inner thigh.',
        technique:
          'The incision is hidden entirely within the groin\'s natural crease, where the thigh meets the pubic area.',
        result: 'Tightened upper inner-thigh skin with the scar concealed in the natural groin crease.',
      },
      {
        title: 'Vertical (Extended) Thigh Lift',
        problem:
          'Best for patients who have experienced massive weight loss and possess significant, hanging rolls of skin extending across the entire length of the thigh.',
        technique:
          'The incision begins at the groin crease and extends vertically down the inner aspect of the thigh toward the knee.',
        result: 'Comprehensive contouring along the entire length of the thigh.',
      },
      {
        title: 'Outer Thigh / Spiral Lift',
        problem:
          'Best for patients requiring structural tightening of the outer thighs, buttocks, and hips simultaneously.',
        technique:
          'Part of a lower body lift, the incision extends around the hip and lower back.',
        result: 'Structural tightening of the outer thighs, buttocks, and hips in a single approach.',
      },
    ],
    steps: [
      {
        title: 'Anesthesia',
        text: 'You are placed safely under general anesthesia, ensuring you remain completely asleep and entirely pain-free throughout the surgery.',
      },
      {
        title: 'Liposuction Contouring',
        text: 'The surgeon frequently begins with high-definition liposuction to debulk dense fat layers along the inner knees or outer hips, establishing a smoothly tapered baseline.',
      },
      {
        title: 'Tissue Reshaping',
        text: 'The pre-measured, redundant pattern of loose skin is precisely trimmed away. The surgeon places incisions carefully to ensure they are hidden as much as possible during normal posture.',
      },
      {
        title: 'Deep Structural Anchoring',
        text: 'The underlying tissue network (fascia) is pulled taut and anchored firmly to the deep, supportive pelvic ligaments using heavy-duty internal dissolvable sutures. This prevents the scar from stretching or migrating downward later.',
      },
      {
        title: 'Layered Closure',
        text: 'The skin edges are meticulously sealed using deep internal stitches and surgical skin glue. Soft, elastic compression garments are immediately placed over your legs.',
      },
    ],
    timeline: [
      {
        phase: 'Days 1 to 3',
        text: 'Your thighs will feel tight, firm, and sore—resembling severe muscle soreness after an intense lower-body workout. You must wear your medical compression garment 24/7. Rest with your legs elevated on pillows, keeping a slight bend at the hips and knees to avoid putting direct tension on the groin incisions. Walking should be restricted to brief, necessary trips around the house.',
      },
      {
        phase: 'Days 4 to 7',
        text: 'Softening & easing movement. Early internal tightness begins to relax. Taking short, gentle walks at home is highly encouraged to promote healthy blood circulation and prevent deep vein thrombosis (DVT). Once approved by your surgeon, you can briefly remove the garment for a quick, lukewarm shower, ensuring you pat the surgical tapes dry before putting the garment back on.',
      },
      {
        phase: 'Weeks 2 to 4',
        text: 'Returning to routine. Most patients feel completely comfortable returning to remote desk work or office schedules within 10 to 14 days, provided a prolonged commute or heavy bending can be avoided. Initial surgical swelling drops off steadily, revealing a much slimmer, firmer leg profile. You can return to standard, low-impact cardiovascular workouts (like a stationary bike) around week 4, but you must avoid wide squats, heavy lower-body weightlifting, running, or high-impact sports until week 6 or 8, following explicit surgical clearance.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to surgery, not because they are common. In a properly selected patient, operated on by a qualified plastic surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Bleeding',
      'Bruising',
      'Infection',
      'Temporary swelling',
      'Scar related concerns',
      'Fluid collection (seroma)',
      'Areas of temporary numbness',
      'Delayed healing along the incision line',
      'Minor contour irregularities',
    ],
    faqs: [
      {
        q: 'Is thighplasty the same as thigh liposuction?',
        a: 'No. Liposuction removes excess fat, whereas thighplasty primarily removes and tightens loose skin. If excess fat and loose skin are both present, liposuction may be combined with a thigh lift. Patients with good skin elasticity and mainly localized fat may require liposuction alone.',
      },
      {
        q: 'Where will the scar be?',
        a: 'Scar location depends on the type of thigh lift performed. With a limited inner-thigh lift, the scar may be positioned within or close to the groin crease. A vertical thigh lift requires a longer scar along the inner thigh. The aim is always to place scars as discreetly as the required correction allows.',
      },
      {
        q: 'Can thighplasty help after massive weight loss?',
        a: 'Yes. Significant weight loss can leave hanging folds of skin that do not improve with exercise. Thighplasty can remove this excess tissue and improve the contour of the thighs. The extent and location of the loose skin determine which incision pattern is most appropriate.',
      },
      {
        q: 'Can thighplasty reduce thigh rubbing or chafing?',
        a: 'Removing significant excess inner-thigh skin may reduce the amount of tissue rubbing together in selected patients. However, the primary purpose of thighplasty is body contouring, and the degree of functional improvement varies from person to person.',
      },
      {
        q: 'Are thigh lift results permanent?',
        a: 'The improvement can be long-lasting, particularly when body weight remains stable. However, ageing and significant future weight fluctuations can gradually affect skin laxity and contour.',
      },
      {
        q: 'How do I know whether I need a mini, vertical, or more extensive thigh lift?',
        a: 'The decision depends mainly on where the loose skin is located, how far it extends down the thigh, skin quality, fat distribution, previous scars, and your goals. A physical examination is needed to determine which approach can provide an appropriate improvement while keeping the scar as limited as reasonably possible.',
      },
    ],
  },
  'axillary-fat-removal': {
    definition:
      'Axillary fat removal is a procedure designed to reduce unwanted fullness or bulging around the underarm area, particularly where the upper arm meets the side of the chest or breast. Importantly, not every underarm bulge is simply excess fat — in some people the fullness may also contain accessory breast tissue or glandular tissue. A proper examination helps determine what is actually causing the bulge and therefore which treatment is most appropriate.',
    photos: ['/auxilary_fat_removal.png', '/auxilary_fat_removal_2.png'],
    glance: [
      { label: 'Anaesthesia', value: 'Local + sedation / General' },
      { label: 'Duration', value: '1–2 hours' },
      { label: 'Hospital stay', value: 'Day care' },
      { label: 'Recovery', value: '2–7 days' },
    ],
    options: [
      {
        title: 'Liposuction',
        problem:
          'Best suited when the fullness is predominantly due to soft fatty tissue, which does not respond reliably to diet or exercise because it is genetically resistant.',
        technique:
          'Through very small incisions, excess fat is gently removed using a fine cannula to improve the transition between the upper arm, underarm and chest.',
        result: 'A smoother underarm contour with only tiny, discreetly placed incisions.',
      },
      {
        title: 'Direct Excision',
        problem:
          'Sometimes the fullness contains dense glandular or accessory breast tissue, which cannot be adequately removed with liposuction alone.',
        technique:
          'The tissue is removed through a carefully positioned incision, usually concealed within or close to the natural axillary crease whenever possible.',
        result: 'Firm glandular or accessory breast tissue is directly and reliably removed.',
      },
      {
        title: 'Combined Liposuction + Excision',
        problem:
          'Many patients have a combination of fat and glandular tissue, so a single technique alone may leave the area uneven.',
        technique:
          'Liposuction contours the surrounding fatty tissue while direct excision removes the firmer central component, creating a smoother overall contour.',
        result: 'The most complete and natural-looking correction for mixed underarm fullness.',
      },
    ],
    steps: [
      {
        title: 'Assessment & Planning',
        text: 'The underarm area is examined to determine whether the fullness consists mainly of fat, glandular tissue, loose skin or a combination of these. The treatment area and natural contours are marked before surgery.',
      },
      {
        title: 'Anaesthesia',
        text: 'Depending on the extent of treatment, the procedure may be performed under local anaesthesia with sedation or general anaesthesia.',
      },
      {
        title: 'Fat Removal',
        text: 'If excess fat is the primary concern, small incisions are made and a fine liposuction cannula is used to remove the unwanted fat while carefully sculpting the surrounding area.',
      },
      {
        title: 'Removal of Glandular Tissue, If Required',
        text: 'If accessory breast or dense glandular tissue is present, it is removed through a small, strategically placed incision.',
      },
      {
        title: 'Closure & Dressing',
        text: 'The small incisions are closed and a supportive compression garment may be advised to reduce swelling and support healing.',
      },
    ],
    timeline: [
      {
        phase: 'First 48 hours',
        text: 'Mild soreness, swelling, bruising and tightness around the underarm are common. Pain is usually manageable with prescribed medication. Gentle arm movements and walking are encouraged.',
      },
      {
        phase: 'Days 2–7',
        text: 'Most people feel comfortable returning to desk work and routine daily activities. Swelling and bruising may still be present. Heavy lifting and strenuous upper-body activity are avoided.',
      },
      {
        phase: 'Week 2–4',
        text: 'Most swelling gradually improves. Exercise and upper-body workouts can usually be restarted progressively after your surgeon\u2019s advice. Continue to wear compression garments.',
      },
      {
        phase: '6–12 Weeks',
        text: 'The treated area progressively softens and the contour becomes more defined as residual swelling settles. The area generally becomes progressively smoother, with the result becoming clearer over approximately 2–3 months.',
      },
    ],
    riskIntro:
      'Axillary fat removal is generally a well-tolerated procedure when performed in appropriately selected patients, but every surgical procedure carries potential risks.',
    risks: [
      'Swelling and bruising',
      'Temporary discomfort or tightness',
      'Numbness or altered skin sensation',
      'Bleeding or haematoma',
      'Infection',
      'Fluid collection or seroma',
      'Contour irregularity or asymmetry',
    ],
    faqs: [
      {
        q: 'Is axillary fat the same as accessory breast tissue?',
        a: 'Not always. Axillary fullness may consist of ordinary fatty tissue, accessory breast tissue, glandular tissue, loose skin or a combination of these. The distinction is important because fat responds well to liposuction, whereas dense glandular tissue may require surgical excision.',
      },
      {
        q: 'Can exercise remove axillary fat?',
        a: 'Overall fat loss through diet and exercise may reduce fatty fullness in some people. However, genetically resistant localised fat or accessory breast tissue may remain even after weight loss.',
      },
      {
        q: 'Can axillary fat be removed without surgery?',
        a: 'Non-surgical treatments may provide limited improvement in carefully selected cases of small fatty deposits, but they cannot reliably remove significant glandular or accessory breast tissue. For more pronounced fullness, surgical treatment generally provides a more predictable contour.',
      },
      {
        q: 'Will there be a scar?',
        a: 'Liposuction requires only very small incisions, which are positioned as discreetly as possible. If glandular tissue needs to be removed, a slightly longer incision (around 2–3 cm) may be required, usually planned along a natural crease whenever feasible.',
      },
      {
        q: 'Will the fat come back?',
        a: 'Fat cells removed by liposuction do not regenerate in the same way. However, the remaining fat cells can enlarge with significant future weight gain, so maintaining a relatively stable weight helps preserve the result.',
      },
      {
        q: 'Can accessory breast tissue become painful during periods or pregnancy?',
        a: 'Yes. True accessory breast tissue can sometimes respond to hormonal changes in the same way as normal breast tissue and may become swollen or tender during menstruation, pregnancy or breastfeeding.',
      },
    ],
  },
  'post-massive-weight-loss-body-contouring': {
    definition:
      'After losing a large amount of weight — through lifestyle changes, medications or bariatric surgery — the skin does not always shrink back completely. This may leave loose, hanging skin and tissue folds around the abdomen, arms, breasts, chest, thighs, back, buttocks and other areas. Body contouring refers to a group of surgical procedures designed to remove excess skin, reshape the underlying tissues and improve overall body proportion.',
    photos: ['/Post–Massive Weight Loss Body Contouring.png', '/Post–Massive Weight Loss Body Contouring 2.png'],
    glance: [
      { label: 'Anaesthesia', value: 'General' },
      { label: 'Duration', value: '2–5 hours' },
      { label: 'Hospital stay', value: '1–2 nights' },
      { label: 'Recovery', value: '2–4 weeks' },
    ],
    options: [
      {
        title: 'Abdomen — Tummy Tuck / Abdominoplasty',
        problem:
          'After significant weight loss, loose abdominal skin may hang over the lower abdomen and may sometimes form a fold or apron.',
        technique:
          'Abdominoplasty removes the excess skin and improves the contour of the abdomen. If the abdominal muscles are stretched or separated, they may also be tightened where appropriate.',
        result: 'A firmer, flatter abdomen without the loose overhang. Best for loose abdominal skin, lower abdominal overhang and abdominal wall laxity.',
      },
      {
        title: 'Circumferential Body Lift / Belt Lipectomy',
        problem:
          'When loose skin extends around the abdomen, flanks, lower back and buttocks, treating only the front of the abdomen may not provide adequate correction.',
        technique:
          'A circumferential body lift removes excess skin around the lower trunk to improve the contour of the abdomen, waist, flanks, lower back, outer thighs and buttocks.',
        result: 'A balanced contour around the entire lower trunk. Best for circumferential loose skin after major weight loss.',
      },
      {
        title: 'Arm Lift / Brachioplasty',
        problem:
          'Large weight loss can leave loose skin hanging from the upper arms, sometimes referred to as \u201cbat wings\u201d.',
        technique: 'Brachioplasty removes this excess skin and reshapes the upper arm.',
        result: 'A smoother, firmer upper-arm contour. Best for loose upper-arm skin that does not improve with exercise.',
      },
      {
        title: 'Thigh Lift',
        problem: 'Loose skin may remain along the inner or outer thighs after weight loss.',
        technique:
          'A thigh lift removes excess skin and improves the contour of the upper legs. The scar pattern depends on where the loose skin is located and how much correction is required.',
        result: 'More proportionate upper legs. Best for sagging or excess skin around the thighs.',
      },
      {
        title: 'Breast Lift / Breast Reshaping',
        problem:
          'After major weight loss, the breasts may lose volume and develop significant sagging or deflation.',
        technique:
          'Treatment may involve a breast lift, breast reduction, breast augmentation, fat grafting or a combination of procedures.',
        result: 'A breast shape more proportionate to the new body. Best for deflated, sagging or asymmetrical breasts after weight loss.',
      },
      {
        title: 'Male Chest Contouring',
        problem:
          'Men may be left with loose chest skin, residual fatty tissue or a flattened, sagging chest after significant weight loss.',
        technique: 'Surgery can remove excess skin and reshape the chest to create a more defined contour.',
        result: 'A firmer, more defined male chest. Best for loose or sagging chest skin following weight loss.',
      },
      {
        title: 'Upper Body Lift / Back Lift',
        problem:
          'Loose skin may form rolls across the upper or middle back, particularly around the bra line.',
        technique: 'A back lift removes redundant skin and improves the contour of the upper torso.',
        result: 'A smoother back and bra-line area. Best for back rolls or loose skin that persist after major weight loss.',
      },
      {
        title: 'Buttock Lift',
        problem:
          'Large weight loss can leave the buttocks flattened, sagging or deflated.',
        technique:
          'A buttock lift repositions and tightens loose tissue around the buttocks. In selected patients, volume may also be restored using the patient\u2019s own tissue or fat.',
        result: 'A lifted, better-proportioned buttock contour. Best for sagging or deflated buttocks after weight loss.',
      },
    ],
    steps: [
      {
        title: 'Detailed Assessment',
        text: 'Your overall health, weight-loss history and areas of loose skin are assessed. We also discuss current weight and weight stability, previous bariatric surgery, nutrition, medical conditions, smoking history, the areas that bother you most, and your expectations and priorities.',
      },
      {
        title: 'Designing Your Treatment Plan',
        text: 'A personalised body-contouring plan is created. Some patients may need only one procedure. Others may benefit from a staged combination — for example, stage 1: abdomen and lower body, stage 2: arms and chest/breasts, stage 3: thighs or additional contour refinement. The sequence depends entirely on your anatomy and priorities.',
      },
      {
        title: 'Anaesthesia',
        text: 'Most major post-weight loss body-contouring procedures are performed under general anaesthesia.',
      },
      {
        title: 'Removal of Excess Skin and Tissue',
        text: 'Carefully planned incisions are used to remove loose skin and reshape the underlying tissues. Liposuction is usually added selectively to improve contour and transitions between areas.',
      },
      {
        title: 'Reshaping & Closure',
        text: 'The remaining tissues are repositioned and tightened to create a more balanced contour. Incisions are carefully closed and dressings are applied. Drains may be used in selected procedures to reduce fluid accumulation.',
      },
    ],
    timeline: [
      {
        phase: 'First 48 hours',
        text: 'Swelling, bruising, tightness and soreness are expected. You may feel tired and may need assistance with daily activities. Early walking is encouraged. Compression garments are worn all the time to allow the skin to re-drape better.',
      },
      {
        phase: 'Day 3 to 7',
        text: 'Many patients are able to perform light daily activities. Most patients return to desk-based work during this period. Heavy lifting should still be avoided.',
      },
      {
        phase: 'Week 2 to 4',
        text: 'Swelling continues to improve. Light workout and exercise are gradually increased.',
      },
      {
        phase: 'Week 6–12',
        text: 'Most routine activities can usually be resumed. The body contour becomes progressively more defined, scars gradually soften and mature, and the final contour becomes increasingly apparent over several months.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to surgery, not because they are common. In a properly selected patient, operated on by a qualified plastic surgeon in an accredited facility, the rate of significant complications is low.',
    risks: [
      'Bleeding or haematoma',
      'Infection',
      'Fluid collection or seroma',
      'Delayed wound healing',
      'Contour irregularities',
      'Numbness or altered sensation',
      'Pulmonary embolism',
      'Anaesthesia-related complications',
    ],
    faqs: [
      {
        q: 'When can I have body contouring after weight loss?',
        a: 'Ideally, surgery is considered once your weight has stabilised. Continued major weight loss after surgery can lead to further loose skin and may compromise the result. For patients who have undergone bariatric surgery, the timing also depends on nutritional status, overall health and weight stability.',
      },
      {
        q: 'Do I need to reach my ideal weight before surgery?',
        a: 'Not necessarily, but your weight should preferably be stable and reasonably close to your long-term goal. These procedures are designed primarily to remove loose skin and reshape the body — they are not weight-loss operations.',
      },
      {
        q: 'Which area should be treated first?',
        a: 'There is no universal sequence. For many patients, the abdomen or lower body is the first priority because loose skin in this area can cause problems with hygiene, mobility and clothing. However, the treatment order should reflect your anatomy and personal concerns.',
      },
      {
        q: 'Will body contouring help with rashes under loose skin?',
        a: 'Removing large folds of skin may reduce friction, moisture trapping and difficulty maintaining hygiene. However, surgery should not be viewed as a guaranteed treatment for every skin condition.',
      },
      {
        q: 'How long will the results last?',
        a: 'The skin removed during surgery does not grow back. However, ageing, pregnancy and significant weight changes can alter the result over time. Maintaining a stable weight and healthy lifestyle helps preserve the contour.',
      },
    ],
  },
  'genital-rejuvenation': {
    definition:
      'Female genital rejuvenation refers to a group of procedures designed to address changes in the appearance, proportion, comfort or function of the external genital area. Concerns may develop naturally, after childbirth, with ageing, following significant weight changes, or simply because of individual anatomy. The term does not describe one standard procedure — the right treatment depends entirely on your anatomy, symptoms and personal goals.',
    photos: [
      '/Female Genital Rejuvenation.png',
      '/Female Genital Rejuvenation 2.png',
      '/Female Genital Rejuvenation 3.png',
      '/Female Genital Rejuvenation 4.png',
    ],
    glance: [
      { label: 'Anaesthesia', value: 'Local + sedation / General' },
      { label: 'Duration', value: '1–2 hours' },
      { label: 'Hospital stay', value: 'Day care' },
      { label: 'Recovery', value: '1–2 weeks' },
    ],
    options: [
      {
        title: 'Labiaplasty',
        problem:
          'Some women choose the procedure because of appearance, while others experience pulling or pinching, irritation, discomfort during exercise, difficulty wearing fitted clothing, or discomfort during sexual activity.',
        technique:
          'Labiaplasty reshapes or reduces enlarged, elongated or asymmetrical labia minora while maintaining a natural appearance and preserving normal function and sensation.',
        result: 'Reduced excess tissue with a natural appearance. Best for enlarged, elongated or asymmetrical labia minora causing aesthetic or functional concerns.',
      },
      {
        title: 'Clitoral Hood Reduction',
        problem:
          'Some women have excess folds of skin around the clitoral hood that may appear disproportionate after labiaplasty or may themselves be a concern.',
        technique:
          'A carefully planned clitoral hood reduction removes selected excess skin while protecting the underlying clitoral structures. It may be performed alone but is more commonly considered alongside labiaplasty when appropriate.',
        result: 'A more proportionate hood with the underlying structures protected. Best for excess or asymmetrical skin folds around the clitoral hood.',
      },
      {
        title: 'Labia Majora Reduction',
        problem:
          'The outer labia may become enlarged or sagging because of ageing, weight changes, pregnancy and loss of skin elasticity.',
        technique:
          'Excess skin and, where appropriate, fatty tissue can be reduced to improve the contour of the labia majora.',
        result: 'A smoother, more proportionate outer contour. Best for prominent, loose or bulky outer labia.',
      },
      {
        title: 'Labia Majora Volume Restoration',
        problem:
          'In some women, ageing or weight loss causes the outer labia to become deflated rather than enlarged.',
        technique:
          'Small-volume fat grafting may be used in selected patients to restore soft-tissue volume and improve contour.',
        result: 'Restored fullness and a softer contour. Best for deflated or volume-depleted labia majora.',
      },
      {
        title: 'Vaginal Tightening',
        problem:
          'Some women notice widening or laxity around the vaginal opening following childbirth.',
        technique:
          'In carefully selected patients, surgical repair may tighten the weakened tissues around the entrance of the vagina.',
        result: 'Improved support and tone. Best for selected patients with structural laxity around the vaginal opening.',
      },
      {
        title: 'Mons Pubis Reduction',
        problem:
          'The mons pubis may become disproportionately full because of localised fat, weight gain, loose skin or previous abdominal surgery.',
        technique:
          'Treatment may involve liposuction, skin excision or a combination of both, depending on the problem.',
        result: 'A flatter, more proportionate mons. Best for persistent fullness or loose skin over the mons pubis.',
      },
    ],
    steps: [
      {
        title: 'Private Consultation',
        text: 'Your consultation begins with understanding what is bothering you and why — appearance, asymmetry, clothing discomfort, exercise-related irritation, childbirth-related changes, scarring, sexual discomfort, or your expectations from treatment. The consultation is private, respectful and non-judgemental.',
      },
      {
        title: 'Clinical Assessment',
        text: 'The anatomy is assessed to determine which structures are contributing to the concern. Not every perceived genital concern requires surgery.',
      },
      {
        title: 'Personalised Planning',
        text: 'The treatment is planned according to your anatomy, tissue quality, previous childbirth, previous surgery, areas of discomfort and desired change. The goal is not a standardised appearance but to improve the specific concern while respecting natural anatomy.',
      },
      {
        title: 'Anaesthesia',
        text: 'Local anaesthesia with sedation, or general anaesthesia.',
      },
      {
        title: 'Reshaping or Repair',
        text: 'Depending on the chosen procedure, excess skin or tissue is carefully removed, weakened tissues may be repaired and the remaining structures are reshaped.',
      },
      {
        title: 'Closure',
        text: 'Fine absorbable sutures are commonly used. Dressings are kept minimal and postoperative instructions focus on hygiene, swelling control and protection of the healing tissues.',
      },
    ],
    timeline: [
      {
        phase: 'First 2–3 Days',
        text: 'Swelling, tenderness and mild bruising are expected. The area may feel tight or uncomfortable while sitting or walking. Cold compresses may be advised for short periods, together with prescribed medication. Loose clothing is usually more comfortable.',
      },
      {
        phase: 'Around 1 Week',
        text: 'Swelling remains present but usually begins to improve. Most patients can gradually return to light routine activities or desk-based work depending on comfort. Prolonged walking, cycling and strenuous activity should still be avoided.',
      },
      {
        phase: '2–3 Weeks',
        text: 'Bruising and swelling continue to settle. Movement becomes progressively more comfortable. Sutures usually begin dissolving naturally. The appearance at this stage is not the final result.',
      },
      {
        phase: '4–6 Weeks',
        text: 'Most routine exercise can gradually be resumed after review. Sexual intercourse, tampon use and activities that place direct pressure on the area are generally avoided until adequate healing has occurred.',
      },
      {
        phase: '2–3 Months',
        text: 'Residual swelling continues to settle, scars soften and the final contour becomes increasingly apparent. Scar maturation continues for several months.',
      },
    ],
    riskIntro:
      'Female genital rejuvenation can provide meaningful improvement in appropriately selected patients, but every surgical procedure carries potential risks. With procedures around the clitoral region, careful surgical planning is particularly important because of the concentration of important sensory structures.',
    risks: [
      'Pain or tenderness',
      'Swelling and bruising',
      'Bleeding or haematoma',
      'Infection',
      'Delayed healing',
      'Temporary numbness',
      'Asymmetry',
    ],
    faqs: [
      {
        q: 'Is genital rejuvenation only cosmetic?',
        a: 'No. Some women seek treatment primarily because of appearance, while others experience genuine functional problems such as irritation, pulling, discomfort during exercise or problems after childbirth. Often, cosmetic and functional concerns overlap.',
      },
      {
        q: 'Will labiaplasty reduce sensation?',
        a: 'The operation is planned to preserve normal structures and sensation. However, temporary numbness, sensitivity or altered sensation can occur while healing.',
      },
      {
        q: 'Will labiaplasty affect sexual intercourse?',
        a: 'After complete healing, most women can return to normal sexual activity, usually after 4–6 weeks. However, intercourse should be avoided during the early healing period.',
      },
      {
        q: 'Can labiaplasty affect childbirth?',
        a: 'Labiaplasty usually does not prevent future vaginal delivery. However, pregnancy and childbirth can subsequently stretch or change the tissues again. If pregnancy is planned soon, the timing of surgery should be discussed carefully.',
      },
      {
        q: 'Can labiaplasty be combined with clitoral hood reduction?',
        a: 'Yes, in selected patients. If excess clitoral hood tissue would appear disproportionate after reducing the labia, both areas may be treated during the same procedure.',
      },
      {
        q: 'Will I need stitches removed?',
        a: 'Absorbable sutures are commonly used and generally dissolve naturally. Your surgeon will review healing during follow-up visits.',
      },
      {
        q: 'Can genital rejuvenation treat urinary incontinence?',
        a: 'Cosmetic genital surgery should not be considered a routine treatment for urinary incontinence. Urinary leakage may be related to the pelvic floor, urethral support or other conditions and requires appropriate assessment.',
      },
      {
        q: 'Can it treat vaginal dryness?',
        a: 'Not necessarily. Vaginal dryness may be related to hormonal changes, menopause, medications or other medical causes. These should be evaluated independently rather than assuming surgery will correct the problem.',
      },
    ],
  },
  'hair-restoration': {
    definition:
      'Hair restoration is a personalised treatment approach designed to improve hair density, hairline definition and areas of thinning or baldness. Hair transplantation can permanently redistribute healthy hair follicles from areas that are resistant to hair loss — usually the back and sides of the scalp — to areas where hair has become thin or absent. The goal is a natural hairline, appropriate density, correct direction and long-term balance with your existing hair.',
    whyNeeded: {
      title: 'The best technique is not the same for everyone',
      content:
        'The right method depends on your individual assessment — not on marketing terminology. Hair transplantation is not simply about filling a bald area; the hairline is one of the most important parts of the procedure.',
      points: [
        'Pattern of hair loss and donor density',
        'Hair calibre, curl and scalp laxity',
        'Size of the bald area and existing hair quality',
        'Preferred hairstyle and long-term progression of hair loss',
      ],
      closing:
        'A natural hairline should take into account age, facial proportions, hair direction and temple recession. The objective is a hairline that looks appropriate today and years from now.',
    },
    photos: [
      '/Hair Restoration.png',
      '/Hair Restoration 2.png',
      '/Hair Restoration 3.png',
      '/Hair Restoration 4.png',
    ],
    glance: [
      { label: 'Anaesthesia', value: 'Local anaesthesia' },
      { label: 'Duration', value: '4–8 hours' },
      { label: 'Hospital stay', value: 'Day care' },
      { label: 'Recovery', value: '3–5 days' },
    ],
    options: [
      {
        title: 'FUE — Follicular Unit Extraction',
        problem:
          'Suitable for patients who want to avoid a single long linear donor scar in the back of the scalp.',
        technique:
          'Individual follicular units are extracted one by one from the donor area using very small punches, then prepared and implanted into thinning or bald areas. Harvesting pockets heal as tiny dot scars that generally become difficult to notice.',
        result: 'Natural distribution with no single linear donor scar.',
      },
      {
        title: 'FUT — Follicular Unit Transplantation',
        problem:
          'A useful approach when very large numbers of grafts are needed and an acceptably hidden linear scar is acceptable.',
        technique:
          'A narrow strip of hair-bearing scalp is removed from the donor area, divided under magnification into individual follicular-unit grafts, then the donor site is closed.',
        result: 'A linear donor scar that is usually concealed by surrounding hair, with many grafts available in one session.',
      },
      {
        title: 'DHI — Direct Hair Implantation',
        problem:
          'Often marketed as a separate technique; in reality grafts are usually harvested using FUE.',
        technique:
          'Each graft is loaded into an implanter pen and inserted into the recipient area at a controlled angle, direction and depth. The implanter can be useful in selected situations but does not guarantee greater density or survival.',
        result: 'Precise control of angle and direction during placement.',
      },
    ],
    steps: [
      {
        title: 'Hair Loss Assessment',
        text: 'The pattern and extent of hair loss are assessed. The scalp is examined for pattern of thinning, hair miniaturisation, donor density, hair calibre, scalp condition and existing hair quality.',
      },
      {
        title: 'Donor Area Evaluation',
        text: 'The donor region — usually the back and sides of the scalp — represents a limited lifetime resource. Donor planning is therefore extremely important. Removing too many grafts can create visible thinning and reduce options for future transplantation.',
      },
      {
        title: 'Hairline & Recipient Planning',
        text: 'The hairline and areas requiring transplantation are designed according to facial proportions, age, pattern of hair loss and available grafts. The estimated graft requirement is then calculated.',
      },
      {
        title: 'Anaesthesia',
        text: 'The scalp is numbed using local anaesthesia. Most patients remain awake during the procedure and can take breaks during longer sessions.',
      },
      {
        title: 'Graft Harvesting',
        text: 'In FUE, follicular units are individually extracted. In FUT, a strip of donor scalp is removed and dissected into individual follicular units. The grafts are then sorted and preserved until implantation.',
      },
      {
        title: 'Recipient-Site Creation',
        text: 'Tiny recipient sites are created according to the desired direction, angle, distribution and density. Correct angulation is particularly important around the frontal hairline and temples.',
      },
      {
        title: 'Graft Placement',
        text: 'Grafts are inserted carefully into the recipient sites. Single-hair grafts are generally preferred along the leading edge of the hairline, while grafts containing more hairs may be placed further behind to build density.',
      },
    ],
    timeline: [
      {
        phase: 'First 48 hours',
        text: 'Mild soreness, tightness or swelling may occur. Tiny crusts begin forming around the transplanted grafts, and you will be asked to spray saline over the grafts. Some patients develop temporary forehead swelling.',
      },
      {
        phase: 'Around 2–7 days',
        text: 'Crusting gradually settles with appropriate washing. Many patients feel comfortable returning to routine social and professional activities.',
      },
      {
        phase: '2–6 weeks',
        text: 'Many of the transplanted hair shafts fall out. This is called shedding and is expected — it does not mean the transplant has failed. The follicles remain beneath the skin and enter a resting phase.',
      },
      {
        phase: '3–4 months',
        text: 'New hairs usually begin appearing. Initially, these hairs may be thin, fine or uneven.',
      },
      {
        phase: '5–6 months',
        text: 'Growth becomes progressively more noticeable. Hair density and coverage begin improving.',
      },
      {
        phase: '9–12 months',
        text: 'Most patients can appreciate the majority of their result. The transplanted hair becomes thicker and more mature.',
      },
      {
        phase: '12–18 months',
        text: 'Some regions — particularly the crown — may continue improving beyond one year. Hair growth is gradual; a hair transplant should be judged in months, not weeks.',
      },
    ],
    riskIntro:
      'Hair transplantation is generally well tolerated in appropriately selected patients, but no surgical procedure is completely free of risk.',
    risks: [
      'Pain or tenderness',
      'Swelling',
      'Infection',
      'Folliculitis',
      'Temporary numbness',
      'Temporary shedding of existing hair',
      'Rarely, significant over-harvesting during FUE can create a visibly thinned donor appearance — why donor preservation matters as much as recipient density',
    ],
    faqs: [
      {
        q: 'Is transplanted hair permanent?',
        a: 'Hair follicles are usually taken from areas that are resistant to androgenic hair loss. These transplanted follicles generally maintain much of their original biological behaviour after transplantation.',
      },
      {
        q: 'How many grafts will I need?',
        a: 'There is no fixed number. Graft requirements depend on the size of the area, degree of hair loss, existing hair density, hair calibre, desired coverage and donor availability. A higher number is not automatically better — safe donor management is critical.',
      },
      {
        q: 'Is DHI better than FUE?',
        a: 'DHI typically uses grafts harvested through FUE and differs primarily in the implantation method. An implanter can be useful in selected situations, but it does not guarantee greater density, faster growth or better graft survival. Planning and execution matter more.',
      },
      {
        q: 'Will I need to shave my entire head?',
        a: 'Not always. The amount of shaving depends on technique, number of grafts, donor area, recipient area and existing hairstyle. Partial-shave and selected non-shaven approaches may be possible in some patients.',
      },
      {
        q: 'When can I wash my hair?',
        a: 'Gentle washing usually begins within the first few days according to the postoperative protocol. The grafts must initially be handled carefully.',
      },
      {
        q: 'Why does the transplanted hair fall out initially?',
        a: 'Early shedding of the transplanted hair shafts is normal. The follicle remains within the scalp and later produces new hair. This temporary shedding phase should not be confused with graft failure.',
      },
      {
        q: 'Can beard hair be used for scalp transplantation?',
        a: 'In selected patients, beard or other body hair may be considered as an additional donor source. However, these hairs differ from scalp hair in texture and appearance, and are usually used strategically rather than as a direct substitute.',
      },
    ],
  },
  'hair-booster-therapy': {
    definition:
      'Hair booster therapy refers to a group of minimally invasive scalp treatments designed to support thinning, weak or miniaturising hair follicles. Depending on your pattern of hair loss and scalp condition, treatment may include PRP, GFC (growth factor concentrate), exosome therapy or peptide therapy. These treatments work differently but share one important principle: they primarily support follicles that are still present.',
    whyNeeded: {
      title: 'First, understand why your hair is thinning',
      content:
        'Hair fall is a symptom, not a diagnosis. Before choosing a booster, we assess whether your hair loss may be related to a specific cause.',
      points: [
        'Male- or female-pattern hair loss and follicular miniaturisation',
        'Nutritional deficiency, thyroid abnormalities or hormonal changes',
        'Recent illness or stress, and medications',
        'Scalp disorders',
      ],
      closing:
        'Sometimes the correct treatment is not an injection at all. The first step is identifying why the hair is being lost.',
    },
    photos: [
      '/Hair Booster Therapy.png',
      '/Hair Booster Therapy 2.png',
      '/Hair Booster Therapy 3.png',
      '/Hair Booster Therapy 4.png',
      '/Hair Booster Therapy 5.png',
    ],
    glance: [
      { label: 'Anaesthesia', value: 'Topical anaesthesia' },
      { label: 'Treatment time', value: '30–40 minutes' },
      { label: 'Hospital stay', value: 'Not required' },
      { label: 'Recovery', value: 'Same day' },
    ],
    options: [
      {
        title: 'PRP — Platelet-Rich Plasma',
        problem:
          'A widely used approach when thinning is due to follicular miniaturisation rather than a completely bald area.',
        technique:
          'A small sample of your own blood is processed to obtain plasma with an increased concentration of platelets, which release naturally occurring signalling proteins and growth factors. The prepared PRP is injected into selected areas of thinning hair.',
        result: 'A supportive environment around existing follicles, using your own blood.',
      },
      {
        title: 'GFC — Growth Factor Concentrate',
        problem:
          'An evolving alternative to PRP for patients who prefer a concentrated growth-factor preparation.',
        technique:
          'Your own blood is processed in specialised tubes coated with growth factors to obtain a preparation enriched with platelet-derived growth factors and signalling proteins, then delivered into thinning or miniaturising areas.',
        result: 'A concentrated growth-factor preparation tailored to the scalp.',
      },
      {
        title: 'Exosome Therapy',
        problem:
          'Considered when patients want a biologically-driven approach for follicular activity and tissue signalling.',
        technique:
          'Exosomes — microscopic extracellular vesicles involved in cell-to-cell communication — are prepared according to the prescribed handling protocol and delivered to the scalp. The clinical evidence base is still substantially more limited than PRP.',
        result: 'A scientifically interesting approach with promising early studies, evaluated honestly.',
      },
      {
        title: 'Peptide Hair Therapy',
        problem:
          'Used when scalp formulations with signalling ingredients are appropriate for the follicular environment.',
        technique:
          'Selected scalp formulations containing peptides and other bioactive ingredients may be delivered into the superficial scalp through mesotherapy-style techniques or other delivery methods.',
        result: 'Support for the follicular environment, reviewed product by product.',
      },
    ],
    steps: [
      {
        title: 'Hair & Scalp Assessment',
        text: 'We examine the pattern of hair loss, hairline, density, hair calibre, miniaturisation, donor area and scalp health.',
      },
      {
        title: 'Treatment Selection',
        text: 'Based on the diagnosis, we determine whether you are better suited for PRP, GFC, exosomes, peptides, medical therapy, a hair transplant, or a combination of treatments.',
      },
      {
        title: 'Scalp Preparation',
        text: 'The scalp is cleaned carefully. Topical anaesthesia is used to make the treatment more comfortable.',
      },
      {
        title: 'Preparation',
        text: 'For PRP your blood is collected and processed; for GFC it is processed using the selected system; for exosomes the formulation is prepared per protocol; for peptides the selected scalp formulation is prepared for treatment.',
      },
      {
        title: 'Scalp Delivery',
        text: 'Small amounts of the selected preparation are delivered systematically into the areas showing thinning or follicular miniaturisation.',
      },
    ],
    timeline: [
      {
        phase: 'Same Day',
        text: 'You may experience pinpoint redness, mild tenderness and minor swelling.',
      },
      {
        phase: '24–48 Hours',
        text: 'Most discomfort settles quickly. Avoid scratching or aggressively massaging the treated scalp.',
      },
      {
        phase: '1–3 Months',
        text: 'Changes in shedding or hair quality may begin to become noticeable in responders.',
      },
      {
        phase: '3–6 Months',
        text: 'Changes in hair calibre or apparent density may become easier to appreciate.',
      },
      {
        phase: 'Beyond 6 Months',
        text: 'Progress can be assessed using standardised photographs and, where appropriate, scalp or trichoscopic evaluation. Results vary — some patients respond more noticeably than others.',
      },
    ],
    riskIntro:
      'Hair booster therapies are minimally invasive, but they are not completely risk-free.',
    risks: [
      'Pain during injections',
      'Redness',
      'Tenderness',
      'Swelling',
      'Bruising',
    ],
    faqs: [
      {
        q: 'Which is better: PRP or GFC?',
        a: 'There is no universal winner. PRP has a broader clinical evidence base, while concentrated growth-factor preparations are an evolving alternative. The choice should be based on your diagnosis and treatment plan rather than marketing terminology.',
      },
      {
        q: 'Are exosomes better than PRP?',
        a: 'This has not yet been established. Exosome therapy is scientifically interesting and early studies are encouraging, but current clinical evidence is substantially more limited.',
      },
      {
        q: 'What are hair peptides?',
        a: 'Peptides are small amino-acid chains that can function as biological signalling molecules. Hair mesotherapy products may contain various peptides alongside other ingredients. Because formulations differ significantly, their effects and evidence should be evaluated product by product.',
      },
      {
        q: 'Can boosters regrow a completely bald hairline?',
        a: 'Usually not. These therapies are primarily intended to support follicles that are still alive but becoming weaker or miniaturised. An established bald area may require hair transplantation.',
      },
      {
        q: 'Can women have hair booster therapy?',
        a: 'Yes. Selected women with female-pattern hair thinning or other appropriate indications may benefit. However, causes such as iron deficiency, thyroid disorders and hormonal or nutritional factors should be considered before treatment.',
      },
      {
        q: 'Do I need hair-loss medicines as well?',
        a: 'Possibly. Hair boosters should not automatically replace established treatments. Depending on your diagnosis, a comprehensive plan may include appropriate medical therapy together with regenerative treatments.',
      },
      {
        q: 'Can boosters be combined with a hair transplant?',
        a: 'Yes, in selected patients. The transplant restores follicles in deficient areas, while other treatments may be considered as part of a broader strategy to support existing native hair.',
      },
    ],
  },
}

function buildDefaultDetails(service) {
  const [expectationOne, expectationTwo, expectationThree] = service.expectations
  return {
    definition: service.overview,
    photo: '',
    glance:
      glanceDefaults[service.slug] || [
        { label: 'Anaesthesia', value: 'Local + sedation / General' },
        { label: 'Duration', value: '1–2 hours' },
        { label: 'Hospital stay', value: 'Day care' },
        { label: 'Recovery', value: '1–2 weeks' },
      ],
    options: [],
    steps: [
      {
        title: 'Consultation and planning',
        text: 'The first visit covers history, examination, and imaging. The plan is built around your anatomy and goals, with honest advice on what will and will not help.',
      },
      {
        title: 'The day of the procedure',
        text: 'The area is prepared and anaesthesia is chosen for comfort. The procedure itself is typically completed within a few hours.',
      },
      {
        title: 'The procedure',
        text: expectationOne || 'Precise techniques address the concern, with access points placed where they heal most discreetly.',
      },
      {
        title: 'Early recovery',
        text: expectationTwo || 'Swelling and discomfort settle over the first days with simple, practical measures.',
      },
      {
        title: 'Follow-up and final results',
        text: service.recovery,
      },
    ],
    timeline: [
      {
        phase: 'First days',
        text: expectationOne || 'Mild swelling, bruising, and tightness are expected and settle quickly.',
      },
      {
        phase: 'First weeks',
        text: expectationTwo || 'Swelling continues to decrease and normal routine resumes.',
      },
      {
        phase: 'Final results',
        text: expectationThree || 'Results refine over the following months as the area settles.',
      },
    ],
    riskIntro:
      'The risks below are listed because patients deserve to understand them before consenting to treatment, not because they are common. In properly selected patients, treated by an experienced surgeon, significant complications are uncommon.',
    risks: ['Bleeding', 'Bruising', 'Infection', 'Swelling', 'Scarring', 'Asymmetry'],
    faqs: [],
  }
}

const surgicalProcedureSections = [
  {
    title: 'Face',
    items: [
      { title: 'Brow Lift Surgery', slug: 'brow-lift' },
      { title: 'Blepharoplasty (Eyelid Surgery)', slug: 'blepharoplasty' },
      { title: 'Rhinoplasty', slug: 'rhinoplasty' },
      { title: 'Buccal Fat Removal', slug: 'buccal-fat-removal' },
      { title: 'Facial Fat Grafting', slug: 'facial-fat-grafting' },
      { title: 'Dimpleplasty', slug: 'dimpleplasty' },
      { title: 'Lip Contouring', slug: 'lip-contouring' },
      { title: 'Chin Augmentation', slug: 'chin-augmentation' },
      { title: 'Jaw & Double Chin Contouring', slug: 'jawline-contouring' },
      { title: 'Face & Neck Lift', slug: 'facelift' },
      { title: 'Ear Reconstruction (Otoplasty)', slug: 'otoplasty' },
    ],
  },
  {
    title: 'Breast',
    items: [
      { title: 'Gynecomastia', slug: 'gynecomastia' },
      { title: 'Breast Augmentation', slug: 'breast-augmentation' },
      { title: 'Breast Reduction', slug: 'breast-reduction' },
      { title: 'Breast Lift Surgery (Mastopexy)', slug: 'mastopexy' },
      { title: 'Axillary Fat Removal', slug: 'axillary-fat-removal' },
    ],
  },
  {
    title: 'Body Contouring',
    items: [
      { title: 'Hi-Definition Liposuction', slug: 'high-definition-liposuction' },
      { title: 'Tummy Tuck', slug: 'abdominoplasty' },
      { title: 'Mommy Makeover', slug: 'mommy-makeover' },
      { title: 'Arm Lift Surgery', slug: 'arm-lift' },
      { title: 'Thigh Lift', slug: 'thigh-lift' },
      { title: 'Post Weight Loss Body Contouring', slug: 'post-massive-weight-loss-body-contouring' },
      { title: 'Female Genital Rejuvenation', slug: 'genital-rejuvenation' },
    ],
  },
  {
    title: 'Hair Restoration',
    items: [
      { title: 'Hair Restoration', slug: 'hair-restoration' },
      { title: 'Direct Hair Implantation', slug: 'hair-transplant', note: 'Done by board certified surgeons' },
      { title: 'Hair Booster Therapy', slug: 'hair-booster-therapy', note: 'For surgical and non-surgical patients' },
    ],
  },
]

const nonSurgicalProcedureSections = [
  {
    title: 'Injectables',
    items: [
      { title: 'Botulinum Toxin / Anti-Wrinkle Injections', slug: 'botox' },
      { title: 'Fillers', slug: 'fillers' },
      { title: 'Skin Boosters', slug: 'skin-boosters' },
      { title: 'Nanofat/Microfat Grafting', slug: 'micro-nano-fat' },
    ],
  },
  {
    title: 'Skin Rejuvenation',
    items: [
      { title: 'Chemical Peels', slug: 'chemical-peels' },
      { title: 'Microneedling', slug: 'microneedling' },
      { title: 'Mesotherapy', slug: 'mesotherapy' },
      { title: 'Skin Boosters', slug: 'skin-boosters' },
    ],
  },
  {
    title: 'Laser & Energy-Based Treatments',
    items: [
      { title: 'Laser Hair Reduction', slug: 'laser-hair-reduction' },
      { title: 'Skin Resurfacing (Co2 and Er:Glass Laser)', slug: 'skin-resurfacing' },
      { title: 'MNRF (Microneedling Radiofrequency)', slug: 'mnrf' },
      { title: 'HIFU / Ultrasound Skin Tightening', slug: 'hifu' },
    ],
  },
  {
    title: 'Regenerative Aesthetics',
    items: [
      { title: 'Nanofat/Microfat Grafting', slug: 'micro-nano-fat' },
      { title: 'Growth Factors Therapies: PRP/GFC/Exosomes/Peptides', slug: 'growth-factor' },
      { title: 'Collagen Stimulation Therapies', slug: 'collagen-stimulation' },
    ],
  },
]

const contactTiles = [
  {
    icon: PhoneCall,
    label: 'Call',
    value: '+91 94636 28269',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'ankitaggarwal5995@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Visit',
    value: 'Chandigarh Tricity',
  },
  {
    icon: Clock3,
    label: 'Hours',
    value: 'Mon to Sat, 10 AM to 7 PM',
  },
]

export {
  aboutAwards,
  aboutBookChapters,
  aboutExpectations,
  aboutGalleryImages,
  aboutMemberships,
  aboutPatents,
  aboutPublications,
  aboutTimelineItems,
  beforeAfterCases,
  buildDefaultDetails,
  contactTiles,
  blogPosts,
  podcastEpisodes,
  faqSectionData,
  journeyTiles,
  philosophyCards,
  procedureDetails,
  serviceCategories,
  surgicalProcedureSections,
  nonSurgicalProcedureSections,
}

const blogPosts = [
  {
    id: 1,
    slug: 'gynecomastia',
    category: 'Guide',
    title: 'Gynecomastia: Is It Chest Fat, Gland—or Both?',
    date: 'August 16, 2026',
    readTime: '12 min read',
    excerpt:
      'One of the most common questions I hear from men concerned about their chest is: "Doctor, is this just fat—or do I actually have gynecomastia?" A patient-friendly guide to understanding chest fat, glandular tissue, and what actually needs to be treated.',
    image: '/blog-gynecomastia-cover.png',
  },
]

const podcastEpisodes = [
  {
    id: 1,
    topic: 'Surgical Planning',
    title: 'Facelift Surgery: What You Need to Know',
    date: 'March 10, 2026',
    duration: '25 min',
    blurb: 'An easy-to-follow discussion on candidacy, incisions, downtime, and how modern facelift planning avoids an over-pulled look.',
    thumbnail: 'https://picsum.photos/seed/podcast-facelift/1200/900',
  },
  {
    id: 2,
    topic: 'Recovery',
    title: 'Rhinoplasty Recovery: Day-by-Day',
    date: 'February 20, 2026',
    duration: '32 min',
    blurb: 'A stepwise conversation about swelling, cast removal, breathing changes, and the timeline patients should realistically expect after nose surgery.',
    thumbnail: 'https://picsum.photos/seed/podcast-rhino/1200/900',
  },
  {
    id: 3,
    topic: 'Skin & Aging',
    title: 'Understanding Skin Laxity and Treatment Options',
    date: 'February 5, 2026',
    duration: '18 min',
    blurb: 'A concise breakdown of what causes loose skin and how energy devices, injectables, and surgery each fit into a thoughtful treatment roadmap.',
    thumbnail: 'https://picsum.photos/seed/podcast-skin/1200/900',
  },
]
