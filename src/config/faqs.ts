

export type FaqItem = {
  id: string
  question: string
  answer: string
  category?: string
}

export const faqs: FaqItem[] = [
  {
    id: 'repair-vs-replacement',
    question: 'How do I know if I need a repair or a full replacement?',
    answer:
      'A thorough inspection is the most reliable way to understand the condition of your roof. Factors often include the age of the system, the extent of damage, and how the materials are performing. We can walk through what we observe and discuss options so you can make an informed decision. Local building codes and manufacturer guidelines also play a role.',
    category: 'Planning',
  },
  {
    id: 'active-leak',
    question: 'What should I do if I have an active leak?',
    answer:
      'Prioritize safety. Avoid climbing on a wet or damaged roof. If it is safe to do so, move belongings away from the affected area and contain water with buckets or towels. Document what you can from a safe vantage point. Contact a roofing professional promptly so the source can be assessed. Do not rely on temporary patches as a long-term solution.',
    category: 'Emergency',
  },
  {
    id: 'inspection',
    question: 'What happens during a roof inspection?',
    answer:
      'An inspection typically includes a review of the roof surface, flashing, penetrations, drainage, and visible attic or underside conditions where accessible. The goal is to identify wear, damage, or conditions that may need attention. You should receive a clear explanation of findings. Exact scope can vary by property and request.',
    category: 'Process',
  },
  {
    id: 'estimate-prep',
    question: 'How can I prepare for an estimate?',
    answer:
      'Gather any previous repair records, photos of concerns, and notes about when issues began. Know your approximate property address and preferred contact method. If you have questions about materials or timeline, write them down. Being present or available by phone helps the conversation stay efficient.',
    category: 'Planning',
  },
  {
    id: 'materials',
    question: 'What roofing materials are commonly used?',
    answer:
      'Common residential options in many U.S. markets include asphalt shingles, metal panels or shingles, tile, and various low-slope systems. Each has different appearance, weight, maintenance, and cost characteristics. Availability and suitability depend on your structure, climate, local codes, and budget. We can discuss options that fit your situation once we understand the project.',
    category: 'Materials',
  },
  {
    id: 'duration',
    question: 'How long does a typical roofing project take?',
    answer:
      'Duration depends on roof size, complexity, weather, material lead times, and the scope of work. A straightforward residential re-roof may take a few days of active work; larger or more complex projects take longer. We discuss realistic timelines during the planning stage rather than promising fixed turnaround times.',
    category: 'Process',
  },
  {
    id: 'home-during-work',
    question: 'Do I need to be home while work is underway?',
    answer:
      'It depends on the project and access needs. Many exterior roofing jobs can proceed with limited interior disruption, but you may need to be available for decisions, access, or final walkthrough. We coordinate expectations before work begins so you know what to plan for.',
    category: 'Process',
  },
  {
    id: 'insurance',
    question: 'Will my insurance cover roof damage?',
    answer:
      'Coverage depends entirely on your policy, the cause of damage, and your insurer’s determination. Roofing contractors are not insurance adjusters or agents. We can document conditions we observe and provide estimates for the work you request. Questions about claim approval or coverage amounts should be directed to your insurance carrier.',
    category: 'Insurance',
  },
  {
    id: 'permits',
    question: 'Are permits and inspections required?',
    answer:
      'Many jurisdictions require permits for roofing work and may schedule inspections. Requirements vary by city and county. We follow applicable local processes for projects we perform and can help explain what to expect. Always verify current rules with your local building department if you are managing the project yourself.',
    category: 'Process',
  },
  {
    id: 'warranties',
    question: 'What should I know about warranties?',
    answer:
      'Roofing projects may involve manufacturer material warranties and workmanship warranties from the installer. Terms, duration, and conditions differ. We explain the warranty documents that apply to your specific project once materials and scope are confirmed. Read all warranty language carefully and keep records.',
    category: 'Planning',
  },
]

export const faqCategories = ['All', 'Planning', 'Process', 'Materials', 'Emergency', 'Insurance']
