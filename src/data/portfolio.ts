export interface ServiceItem {
  id: string;
  number: string;
  category: 'social' | 'ads' | 'content' | 'pinterest' | 'x';
  title: string;
  accentWord: string;
  shortDesc: string;
  tagline: string;
  offers: string[];
  selectValue: string;
}

export interface HighlightMetric {
  value: string;
  label: string;
}

export interface WhyItem {
  id: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TimelineEntry {
  title: string;
  meta: string;
  bullets?: string[];
}

// Configure Formspree endpoint before publishing to enable direct serverless form delivery.
// Leave empty to automatically fall back to a pre-filled mailto: link.
export const FORMSPREE_ENDPOINT = '';

// Add your live profile URLs here when ready.
export const SOCIAL_LINKS = {
  whatsapp: 'https://wa.me/8801953327957',
  email: 'mailto:salmanrazmi.official@gmail.com',
  facebook: '',
  linkedin: '',
  x: '',
};

export const PROFILE = {
  name: 'Shaikh Salman Razmi',
  roleLine: 'Social Media Marketing Expert · Meta Ads Specialist · Content Creator',
  location: 'Rupsha, Khulna, Bangladesh',
  shortLocation: 'Khulna, Bangladesh',
  email: 'salmanrazmi.official@gmail.com',
  phoneDisplay: '01953327957',
  phoneHref: 'tel:+8801953327957',
  availability: 'Available for freelance & remote work worldwide',
  heroLede:
    'A Digital Marketing Specialist from Khulna, Bangladesh, with 2+ years of experience in social media marketing, Meta Ads management, and content creation. Helping businesses grow online visibility, reach the right audience, and generate quality leads.',
  bioParagraphs: [
    'I’m Shaikh Salman Razmi, a passionate Digital Marketing Specialist based in Rupsha, Khulna, Bangladesh. Since starting my professional journey in 2023, I have gained experience in social media marketing, digital marketing, content creation, and Meta Ads management.',
    'I help businesses grow their online presence through effective marketing strategies, engaging content, and targeted advertising. My goal is to build brand awareness, increase audience engagement, improve online visibility, and generate potential customers.',
    'I’m creative, adaptable, and always eager to learn new digital marketing trends and improve my skills. I’m committed to delivering meaningful results and building long-term relationships. I’m open to freelance projects, remote opportunities, and collaborations with businesses worldwide.',
  ],
  mission:
    'To help businesses build a stronger digital presence through creative marketing, strategic planning, and audience-focused advertising — developing marketing solutions that support long-term business growth.',
  skills: [
    'Social Media Marketing',
    'Meta Ads Management',
    'Content Strategy',
    'Audience Research',
    'Brand Awareness',
    'Community Management',
    'Reel Editing',
    'Analytics & Reporting',
  ],
};

export const HIGHLIGHTS: HighlightMetric[] = [
  { value: '2+', label: 'Years of Experience' },
  { value: '5', label: 'Core Service Areas' },
  { value: '2023', label: 'Started Journey' },
  { value: 'Global', label: 'Remote Availability' },
];

export const PLATFORMS: string[] = [
  'Meta Ads',
  'Facebook Marketing',
  'Instagram Marketing',
  'Pinterest Marketing',
  'X (Twitter) Marketing',
  'LinkedIn Networking',
  'Content Creation',
  'Lead Generation',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'service-1',
    number: '01',
    category: 'social',
    title: 'Social Media Marketing',
    accentWord: '(SMM)',
    shortDesc:
      'Build your brand, grow your audience and improve social media engagement across Facebook and Instagram.',
    tagline:
      'Build your brand, grow your audience, and improve social media engagement. I help businesses establish a professional online presence, connect with their audiences, and develop effective social media growth strategies.',
    selectValue: 'Social Media Marketing (SMM)',
    offers: [
      'Facebook Page Management',
      'Instagram Account Management',
      'Social Media Strategy Development',
      'Social Media Content Planning',
      'Social Media Calendar Creation',
      'Social Media Growth Strategy',
      'Audience Engagement',
      'Community Management',
      'Social Media Optimization (SMO)',
      'Brand Awareness Campaigns',
    ],
  },
  {
    id: 'service-2',
    number: '02',
    category: 'ads',
    title: 'Meta Ads &',
    accentWord: 'Paid Advertising',
    shortDesc:
      'Targeted Facebook and Instagram ad campaigns that reach the right audience and generate quality leads.',
    tagline:
      'Reach potential customers through targeted Facebook and Instagram advertising. I create, manage and optimize paid campaigns focused on relevant audiences, lead generation, traffic, sales and conversions.',
    selectValue: 'Meta Ads & Paid Advertising',
    offers: [
      'Facebook Ads Campaign Management',
      'Instagram Ads Campaign Management',
      'Meta Ads Management',
      'Lead Generation Campaigns',
      'Sales and Conversion Campaigns',
      'Website Traffic Campaigns',
      'Retargeting Campaigns',
      'Audience Research and Targeting',
      'Ad Budget Optimization',
      'A/B Testing',
    ],
  },
  {
    id: 'service-3',
    number: '03',
    category: 'content',
    title: 'Content Creation',
    accentWord: '& Management',
    shortDesc:
      'Engaging posts, carousels, reels, captions and hashtag research that capture attention and drive action.',
    tagline:
      'Create engaging, attractive, and valuable content for your brand. I design and manage content that communicates your brand message, captures audience attention and supports your marketing objectives.',
    selectValue: 'Content Creation & Management',
    offers: [
      'Social Media Post Design',
      'Instagram Carousel Design',
      'Facebook Post Design',
      'Reels Creation',
      'Short-Form Video Editing',
      'Caption Writing',
      'Hashtag Research',
      'Content Copywriting',
      'Content Scheduling',
      'Creative Content Strategy',
    ],
  },
  {
    id: 'service-4',
    number: '04',
    category: 'pinterest',
    title: 'Pinterest',
    accentWord: 'Marketing',
    shortDesc:
      'Account setup, pin design, organic growth and Pinterest Ads to drive relevant traffic to your brand.',
    tagline:
      'Improve your Pinterest presence and attract relevant audiences. I help brands improve account visibility, organize content, create attractive pins and drive relevant traffic through organic and paid strategies.',
    selectValue: 'Pinterest Marketing',
    offers: [
      'Pinterest Account Setup and Management',
      'Pinterest Pin Design and Creation',
      'Pinterest Organic Growth',
      'Pinterest Traffic Generation',
      'Pinterest Board Optimization',
      'Pinterest Ads Management',
      'Pinterest Content Scheduling',
    ],
  },
  {
    id: 'service-5',
    number: '05',
    category: 'x',
    title: 'Twitter (X)',
    accentWord: 'Marketing',
    shortDesc:
      'Profile optimization, thread writing, community management and X Ads to strengthen your brand identity.',
    tagline:
      'Strengthen your brand identity and build meaningful audience engagement. I help businesses establish their brand identity, create engaging content, grow audiences and build stronger community relationships.',
    selectValue: 'Twitter (X) Marketing',
    offers: [
      'Twitter (X) Account Setup and Management',
      'X Profile Optimization',
      'X Organic Growth and Engagement',
      'X Content Creation and Thread Writing',
      'X Community Management',
      'X Brand Awareness Marketing',
      'X Lead Generation',
      'X Ads Campaign Management',
    ],
  },
];

export const WHY_WORK_WITH_ME: WhyItem[] = [
  {
    id: 'data',
    title: 'Data-Driven Strategy',
    description: 'Every decision backed by audience research, insights and measurable goals.',
  },
  {
    id: 'targeting',
    title: 'Precision Targeting',
    description: 'Reach the right audience with researched demographics, interests and behaviors.',
  },
  {
    id: 'creative',
    title: 'Creative Content',
    description: 'Scroll-stopping visuals, carousels, reels and copy written for engagement.',
  },
  {
    id: 'roi',
    title: 'ROI-Focused Ads',
    description: 'Budget-optimized Meta campaigns designed around leads, traffic and conversions.',
  },
  {
    id: 'reporting',
    title: 'Transparent Reporting',
    description: 'Clear updates on performance, spend and results — no guesswork, ever.',
  },
  {
    id: 'growth',
    title: 'Growth Mindset',
    description: 'Continuous testing, A/B experiments and optimization for compounding results.',
  },
  {
    id: 'learning',
    title: 'Always Learning',
    description: 'Up to date with the latest platform changes, formats and algorithm shifts.',
  },
  {
    id: 'partnership',
    title: 'Genuine Partnership',
    description: 'Long-term relationships built on trust, responsiveness and real business impact.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover & Research',
    description:
      'We discuss your goals, audience and challenges. I research your market, competitors and opportunities to find your edge.',
  },
  {
    number: '02',
    title: 'Strategize & Create',
    description:
      'I build your content calendar, ad strategy and creative plan — aligned with your brand voice and business objectives.',
  },
  {
    number: '03',
    title: 'Launch & Optimize',
    description:
      'Campaigns go live with continuous monitoring, A/B testing and reporting to maximize results and return on ad spend.',
  },
];

export const EXPERIENCE: TimelineEntry[] = [
  {
    title: 'Digital Marketing Specialist',
    meta: '2023 – Present · ~2 years of experience',
    bullets: [
      'Social Media Marketing and Management',
      'Facebook and Instagram Marketing',
      'Meta Ads Campaign Management',
      'Digital Marketing Strategy',
      'Audience Research and Targeting',
      'Content Planning and Management',
      'Brand Awareness and Audience Engagement',
    ],
  },
];

export const EDUCATION: TimelineEntry[] = [
  {
    title: 'Master of Business Administration (MBA)',
    meta: 'Management · National University, Bangladesh',
  },
  {
    title: 'Bachelor of Business Studies (BBS)',
    meta: 'Marketing · National University, Bangladesh',
  },
  {
    title: 'Higher Secondary Certificate (HSC)',
    meta: 'Rupsha Degree College',
  },
  {
    title: 'Secondary School Certificate (SSC)',
    meta: 'Gazi Memorial Secondary School',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Who do you work with?',
    answer:
      "Startups, small businesses, entrepreneurs and established brands — in Bangladesh and worldwide. I'm open to freelance projects, remote opportunities and long-term collaborations.",
  },
  {
    id: 'faq-2',
    question: 'How do Meta Ads campaigns start?',
    answer:
      'We begin with a discovery call to define goals, audience and budget. I then research audiences, build your campaign structure and creatives, launch, and continuously optimize based on performance data.',
  },
  {
    id: 'faq-3',
    question: 'Do you create the content as well?',
    answer:
      'Yes. Post designs, carousels, reels, captions, hashtag research and scheduling are all part of my content creation service — aligned with your brand voice and goals.',
  },
  {
    id: 'faq-4',
    question: 'Can we work remotely?',
    answer:
      'Absolutely. I work with clients worldwide via WhatsApp, email, Google Meet and Trello/ClickUp — wherever you are, I can support your digital marketing needs.',
  },
];

export const CONTACT_SERVICES = [
  'Social Media Marketing (SMM)',
  'Meta Ads & Paid Advertising',
  'Content Creation & Management',
  'Pinterest Marketing',
  'Twitter (X) Marketing',
  'Complete Digital Marketing Strategy',
  'Other / Not sure yet',
];
