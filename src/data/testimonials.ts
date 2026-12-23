export interface StatItem {
  number: string;
  value: string;
  label: string;
  detail: string;
}

export interface VideoStory {
  id: string;
  number: string;
  badge: string;
  name: string;
  fullName: string;
  role: string;
  kind: "video" | "audio";
  image: string;
  alt: string;
  summary: string;
  duration: string;
}

export interface WrittenTestimonial {
  id: string;
  name: string;
  pathway: string;
  quote: string;
  context: string;
}

export interface CaseStudy {
  id: string;
  number: string;
  badge: string;
  title: string;
  role: string;
  date: string;
  summary: string;
  meta: { label: string; value: string }[];
  criteriaHighlights: string[];
  outcome: string;
}

export const IMPACT_STATS: StatItem[] = [
  {
    number: "01",
    value: "10,000+",
    label: "Professionals Guided",
    detail: "Across pathways and industries",
  },
  {
    number: "02",
    value: "Global",
    label: "Community Members",
    detail: "Network across industries",
  },
  {
    number: "03",
    value: "500+",
    label: "Educational Sessions",
    detail: "Webinars, workshops & Q&As",
  },
  {
    number: "04",
    value: "4",
    label: "Immigration Pathways",
    detail: "EB-1A · O-1A · EB-2 NIW · Mobility",
  },
  {
    number: "05",
    value: "60+",
    label: "Countries Represented",
    detail: "Professionals across regions",
  },
  {
    number: "06",
    value: "120+",
    label: "Resources & Materials",
    detail: "Courses, templates & guides",
  },
];

export const FEATURED_STORIES: VideoStory[] = [
  {
    id: "rohit-21",
    number: "21",
    badge: "EB-1A",
    name: "Rohit",
    fullName: "Rohit",
    role: "Smart Immigrant client",
    kind: "video",
    image: "/images/stories/story-21.jpg",
    alt: "Unedited video recording still of Smart Immigrant client Rohit",
    summary:
      "Unedited client conversation covering evidence framing, peer-review letters, and final merits structure.",
    duration: "3:18",
  },
  {
    id: "anurag-22",
    number: "22",
    badge: "EB-1A",
    name: "Anurag",
    fullName: "Anurag Reddy",
    role: "Smart Immigrant client",
    kind: "video",
    image: "/images/stories/story-22-anurag.jpg",
    alt: "Unedited video recording still of Smart Immigrant client Anurag Reddy",
    summary:
      "How Anurag structured original contributions and judging milestones into a petition-ready EB-1A narrative.",
    duration: "2:44",
  },
  {
    id: "ritambhara-23",
    number: "23",
    badge: "EB-1A",
    name: "Ritambhara",
    fullName: "Ritambhara Jha",
    role: "Smart Immigrant client",
    kind: "video",
    image: "/images/stories/story-23-ritambhara.jpg",
    alt: "Unedited video recording still of Smart Immigrant client Ritambhara Jha",
    summary:
      "Ritambhara walks through building independent press, speaking, and leadership documentation without guesswork.",
    duration: "3:06",
  },
  {
    id: "ankit-24",
    number: "24",
    badge: "EB-1A",
    name: "Ankit",
    fullName: "Ankit Sirmorya",
    role: "Smart Immigrant client",
    kind: "video",
    image: "/images/stories/story-24-ankit.jpg",
    alt: "Unedited video recording still of Smart Immigrant client Ankit Sirmorya",
    summary:
      "Ankit shares his timeline from initial profile gap review to filing a clear, well-evidenced petition.",
    duration: "2:53",
  },
  {
    id: "srinivas-01",
    number: "01",
    badge: "EB-1A",
    name: "Srinivas",
    fullName: "Srinivas",
    role: "Smart Immigrant client",
    kind: "audio",
    image: "/images/stories/story-01-srinivas.jpg",
    alt: "Portrait of Smart Immigrant client Srinivas",
    summary:
      "Audio reflection from an SGC Member detailing how weekly advisor reviews kept his evidence sharp.",
    duration: "4:12",
  },
  {
    id: "mr-02",
    number: "02",
    badge: "EB-1A",
    name: "Mr. Singh",
    fullName: "Mr. Singh",
    role: "Smart Immigrant client",
    kind: "audio",
    image: "/images/stories/story-02-singh.jpg",
    alt: "Portrait of Smart Immigrant client Mr. Singh",
    summary:
      "Unedited SGC Member audio note covering final merits preparation and navigating RFE-free documentation.",
    duration: "3:40",
  },
];

export const COMMUNITY_ROSTER: { name: string; badge: string }[] = [
  { name: "Varadharaj", badge: "EB-1A" },
  { name: "Mounika", badge: "EB-1A" },
  { name: "Paras Kumar Patel", badge: "EB-1A" },
  { name: "Anil Naik", badge: "EB-1A" },
  { name: "Arun", badge: "EB-1A" },
  { name: "Khirod", badge: "EB-1A" },
  { name: "Manoj", badge: "EB-1A" },
  { name: "Roopak Ingole", badge: "EB-1A" },
  { name: "Sasi", badge: "EB-1A" },
  { name: "Sree Sandhya", badge: "EB-1A" },
  { name: "Rahul Kavi", badge: "EB-1A" },
  { name: "Fasihuddin", badge: "EB-1A" },
  { name: "Aindrila Ghorai", badge: "EB-1A" },
  { name: "Vibhu", badge: "EB-1A" },
  { name: "Ankur T", badge: "EB-1A" },
  { name: "Ananya Jha", badge: "EB-1A" },
  { name: "Karthikeyan", badge: "EB-1A" },
  { name: "Bala Subramanyan", badge: "EB-1A" },
  { name: "Tarun Gupta", badge: "EB-1A" },
];

export const WRITTEN_TESTIMONIALS: WrittenTestimonial[] = [
  {
    id: "wt-1",
    name: "Srinivas · SGC Member",
    pathway: "EB-1A",
    quote:
      "The biggest difference was structure. Instead of guessing what USCIS considers strong evidence, every week had clear milestones, honest reviews, and practical documentation frameworks.",
    context: "Shared in the Smart Immigrant community after approval",
  },
  {
    id: "wt-2",
    name: "Ritambhara Jha",
    pathway: "EB-1A",
    quote:
      "Coming from industry without a traditional academic track, I wasn't sure how to articulate my impact. Breaking down each criterion turned years of work into a clear, verifiable story.",
    context: "Unedited community reflection · Tech leadership",
  },
  {
    id: "wt-3",
    name: "Ankit Sirmorya",
    pathway: "EB-1A",
    quote:
      "Having peers who had already gone through filing and weekly Q&As made a stressful process calm and methodical. My documentation package felt cohesive long before we filed.",
    context: "Community milestone note · Software engineering",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "cs-29",
    number: "29",
    badge: "EB-1A – Extraordinary Ability",
    title: "He Could Engineer Solutions. But Could He Engineer an EB-1A Case?",
    role: "Mechanical Engineer",
    date: "December 10, 2026",
    summary:
      "This case study outlines how Alokh, an experienced mechanical engineer, built his EB-1A case by translating years of industry experience, engineering innovations and professional contributions into relevant immigration evidence. Despite having a strong technical background, he needed a clear strategy to demonstrate the significance of his work under the EB-1A criteria. With guidance from Smart Immigrant, he developed a structured petition that ultimately led to EB-1A approval.",
    meta: [
      { label: "Nationality", value: "Indian" },
      { label: "Field", value: "Mechanical Engineering and Advanced Manufacturing" },
    ],
    criteriaHighlights: [
      "Framed proprietary manufacturing innovations as original contributions of major significance",
      "Mapped leadership milestones on cross-functional production initiatives to critical role evidence",
      "Built independent expert validation tying technical impact to broader industry standards",
    ],
    outcome: "Structured petition filed with cohesive evidence narrative leading to EB-1A approval.",
  },
  {
    id: "cs-28",
    number: "28",
    badge: "EB-1A",
    title: "No PhD Nor Academic Career, Just Industry Impact. Could He Qualify for EB-1A?",
    role: "AI and Robotics Engineering Leader",
    date: "December 8, 2026",
    summary:
      "This case study explores how Arjun Mehta, an AI and robotics engineering leader, approached building an EB-1A profile through his industry achievements without a PhD or traditional academic career. Despite having more than 12 years of experience, he initially struggled to understand how his engineering contributions could demonstrate extraordinary ability. His profile assessment focused on technology innovations, leadership responsibilities, professional recognition and contributions to autonomous systems. By identifying potential evidence across seven EB-1A criteria, he developed a structured approach to presenting his professional achievements.",
    meta: [
      { label: "Nationality", value: "Indian" },
      { label: "Previous Immigration Status", value: "H-1B" },
    ],
    criteriaHighlights: [
      "Assessed 12+ years of autonomous systems work across seven potential EB-1A criteria",
      "Translated commercial robotics deployments and patents into verifiable extraordinary ability proof",
      "Replaced academic assumptions with industry-grounded judging, leadership, and impact evidence",
    ],
    outcome: "Comprehensive seven-criteria evidence plan anchored in measurable industry impact.",
  },
  {
    id: "cs-27",
    number: "27",
    badge: "EB-1A",
    title: "How Ratan Built a Strong EB-1A Profile Without a Research Background",
    role: "Product Manager and Entrepreneur",
    date: "December 3, 2026",
    summary:
      "This case study outlines how Ratan, a product manager and entrepreneur working in data science and artificial intelligence, built a strong EB-1A profile without a research background. Although he already had evidence supporting the high salary and critical role criteria, he lacked publications, media recognition and judging experience. Through a focused profile-building strategy, he authored three white papers, documented two patents, secured organic media coverage and developed judging experience. His efforts ultimately led to EB-1A approval.",
    meta: [
      { label: "Nationality", value: "Indian" },
      { label: "Previous Immigration Status", value: "H-1B" },
    ],
    criteriaHighlights: [
      "Started with high salary and critical role evidence while targeting missing recognition pillars",
      "Authored three white papers and documented two patents in applied AI & data science",
      "Secured organic media coverage and verifiable judging assignments prior to filing",
    ],
    outcome: "Achieved EB-1A approval after systematically closing publication, media, and judging gaps.",
  },
  {
    id: "cs-26",
    number: "26",
    badge: "EB-1A (Extraordinary Ability)",
    title: "From COVID-19 Vaccine Compliance to EB-1A Approval – A Healthcare Expert's Journey",
    role: "Healthcare Compliance Expert",
    date: "December 1, 2026",
    summary:
      "This case study outlines how Manish, a healthcare compliance professional, turned his experience in pharmaceutical regulatory compliance and COVID-19 vaccine approvals into a stronger EB-1A profile. Despite having deep industry expertise, he initially struggled to identify how his work could support an EB-1A application, particularly because much of it involved sensitive information. He focused on six EB-1A criteria, developed more than a dozen scholarly papers, secured judging opportunities and organic media coverage, and demonstrated his critical role in vaccine approval and maintenance. By documenting his professional contributions while respecting confidentiality constraints, Manish secured EB-1A approval without an RFE.",
    meta: [
      { label: "Nationality", value: "Indian" },
      { label: "Industry", value: "Healthcare / Pharmaceutical Regulatory Compliance" },
    ],
    criteriaHighlights: [
      "Documented regulated vaccine compliance achievements while respecting strict confidentiality",
      "Developed more than a dozen scholarly papers alongside judging and organic press coverage",
      "Connected regulatory approvals directly to critical role and field-wide significance across six criteria",
    ],
    outcome: "Secured EB-1A approval without an RFE.",
  },
  {
    id: "cs-25",
    number: "25",
    badge: "EB-1A (Extraordinary Ability)",
    title: "From Failed Peer Review Attempts to 40+ Judging Activities: Madhur's EB-1A Success Journey",
    role: "IT Professional – Robotic Process Automation (RPA)",
    date: "November 25, 2026",
    summary:
      "This case study outlines how Madhur, an IT professional working in Robotic Process Automation (RPA) and AI, built his EB-1A profile despite having no previous research publications or success securing peer-review opportunities. Initially struggling to obtain judging assignments, he eventually completed more than 40 judging activities across peer reviews, hackathons and award evaluations. He also authored 10 research papers, established evidence of original contributions and secured organic media coverage. By bringing together six EB-1A criteria and demonstrating the broader significance of his professional achievements, Madhur secured EB-1A approval without an RFE.",
    meta: [
      { label: "Industry", value: "Technology / AI / Automation" },
      { label: "Previous Immigration Status", value: "H-1B" },
    ],
    criteriaHighlights: [
      "Scaled from zero accepted invitations to 40+ judging activities across peer reviews and hackathons",
      "Authored 10 research papers and documented original automation contributions",
      "Combined six complementary EB-1A criteria into a clear final merits argument",
    ],
    outcome: "Secured EB-1A approval without an RFE.",
  },
  {
    id: "cs-24",
    number: "24",
    badge: "EB-1A (Extraordinary Ability)",
    title: "Can Building AI Products Get You an EB-1A Green Card? His Approval Story Says It Can.",
    role: "Product Manager – AI Product Management",
    date: "November 19, 2026",
    summary:
      "This case study outlines how Sukesh, an AI Product Manager at a leading GPU company, pursued EB-1A despite having no traditional research background. After spending more than a decade in the United States, he was still facing uncertainty because his approved EB-2 petition was held back by priority date backlogs. Recognising that his industry experience could offer another route, he explored EB-1A and focused on seven criteria, including judging, media, scholarly articles, awards, original contributions and critical role. With a structured evidence-building strategy and attorney support, Sukesh secured EB-1A approval without an RFE.",
    meta: [
      { label: "Nationality", value: "Indian" },
      { label: "Industry", value: "Technology / Artificial Intelligence" },
    ],
    criteriaHighlights: [
      "Escaped long EB-2 priority date backlogs by building an industry-led EB-1A petition",
      "Strengthened seven criteria spanning judging, media, scholarly articles, awards, and critical role",
      "Coordinated structured evidence preparation with independent attorney review prior to filing",
    ],
    outcome: "Secured EB-1A approval without an RFE.",
  },
];
