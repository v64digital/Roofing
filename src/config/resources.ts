

export type ResourceArticle = {
  slug: string
  title: string
  summary: string
  category: string
  readingMinutes: number
  body: string[]
}

export const resourceCategories = [
  'All',
  'Maintenance',
  'Storm Readiness',
  'Materials',
  'Repair vs Replacement',
  'Homeowner Planning',
  'Ventilation & Moisture',
  'Insurance Basics',
] as const

export const resources: ResourceArticle[] = [
  {
    slug: 'seasonal-roof-check',
    title: 'A Simple Seasonal Roof Check from the Ground',
    summary:
      'Practical visual cues homeowners can notice safely without climbing onto the roof.',
    category: 'Maintenance',
    readingMinutes: 4,
    body: [
      'You do not need to climb onto your roof to notice useful clues. From the ground, look for missing or curled shingles, debris buildup in valleys and gutters, staining on siding below the roof edge, and sagging or uneven lines along the ridge or eaves.',
      'After storms, check for loose debris near downspouts and any new interior stains on ceilings or upper walls. Document with photos from a safe location.',
      'If something looks concerning, schedule a professional inspection rather than attempting DIY roof access. Safety and accurate diagnosis come first.',
    ],
  },
  {
    slug: 'before-the-storm',
    title: 'Before the Storm: Practical Preparedness',
    summary:
      'Steps that help reduce risk around your property when severe weather is forecast.',
    category: 'Storm Readiness',
    readingMinutes: 5,
    body: [
      'Clear gutters and downspouts if it is safe to do so from the ground or with proper equipment. Secure loose outdoor items that can become projectiles.',
      'Know where your main water shutoff and electrical panel are. Have a basic emergency kit and a plan for temporary containment if a leak develops.',
      'After the event, prioritize personal safety. Avoid walking under damaged overhangs or on wet roofs. Contact professionals for assessment when conditions allow.',
    ],
  },
  {
    slug: 'asphalt-shingle-basics',
    title: 'Asphalt Shingles: What Homeowners Often Ask',
    summary:
      'A plain-language overview of the most common residential roofing material in many U.S. markets.',
    category: 'Materials',
    readingMinutes: 6,
    body: [
      'Asphalt shingles are widely used because of cost, availability, and a range of styles. They typically consist of a fiberglass mat, asphalt, and mineral granules.',
      'Performance depends on product quality, installation, ventilation, and climate. Granule loss, curling, and cracking can signal aging or stress.',
      'This is educational information only. Suitability for your home depends on structure, local codes, and professional assessment.',
    ],
  },
  {
    slug: 'repair-or-replace',
    title: 'Repair or Replace? Questions Worth Asking',
    summary:
      'Decision factors that go beyond a single leak or missing shingle.',
    category: 'Repair vs Replacement',
    readingMinutes: 5,
    body: [
      'Isolated damage on an otherwise sound roof may be a candidate for repair. Widespread wear, repeated leaks, or a system near the end of its expected service life often lead owners toward replacement.',
      'Consider the age of the roof, the extent of underlayment or decking issues, energy and comfort goals, and how long you plan to stay in the home.',
      'A clear inspection report and written scope help you compare options without pressure.',
    ],
  },
  {
    slug: 'estimate-conversation',
    title: 'What a Good Estimate Conversation Includes',
    summary:
      'How to get clarity on scope, materials, timeline expectations, and next steps.',
    category: 'Homeowner Planning',
    readingMinutes: 4,
    body: [
      'Ask what is included and what is not. Clarify whether decking repairs, flashing, ventilation, or disposal are part of the proposal.',
      'Discuss material options at a high level and how weather or lead times could affect scheduling. Confirm how changes will be communicated if conditions differ once work begins.',
      'Keep written records of the scope and any warranties that apply to the finished work.',
    ],
  },
  {
    slug: 'attic-ventilation-basics',
    title: 'Attic Ventilation and Moisture: Why It Matters',
    summary:
      'A brief look at how airflow and moisture interact with roof performance.',
    category: 'Ventilation & Moisture',
    readingMinutes: 5,
    body: [
      'Proper attic ventilation helps manage heat and moisture. Restricted airflow can contribute to condensation, insulation problems, and stress on roofing materials in some climates.',
      'Signs of moisture issues can include staining, musty odors, or frost in cold weather. Diagnosis should be left to qualified professionals.',
      'Changes to ventilation should be coordinated with the overall roof system design rather than added in isolation.',
    ],
  },
  {
    slug: 'documenting-damage',
    title: 'Documenting Roof Concerns for Your Records',
    summary:
      'How to create a useful photo and note trail without overstepping into claims advice.',
    category: 'Insurance Basics',
    readingMinutes: 4,
    body: [
      'Date-stamped photos from safe vantage points, notes about when you first noticed an issue, and copies of prior repair invoices can help you keep personal records organized.',
      'If you file an insurance claim, your carrier will guide their own process. A roofing contractor can provide estimates and observations for the work you request, but does not determine coverage.',
      'Never climb onto an unsafe roof to document damage. Safety comes first.',
    ],
  },
]
