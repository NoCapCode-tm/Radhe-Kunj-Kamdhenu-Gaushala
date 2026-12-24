export const HEADER_NAV_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Our Seva', to: '/programs' },
  { label: 'Donate', to: '/donate' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Transparency', to: '/transparency' },
];

export const SEVA_CARDS = [
  {
    id: 'rescue',
    imageBase: 'seva-rescue',
    alt: 'Gentle brown Indian cow sheltered at Radhe Kunj Kamdhenu Gaushala after rescue and rehabilitation',
    title: 'Rescue & Rehabilitation',
    description: 'A safe refuge for abandoned, injured and elderly cows.',
    to: '/programs#cow-rescue',
    objectPosition: 'center 25%',
  },
  {
    id: 'fodder',
    imageBase: 'seva-fodder',
    alt: 'Young rescued calf nourished daily with clean water and fresh fodder at the gaushala',
    title: 'Daily Fodder Seva',
    description: 'Fresh green fodder, dry feed and clean water, every day.',
    to: '/programs#cow-shelter',
    objectPosition: 'center 30%',
  },
  {
    id: 'medical',
    imageBase: 'seva-medical',
    alt: 'Veterinary caregiver gently examining an Indian cow during medical care rounds',
    title: 'Medical Care',
    description: 'Regular check-ups, medicines and urgent veterinary attention.',
    to: '/programs#medical',
    objectPosition: 'center 20%',
  },
  {
    id: 'shelter',
    imageBase: 'seva-shelter',
    alt: 'Aerial view of clean green-roofed shelter sheds and spacious open sanctuary enclosures in Rajasthan',
    title: 'Lifelong Shelter',
    description: 'A clean, peaceful home where every cow is treated with dignity.',
    to: '/programs#adoption',
    objectPosition: 'center center',
  },
];

export const IMPACT_STATS = [
  { value: 450, suffix: '+', label: 'Cows sheltered' },
  { value: 1200, suffix: '', label: 'Meals served daily' },
  { value: 2800, suffix: '+', label: 'Medical treatments' },
];

export const COMPASSION_TIMELINE = [
  {
    marker: 'Roots',
    title: 'A humble shelter begins',
    description: 'Founded with a quiet promise to protect abandoned and distressed cows.',
  },
  {
    marker: 'Aug 2024',
    title: 'Section 8 incorporation',
    description: 'Registered on 10 August 2024 under CIN U85500RJ2024NPL096593 in Rajasthan.',
  },
  {
    marker: '24/7 Care',
    title: 'Medical & rescue seva',
    description: 'Dedicated emergency helpline, veterinary care, and recovery sheds established.',
  },
  {
    marker: 'Today',
    title: '450+ lives in our care',
    description: 'A peaceful Nathdwara sanctuary sustained by compassion and open governance.',
  },
];

export const SEVA_CAMPAIGNS = [
  {
    id: 'sponsor-feed',
    imageBase: 'campaign-feed',
    alt: 'Caregiver walking peacefully among the cow herd during morning fodder seva',
    title: 'Sponsor Daily Feed',
    description: 'One day of nutritious fodder for the herd.',
    suggestedAmount: '₹2,100',
    cadence: 'Daily Herd Feed',
    to: '/donate?campaign=sponsor-feed',
    objectPosition: 'center 22%',
  },
  {
    id: 'medical-care',
    imageBase: 'campaign-medical',
    alt: 'Doctor and veterinary assistant providing calm medical care to a sheltered cow',
    title: 'Provide Medical Care',
    description: "Medicines, dressings and a doctor's visit.",
    suggestedAmount: '₹1,500',
    cadence: 'Treatment Kit',
    to: '/donate?campaign=medical-care',
    objectPosition: 'center 20%',
  },
  {
    id: 'adopt-cow',
    imageBase: 'campaign-adopt',
    alt: 'Caregiver embracing a peaceful calf at Radhe Kunj Kamdhenu Gaushala',
    title: 'Adopt a Cow',
    description: "Support one cow's care, nourishment and shelter.",
    suggestedAmount: '₹3,100',
    cadence: 'Monthly Gau Seva',
    to: '/donate?campaign=adopt-cow',
    objectPosition: 'center 18%',
  },
];

export const PROGRAM_DETAILS = [
  {
    id: 'cow-rescue',
    index: '01',
    title: 'Cow Rescue',
    subtitle: 'Distress retrieval across Rajsamand & surrounding belts',
    description:
      'Abandoned, injured, and road-distressed cattle face severe danger without rapid intervention. Our trained rescue responders travel safely with low-stress loading protocols to bring vulnerable cows and calves directly to the Nathdwara sanctuary.',
    highlights: [
      'Low-stress rescue transport and field stabilization',
      'Coordinated intake logging for injured and stray cattle',
      'Immediate quarantine and comfort bedding on arrival',
    ],
    imageBase: 'seva-rescue',
  },
  {
    id: 'cow-shelter',
    index: '02',
    title: 'Cow Shelter & Daily Fodder',
    subtitle: 'Lifelong sanctuary, shade & balanced nourishment',
    description:
      'Every cow housed at Radhe Kunj lives free from neglect in spacious, well-ventilated shelter bays. Dedicated caretakers serve fresh green fodder, dry roughage, mineral supplements, and cool clean water across morning and evening feeding cycles.',
    highlights: [
      '1,200+ daily nourishment servings prepared systematically',
      'Weather-protected sheds with dry, sanitized flooring',
      'Separate calm zones for elderly cattle, nursing mothers, and calves',
    ],
    imageBase: 'seva-fodder',
  },
  {
    id: 'medical',
    index: '03',
    title: 'Medical Treatment',
    subtitle: 'Preventive health & surgical recovery bays',
    description:
      'Many rescued cows arrive with deep wounds, fractures, malnutrition, or neglected infections. Our medical wing tracks every individual chart with daily wound dressings, diagnostics, medicines, and quiet post-treatment observation.',
    highlights: [
      '2,800+ medical interventions and follow-up treatments delivered',
      'Routine deworming, hoof care, and seasonal preventive check-ups',
      'Individual recovery diets tailored to injured and recovering cattle',
    ],
    imageBase: 'seva-medical',
  },
  {
    id: 'adoption',
    index: '04',
    title: 'Cow Adoption',
    subtitle: 'Direct sponsorship of nourishment & sanctuary life',
    description:
      'Symbolic Gau Mata adoption connects compassionate families and devotees directly with the lifelong care of a resident cow—sustaining her monthly green fodder, shelter hygiene, and veterinary oversight.',
    highlights: [
      'Sponsor monthly, quarterly, or annual nourishment & care',
      'Direct sanctuary visits to meet the herd in Nathdwara',
      'Official detailed receipts provided for contributions above ₹500',
    ],
    imageBase: 'campaign-adopt',
  },
  {
    id: 'emergency',
    index: '05',
    title: 'Emergency Response',
    subtitle: 'Mon–Sun · 24/7 Urgent Dispatch Helpline',
    description:
      'Accidents and acute distress rarely follow office hours. Our emergency response line remains open 24 hours a day, 7 days a week at +91 8279211383 to mobilize rapid assessment and field care.',
    highlights: [
      'Direct telephone coordination on +91 8279211383 (24/7)',
      'On-spot pain management and trauma triage before transport',
      'Community awareness guidance for compassionate bystanders',
    ],
    imageBase: 'seva-shelter',
  },
];

export const TRANSPARENCY_DATA = {
  legalDetails: [
    {
      label: 'Organization Name',
      value: 'Radhe Kunj Kamdhenu Gaushala',
      note: null,
    },
    {
      label: 'Corporate Identification Number (CIN)',
      value: 'U85500RJ2024NPL096593',
      note: 'This CIN can be verified through the Ministry of Corporate Affairs (MCA) portal.',
    },
    {
      label: 'Date of Incorporation',
      value: '10 August 2024',
      note: null,
    },
    {
      label: 'Registered Office Address',
      value: 'Nathdwara, Rajsamand District, Rajasthan, India',
      note: null,
    },
    {
      label: 'Entity Type',
      value: 'Not-for-Profit Private Limited Company',
      note: 'Registered under Section 8 of the Companies Act, 2013',
    },
    {
      label: 'Board of Directors',
      value: 'Praveen Singh Chouhan - Director · Yashpal Singh Chouhan - Director',
      note: null,
    },
  ],
  objectives: [
    'Supporting gaushala operations and animal shelter services',
    'Animal protection and welfare programs',
    'Community education on animal welfare',
    'Emergency rescue and rehabilitation services',
  ],
  certifications: [
    {
      id: 'registration',
      title: 'MCA Registration',
      subtitle: 'Registered with Ministry of Corporate Affairs',
      status: 'Active',
      tone: 'active',
    },
    {
      id: '80g',
      title: '80G Certificate',
      subtitle: 'Tax exemption certification',
      status: 'Application in Process',
      tone: 'pending',
    },
    {
      id: 'csr',
      title: 'CSR Compliance',
      subtitle: 'Corporate Social Responsibility eligibility',
      status: 'Under Review',
      tone: 'pending',
    },
    {
      id: 'reports',
      title: 'Annual Filings',
      subtitle: 'Statutory compliance with ROC',
      status: 'Up to Date',
      tone: 'active',
    },
    {
      id: 'audit',
      title: 'Audit Reports',
      subtitle: 'Independent audit & statutory statements as operations scale',
      status: 'Scheduled',
      tone: 'neutral',
    },
  ],
  donationUsage: [
    '100% of donations go toward animal care, shelter, and welfare programs',
    'Detailed receipts provided for all contributions above ₹500',
    'Quarterly financial summaries (as operations scale)',
    'Independent audit reports (when legally mandated)',
  ],
  plannedReporting: [
    'Annual Financial Statements',
    'Audited Reports (as per statutory requirements)',
    'Impact Assessment Reports',
    'Donor Acknowledgment Reports',
  ],
  commitments: [
    {
      title: 'Honesty',
      description: 'We will never misrepresent our work, impact, or financial status.',
    },
    {
      title: 'Accountability',
      description: 'We are accountable to donors, beneficiaries, and regulatory authorities.',
    },
    {
      title: 'Legal Compliance',
      description:
        'We strictly comply with all applicable laws, regulations, and reporting requirements.',
    },
    {
      title: 'Continuous Improvement',
      description: 'We continuously improve our policies, reporting, and governance practices.',
    },
  ],
};

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    category: 'Sanctuary & Shelter',
    imageBase: 'hero-gauseva',
    title: 'Golden Hour at Nathdwara Sanctuary',
    caption: 'Calm evening grazing pasture overlooking the Aravalli horizon in Rajasthan.',
    aspectRatio: '4 / 3',
  },
  {
    id: 'gal-2',
    category: 'Rescue & Care',
    imageBase: 'seva-rescue',
    title: 'Calm Recovery After Rescue',
    caption: 'Gentle acclimatization and peaceful shelter for rescued cows.',
    aspectRatio: '4 / 3',
  },
  {
    id: 'gal-3',
    category: 'Fodder Seva',
    imageBase: 'seva-fodder',
    title: 'Morning Nourishment for Calves',
    caption: 'Clean drinking water and soft green fodder dedicated to growing calves.',
    aspectRatio: '4 / 3',
  },
  {
    id: 'gal-4',
    category: 'Medical Care',
    imageBase: 'seva-medical',
    title: 'Compassionate Veterinary Rounds',
    caption: 'Routine check-ups, dressing changes, and quiet reassurance by veterinary caregivers.',
    aspectRatio: '4 / 3',
  },
  {
    id: 'gal-5',
    category: 'Sanctuary & Shelter',
    imageBase: 'seva-shelter',
    title: 'Protected Shelter Bays',
    caption: 'Structured shade sheds protecting hundreds of cows from sun and monsoon rains.',
    aspectRatio: '4 / 3',
  },
  {
    id: 'gal-6',
    category: 'Community & Devotees',
    imageBase: 'impact-caregiver',
    title: 'Served Like Family',
    caption: 'Daily interaction and compassionate care inside the sanctuary enclosure.',
    aspectRatio: '4 / 3',
  },
  {
    id: 'gal-7',
    category: 'Community & Devotees',
    imageBase: 'journey-director',
    title: 'Devotion in Action',
    caption: 'Hands-on stewardship fostering trust between caretakers and rescued cattle.',
    aspectRatio: '4 / 3',
  },
  {
    id: 'gal-8',
    category: 'Fodder Seva',
    imageBase: 'campaign-feed',
    title: 'Herd Morning Gathering',
    caption: 'Coordinated morning feeding routine across the main pasture.',
    aspectRatio: '4 / 3',
  },
];

export const FOOTER_COLUMNS = {
  quickLinks: [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Our Work', to: '/programs' },
    { label: 'Gallery', to: '/gallery' },
    { label: 'Transparency', to: '/transparency' },
  ],
  programs: [
    { label: 'Cow Rescue', to: '/programs#cow-rescue' },
    { label: 'Cow Shelter', to: '/programs#cow-shelter' },
    { label: 'Medical Treatment', to: '/programs#medical' },
    { label: 'Adoption', to: '/programs#adoption' },
    { label: 'Emergency Response', to: '/programs#emergency' },
  ],
  certifications: [
    { label: 'NGO Registration', to: '/transparency#registration' },
    { label: '80G Certificate', to: '/transparency#80g' },
    { label: 'CSR Compliance', to: '/transparency#csr' },
    { label: 'Annual Reports', to: '/transparency#reports' },
    { label: 'Audit Reports', to: '/transparency#audit' },
  ],
};
