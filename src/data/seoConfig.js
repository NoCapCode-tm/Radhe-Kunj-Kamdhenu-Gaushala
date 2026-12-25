import { IMAGE_MANIFEST } from './imageManifest.js';

const resolvedOgAsset =
  IMAGE_MANIFEST['og-share'] || IMAGE_MANIFEST['hero-gauseva'] || '/image/og-share.jpg';

export const SITE_CONFIG = {
  brandName: 'Radhe Kunj Kamdhenu Gaushala',
  shortBrandTop: 'Radhe Kunj',
  shortBrandSub: 'Kamdhenu Gaushala',
  trustSubtitle: 'Kamdhenu Gaushala & Cow Welfare Trust',
  tagline: 'Compassion, guided by devotion.',
  domain: 'https://radhekunjkamdhenugaushala.nocapcode.cloud',
  cname: 'radhekunjkamdhenugaushala.nocapcode.cloud',
  defaultOgImage: `https://radhekunjkamdhenugaushala.nocapcode.cloud${resolvedOgAsset}`,
  hasLiveOgImage: Boolean(IMAGE_MANIFEST['og-share'] || IMAGE_MANIFEST['hero-gauseva']),
  lastUpdated: '2026-12-25',
  locale: 'en_IN',
  language: 'en',
  cin: 'U85500RJ2024NPL096593',
  incorporationDate: '2024-08-10',
  incorporationDisplay: '10 August 2024',
  entityType: 'Not-for-Profit Private Limited Company',
  actReference: 'Registered under Section 8 of the Companies Act, 2013',
  addressLine: 'Nathdwara, Rajsamand District, Rajasthan, India',
  city: 'Nathdwara',
  district: 'Rajsamand District',
  region: 'Rajasthan',
  country: 'India',
  phoneDisplay: '+91 8279211383',
  phoneHref: 'tel:+918279211383',
  email: 'kamdhenugaushala09@gmail.com',
  emailHref: 'mailto:kamdhenugaushala09@gmail.com',
  emergencyHours: 'Mon-Sun: 24/7 Emergency',
  visitingHoursMorning: '7:00–11:00 AM',
  visitingHoursEvening: '4:00–6:30 PM',
  directors: [
    { name: 'Praveen Singh Chouhan', role: 'Director' },
    { name: 'Yashpal Singh Chouhan', role: 'Director' },
  ],
};

export const ROUTE_PATHS = [
  '/',
  '/about',
  '/programs',
  '/gallery',
  '/transparency',
  '/donate',
  '/contact',
  '/privacy',
  '/terms',
  '/refund',
];

export const PAGE_SEO = {
  home: {
    path: '/',
    title: 'Radhe Kunj Kamdhenu Gaushala — Cow Rescue, Shelter & Welfare in Nathdwara, Rajasthan',
    description:
      'Radhe Kunj Kamdhenu Gaushala protects Gau Mata in Nathdwara, Rajsamand District, Rajasthan through 24/7 rescue operations, daily fodder seva, medical treatment, and lifelong shelter.',
    keywords:
      'Radhe Kunj Kamdhenu Gaushala, Gauseva Rajasthan, Cow Welfare Trust Nathdwara, Cow Rescue Rajsamand, Section 8 Gaushala, U85500RJ2024NPL096593, Adopt a Cow India',
    pageType: 'WebPage',
    breadcrumbs: [{ name: 'Home', path: '/' }],
    faqs: [
      {
        question: 'Where is Radhe Kunj Kamdhenu Gaushala located?',
        answer:
          'Radhe Kunj Kamdhenu Gaushala is registered and operates in Nathdwara, Rajsamand District, Rajasthan, India, with a 24/7 emergency cow rescue helpline at +91 8279211383.',
      },
      {
        question: 'Is Radhe Kunj Kamdhenu Gaushala a registered not-for-profit organization?',
        answer:
          'Yes. Radhe Kunj Kamdhenu Gaushala is a Not-for-Profit Private Limited Company incorporated on 10 August 2024 under Section 8 of the Companies Act, 2013 (CIN: U85500RJ2024NPL096593).',
      },
      {
        question: 'How are donations utilized at Radhe Kunj Kamdhenu Gaushala?',
        answer:
          '100% of donations go directly toward cow rescue, shelter, nutritious fodder, and veterinary care, with detailed receipts issued for all contributions above ₹500.',
      },
    ],
  },
  about: {
    path: '/about',
    title: 'About Us — Our Journey of Compassion | Radhe Kunj Kamdhenu Gaushala',
    description:
      'Learn about Radhe Kunj Kamdhenu Gaushala, our Board of Directors Praveen Singh Chouhan and Yashpal Singh Chouhan, and our Section 8 cow welfare sanctuary in Nathdwara, Rajasthan.',
    keywords:
      'About Radhe Kunj Kamdhenu Gaushala, Praveen Singh Chouhan Director, Yashpal Singh Chouhan Director, Nathdwara Cow Sanctuary, Section 8 Animal Welfare Trust',
    pageType: 'AboutPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
    faqs: [
      {
        question: 'Who leads the Board of Directors at Radhe Kunj Kamdhenu Gaushala?',
        answer:
          'The Section 8 company is governed by Directors Praveen Singh Chouhan and Yashpal Singh Chouhan, overseeing rescue dispatch, sanctuary operations, and statutory governance in Rajasthan.',
      },
      {
        question: 'What are the core statutory objectives of the organization?',
        answer:
          'Our objectives cover supporting gaushala operations and animal shelter services, animal protection and welfare programs, community education on animal welfare, and emergency rescue and rehabilitation.',
      },
    ],
  },
  programs: {
    path: '/programs',
    title: 'Our Work & Programs — Rescue, Shelter, Medical & Adoption | Radhe Kunj Kamdhenu Gaushala',
    description:
      'Explore our daily welfare programs in Nathdwara, Rajasthan: Cow Rescue, Cow Shelter & Fodder Seva, Veterinary Medical Treatment, Cow Adoption, and 24/7 Emergency Response.',
    keywords:
      'Cow Rescue Nathdwara, Cow Shelter Rajasthan, Veterinary Care Gaushala, Adopt a Cow Seva, 24/7 Animal Emergency Helpline',
    pageType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Our Work', path: '/programs' },
    ],
    faqs: [
      {
        question: 'How do I report an injured or abandoned cow in distress?',
        answer:
          'Call our 24/7 emergency helpline directly on +91 8279211383 (Mon–Sun) to coordinate immediate rescue dispatch and veterinary assessment.',
      },
      {
        question: 'What does daily seva care include for sheltered cows?',
        answer:
          'Every cow receives fresh green fodder, dry roughage, clean drinking water, weather-protected sheds, regular veterinary inspections, and individualized medical recovery care.',
      },
    ],
  },
  gallery: {
    path: '/gallery',
    title: 'Sanctuary Gallery — Care, Protection & Dignity | Radhe Kunj Kamdhenu Gaushala',
    description:
      'View sanctuary life at Radhe Kunj Kamdhenu Gaushala in Nathdwara, Rajasthan: daily fodder seva, medical rehabilitation, tranquil shelter bays, and caregiver compassion.',
    keywords:
      'Radhe Kunj Gaushala Gallery, Nathdwara Cow Sanctuary Photos, Gauseva Rajasthan Images, Rescued Cows Care',
    pageType: 'CollectionPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Gallery', path: '/gallery' },
    ],
    faqs: [
      {
        question: 'Can families and devotees visit Radhe Kunj Kamdhenu Gaushala in person?',
        answer:
          'Yes. Families, devotees, and volunteers are welcome to visit our Nathdwara sanctuary during morning (7:00–11:00 AM) and evening (4:00–6:30 PM) seva hours.',
      },
    ],
  },
  transparency: {
    path: '/transparency',
    title: 'Transparency & Legal Documentation — CIN U85500RJ2024NPL096593 | Radhe Kunj',
    description:
      'Verify official registration details, Section 8 MCA compliance (CIN: U85500RJ2024NPL096593), Board of Directors, 80G/CSR status, ROC filings, and financial transparency commitments.',
    keywords:
      'U85500RJ2024NPL096593, Radhe Kunj MCA Verification, Section 8 Gaushala Compliance, 80G Certificate Status, CSR Eligibility, NGO Transparency Rajasthan',
    pageType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Transparency & Legal', path: '/transparency' },
    ],
    faqs: [
      {
        question: 'How can donors verify Radhe Kunj Kamdhenu Gaushala legally?',
        answer:
          'Stakeholders can verify CIN U85500RJ2024NPL096593 on the Ministry of Corporate Affairs (MCA) portal or visit our registered office in Nathdwara, Rajsamand District, Rajasthan.',
      },
      {
        question: 'What is the current status of 80G and CSR certifications?',
        answer:
          'MCA Registration is Active and ROC Annual Filings are Up to Date. The 80G Certificate application is currently in process, and CSR Compliance eligibility is under review.',
      },
      {
        question: 'Do contributors receive official receipts for donations?',
        answer:
          'Yes. Detailed receipts are issued for all contributions above ₹500, and 100% of funds support animal care, shelter, and welfare programs.',
      },
    ],
  },
  donate: {
    path: '/donate',
    title: 'Donate & Sponsor Seva — Feed, Medical Care & Cow Adoption | Radhe Kunj',
    description:
      'Support Gau Mata with transparent seva campaigns: sponsor daily nutritious fodder, fund veterinary medicines and dressings, or adopt a cow at Radhe Kunj Kamdhenu Gaushala.',
    keywords:
      'Donate Radhe Kunj Kamdhenu Gaushala, Sponsor Cow Fodder Rajasthan, Fund Cow Medical Treatment, Cow Adoption Nathdwara',
    pageType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Donate & Seva', path: '/donate' },
    ],
    faqs: [
      {
        question: 'Are 80G tax-exemption certificates currently issued automatically?',
        answer:
          'Our 80G Certificate application is presently in process. All contributions above ₹500 receive detailed official receipts with full Section 8 registration transparency.',
      },
      {
        question: 'How do I coordinate an in-kind fodder or medical supply contribution?',
        answer:
          'Reach our Nathdwara sanctuary coordinators directly on +91 8279211383 or email kamdhenugaushala09@gmail.com to schedule fodder drops or direct veterinary sponsorship.',
      },
    ],
  },
  contact: {
    path: '/contact',
    title: 'Contact & Visit Us — 24/7 Emergency Helpline | Radhe Kunj Kamdhenu Gaushala',
    description:
      'Reach Radhe Kunj Kamdhenu Gaushala in Nathdwara, Rajsamand District, Rajasthan. 24/7 Emergency Cow Rescue at +91 8279211383 or email kamdhenugaushala09@gmail.com.',
    keywords:
      'Contact Radhe Kunj Kamdhenu Gaushala, Nathdwara Gaushala Phone Number, +91 8279211383, kamdhenugaushala09@gmail.com, Visit Rajsamand Cow Sanctuary',
    pageType: 'ContactPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
    faqs: [
      {
        question: 'What is the emergency rescue response availability?',
        answer:
          'Our rescue line (+91 8279211383) is active Mon–Sun, 24/7 for injured, abandoned, or distressed cows in and around Nathdwara and Rajsamand District.',
      },
      {
        question: 'How can I request incorporation or compliance documents?',
        answer:
          'Email kamdhenugaushala09@gmail.com or submit a document request through our Contact form for urgent verification records.',
      },
    ],
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy — Radhe Kunj Kamdhenu Gaushala',
    description:
      'Privacy Policy governing donor, visitor, volunteer, and rescue-caller information handled by Radhe Kunj Kamdhenu Gaushala (CIN: U85500RJ2024NPL096593).',
    keywords: 'Radhe Kunj Kamdhenu Gaushala Privacy Policy, Donor Data Protection',
    pageType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy' },
    ],
    faqs: [],
  },
  terms: {
    path: '/terms',
    title: 'Terms of Service — Radhe Kunj Kamdhenu Gaushala',
    description:
      'Terms of Service and sanctuary visit guidelines for Radhe Kunj Kamdhenu Gaushala, a Section 8 not-for-profit company in Nathdwara, Rajasthan.',
    keywords: 'Radhe Kunj Kamdhenu Gaushala Terms of Service, Sanctuary Visit Rules',
    pageType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms of Service', path: '/terms' },
    ],
    faqs: [],
  },
  refund: {
    path: '/refund',
    title: 'Donation & Refund Policy — Radhe Kunj Kamdhenu Gaushala',
    description:
      'Transparent contribution, receipt issuance (₹500+), and refund / erroneous transaction resolution policy for Radhe Kunj Kamdhenu Gaushala.',
    keywords: 'Radhe Kunj Kamdhenu Gaushala Refund Policy, Donation Receipt Policy',
    pageType: 'WebPage',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Refund Policy', path: '/refund' },
    ],
    faqs: [],
  },
  notFound: {
    path: '/404',
    title: '404 — Page Not Found | Radhe Kunj Kamdhenu Gaushala',
    description:
      'The requested page could not be found. Explore Radhe Kunj Kamdhenu Gaushala programs, transparency records, gallery, or contact our 24/7 helpline.',
    keywords: 'Radhe Kunj Kamdhenu Gaushala 404',
    pageType: 'WebPage',
    noindex: true,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Not Found', path: '/404' },
    ],
    faqs: [],
  },
};
