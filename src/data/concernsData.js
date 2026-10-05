import {
  Award,
  Footprints,
  Gauge,
  Hand,
  Heart,
  Layers,
  PersonStanding,
  PhoneCall,
  Shield,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  UserCheck,
} from 'lucide-react'
import { extractedConcernPages } from './extractedConcernPages'

const baseConcernCategories = [
  {
    slug: 'face-neck',
    icon: Smile,
    title: 'Face & Neck',
    tagline: 'Every feature, treated in balance.',
    blurb:
      'From forehead lines to a sharper jawline — non-surgical refinements and facial surgery planned around your anatomy.',
    groups: [
      {
        title: 'Forehead & Brows',
        items: ['Forehead or frown lines', 'Low or drooping eyebrows', 'Brow asymmetry', 'Temple hollowing'],
        approach:
          'Brow and forehead concerns are matched to movement, skin quality and severity — relaxed with neuromodulators, restored with fillers, or elevated surgically.',
      },
      {
        title: 'Eyes',
        items: ['Dark circles', 'Under-eye bags', 'Fine lines / crow\u2019s feet', 'Upper eyelid heaviness'],
        approach:
          'Diagnosis separates pigment, vessels, hollows and skin excess before PRP, lasers, fillers or eyelid surgery is chosen.',
      },
      {
        title: 'Nose',
        items: ['Dorsal hump', 'Broad nose', 'Drooping or bulbous nasal tip', 'Nasal asymmetry'],
        approach:
          'Rhinoplasty refines the profile and tip while preserving breathing — planned open or closed around your anatomy.',
      },
      {
        title: 'Cheeks & Midface',
        items: ['Flat or poorly defined cheeks', 'Facial hollowing', 'Nasolabial folds', 'Uneven facial contours'],
        approach:
          'Volume is restored with fillers or fat grafting and positioned to lift and balance, rather than simply filled.',
      },
      {
        title: 'Ears',
        items: ['Prominent or protruding ears', 'Torn or split earlobes', 'Congenital ear deformities'],
        approach:
          'Otoplasty and earlobe repair reshape and reconstruct the ear with scars hidden in natural creases.',
      },
      {
        title: 'Lips & Mouth',
        items: [
          'Thin lips with poor definition',
          'Lip asymmetry',
          'Downturned mouth corners',
          'Marionette lines',
          'Gummy smile',
        ],
        approach:
          'Lip balancing, fillers and surgical refinements correct proportion and projection with a natural result.',
      },
      {
        title: 'Chin & Jawline',
        items: [
          'Poor chin projection',
          'Weak jawline',
          'Jowls',
          'Double chin',
          'Broad lower face / prominent masseters',
        ],
        approach:
          'Implant, fat grafting, liposuction, masseter reduction or a facelift — chosen by the tissue layer responsible for the concern.',
      },
      {
        title: 'Skin Quality',
        items: ['Fine lines', 'Dull and dehydrated skin', 'Enlarged pores', 'Uneven texture'],
        approach: 'Medical skincare, peels, microneedling and laser resurfacing rebuild texture and tone.',
      },
      {
        title: 'Pigmentation',
        items: ['Melasma', 'Post-acne marks', 'Early skin laxity'],
        approach:
          'Cause-matched protocols — sun protection, depigmenting agents, tranexamic acid and laser toning — fade pigment safely across skin types.',
      },
      {
        title: 'Neck',
        items: ['Prominent neck bands', 'Double chin'],
        approach:
          'Neuromodulators, liposuction, skin tightening or a neck lift are selected by skin quality and fat distribution.',
      },
      {
        title: 'Hair & Scalp',
        items: ['Hair thinning', 'Excessive hair shedding', 'Receding hairline'],
        approach:
          'Trichoscopy-based diagnosis leads to medical therapy, boosters or transplantation — matched to the cause.',
      },
    ],
  },
  {
    slug: 'chest-breasts',
    icon: Heart,
    title: 'Chest & Breasts',
    tagline: 'Balance, proportion and confidence.',
    blurb:
      'Breast enhancement, reduction, lifts and male chest contouring — each planned around your shape and goals.',
    groups: [
      {
        title: 'Women',
        items: [
          'Small or underdeveloped breasts',
          'Breast asymmetry',
          'Sagging breasts',
          'Inverted nipples',
          'Axillary breast / underarm fullness',
        ],
        approach:
          'Implants, fat transfer or a combination restore volume; lifts and nipple correction restore position, with contouring of the underarm where needed.',
      },
      {
        title: 'Men',
        items: ['Enlarged male breasts / gynecomastia', 'Puffy nipples'],
        approach:
          'Gynecomastia surgery combines liposuction and gland excision for a flat, masculine chest contour.',
      },
    ],
  },
  {
    slug: 'abdomen-waist',
    icon: Gauge,
    title: 'Abdomen & Waist',
    tagline: 'A smoother, stronger midline.',
    blurb:
      'From stubborn fat to post-pregnancy and post-weight-loss changes — contouring that matches skin quality and muscle tone.',
    groups: [
      {
        title: 'Abdomen & Waist',
        items: [
          'Stubborn abdominal fat',
          'Lower belly pouch',
          'Stretch marks',
          'Love handles',
          'Post-pregnancy abdominal changes',
          'Loose skin after major weight loss',
        ],
        approach:
          'Liposuction removes resistant fat; abdominoplasty and muscle repair address loose skin and separated muscles; stretch marks are remodelled with lasers and microneedling.',
      },
    ],
  },
  {
    slug: 'arms-underarms',
    icon: Hand,
    title: 'Arms & Underarms',
    tagline: 'Defined arms from shoulder to wrist.',
    blurb: 'Upper-arm fat, laxity and underarm concerns addressed surgically and non-surgically.',
    groups: [
      {
        title: 'Arms & Underarms',
        items: [
          'Upper-arm fat',
          'Arm skin laxity',
          'Axillary fat',
          'Excessive underarm sweating',
          'Underarm pigmentation',
        ],
        approach:
          'Liposuction contours fat; an arm lift removes lax skin; axillary fat or accessory tissue is excised when present; sweating and pigmentation respond to targeted medical treatments and lasers.',
      },
    ],
  },
  {
    slug: 'buttocks-thighs',
    icon: Footprints,
    title: 'Buttocks & Thighs',
    tagline: 'Smooth transitions, balanced silhouettes.',
    blurb: 'Hip dips, cellulite and skin laxity refined through fat transfer, lifting and energy-based treatments.',
    groups: [
      {
        title: 'Buttocks & Thighs',
        items: ['Hip dips', 'Flat buttocks', 'Cellulite', 'Inner-thigh fat', 'Thigh skin laxity'],
        approach:
          'Fat grafting restores volume and shape; liposuction contours inner thighs; cellulite is treated with energy-based remodelling; skin laxity may require a thigh lift.',
      },
    ],
  },
  {
    slug: 'legs-hands',
    icon: PersonStanding,
    title: 'Legs & Hands',
    tagline: 'Refined details, head to toe.',
    blurb: 'Knee, calf and ankle proportions, plus volume and pigmentation concerns of the hands.',
    groups: [
      {
        title: 'Legs',
        items: ['Fat around the knees', 'Thin calves', 'Ankle fullness / \u201ccankles\u201d'],
        approach: 'Liposuction refines the knees and ankles, and fat grafting can add definition to thin calves.',
      },
      {
        title: 'Hands',
        items: ['Ageing hands', 'Loss of hand volume', 'Wrinkled skin', 'Pigmentation / sun spots'],
        approach: 'Fillers and fat grafting restore volume; lasers and peels fade pigmentation and smooth skin.',
      },
    ],
  },
  {
    slug: 'intimate-genital',
    icon: Shield,
    title: 'Intimate & Genital Concerns',
    tagline: 'Private care, handled with discretion.',
    blurb:
      'A respectful, non-judgemental consultation for appearance, comfort or functional concerns.',
    groups: [
      {
        title: 'Women',
        items: [
          'Enlarged or asymmetric labia',
          'Labial laxity',
          'Mons pubis fullness',
          'Genital pigmentation',
          'Post-pregnancy changes',
        ],
        approach:
          'Procedures are planned conservatively — labiaplasty, hood reduction, fat grafting or tightening — with natural anatomy, sensation and function preserved.',
      },
      {
        title: 'Men',
        items: ['Mons / suprapubic fat', 'Buried penis', 'Phimosis / tight foreskin', 'Erectile dysfunction'],
        approach:
          'Liposuction reduces mons fullness, and reconstructive techniques address buried penis and tight foreskin; erectile dysfunction is assessed for its true cause with appropriate referral.',
      },
    ],
  },
  {
    slug: 'scars-skin-marks',
    icon: Layers,
    title: 'Scars & Skin Marks',
    tagline: 'Every scar told a story. Smooth the tell.',
    blurb: 'Acne, surgical, burn and traumatic scars treated with staged resurfacing, subcision and revision.',
    groups: [
      {
        title: 'Scars & Skin Marks',
        items: [
          'Acne scars',
          'Surgical scars',
          'Burn scars',
          'Traumatic scars',
          'Hypertrophic scars',
          'Keloids',
          'Depressed scars',
          'Widened scars',
          'Pigmented scars',
          'Stretch marks',
          'Scar contractures',
        ],
        approach:
          'Scar type and depth drive the plan — microneedling, subcision, lasers, steroid or silicone protocols, and surgical revision when a scar can be made less visible.',
      },
    ],
  },
]

const extractedCategoryMeta = {
  'CHEST & BREASTS': { slug: 'chest-breasts', icon: Heart, title: 'Chest & Breasts', tagline: 'Balance, proportion and confidence.', blurb: 'Detailed breast and chest concerns with assessment-led treatment options.' },
  'ABDOMEN & WAIST': { slug: 'abdomen-waist', icon: Gauge, title: 'Abdomen & Waist', tagline: 'A smoother, stronger midline.', blurb: 'Detailed abdominal and waist concerns with tailored body-contouring options.' },
  'ARMS & UNDERARMS': { slug: 'arms-underarms', icon: Hand, title: 'Arms & Underarms', tagline: 'Defined arms from shoulder to wrist.', blurb: 'Detailed arm and underarm concerns with surgical and non-surgical options.' },
  'BUTTOCKS & THIGHS': { slug: 'buttocks-thighs', icon: Footprints, title: 'Buttocks & Thighs', tagline: 'Smooth transitions, balanced silhouettes.', blurb: 'Detailed hip, buttock and thigh concerns with contouring options.' },
  'LEGS & HANDS': { slug: 'legs-hands', icon: PersonStanding, title: 'Legs & Hands', tagline: 'Refined details, head to toe.', blurb: 'Detailed leg, ankle, calf and hand concerns with proportion-focused care.' },
  'HAIR & SCALP': { slug: 'hair-scalp', icon: PersonStanding, title: 'Hair & Scalp', tagline: 'Healthier hair starts with the cause.', blurb: 'Detailed hair and scalp concerns with evaluation-led treatment options.' },
  'INTIMATE & GENITAL CONCERNS': { slug: 'intimate-genital', icon: Shield, title: 'Intimate & Genital Concerns', tagline: 'Private care, handled with discretion.', blurb: 'Respectful, detailed guidance for intimate and genital concerns.' },
  'SCARS & SKIN MARKS': { slug: 'scars-skin-marks', icon: Layers, title: 'Scars & Skin Marks', tagline: 'Every scar told a story. Smooth the tell.', blurb: 'Detailed scar and skin-mark concerns with staged, cause-matched care.' },
}

const extractedCategories = Object.entries(extractedCategoryMeta).map(([category, meta]) => ({
  ...meta,
  groups: Object.entries(
    extractedConcernPages.filter((page) => page.category === category).reduce((groups, page) => {
      ;(groups[page.extractedGroup] = groups[page.extractedGroup] || []).push(page.title)
      return groups
    }, {}),
  ).map(([title, items]) => ({ title, items, approach: 'Select a concern to view the complete extracted guidance, causes, treatment options and care details.' })),
}))

export const concernCategories = [
  ...baseConcernCategories.map((category) => {
    const extracted = extractedCategories.find((item) => item.slug === category.slug)
    if (!extracted) return category
    const extractedGroups = extracted.groups.reduce((groups, group) => ({ ...groups, [group.title]: group }), {})
    return {
      ...category,
      groups: category.groups.map((group) =>
        extractedGroups[group.title]
          ? { ...group, items: [...group.items, ...extractedGroups[group.title].items] }
          : group,
      ),
    }
  }),
  ...extractedCategories.filter((category) => !baseConcernCategories.some((base) => base.slug === category.slug)),
]

export const whyChooseUs = [
  {
    icon: Award,
    title: 'MCh Plastic Surgeon, AIIMS Delhi',
    text: 'Super-speciality training from one of India\u2019s leading medical institutions.',
  },
  {
    icon: UserCheck,
    title: 'Individualised Treatment Planning',
    text: 'No two faces or bodies are alike — neither are our plans.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest, Evidence-Based Guidance',
    text: 'Clear advice on what will help, what will not, and what recovery truly involves.',
  },
  {
    icon: Stethoscope,
    title: 'Advanced Surgical Techniques',
    text: 'Modern, minimally invasive approaches with a natural, non-surgical look.',
  },
  {
    icon: Sparkles,
    title: 'Natural, Proportionate Results',
    text: 'Refinement, not transformation — results that look like an improved you.',
  },
  {
    icon: PhoneCall,
    title: 'Comprehensive Follow-up Care',
    text: 'We stay with you through every stage of healing and beyond.',
  },
]
