export type ActiveTab = 'home' | 'programs' | 'faculty' | 'admissions' | 'admin';

export type CourseCategory = 'Language' | 'Computer' | 'Academic';

export type InquiryStatus = 'Pending' | 'Followed-up' | 'Enrolled' | 'Archived';

export interface Course {
  id: string;
  name: string;
  category: CourseCategory;
  duration: string;
  timings: string[];
  instructor: string;
  syllabus: string[];
  highlights: string[];
  feeInfo: string;
  image: string;
}

export interface Faculty {
  id: string;
  name: string;
  role: string;
  credentials: string;
  experience: string;
  specialty: string;
  bio: string;
  quote: string;
  avatar: string;
}

export interface Inquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  course: string;
  timing: string;
  education: string;
  notes: string;
  status: InquiryStatus;
  date: string;
  counselorNotes?: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface AdmissionsFormData {
  name: string;
  phone: string;
  email: string;
  course: string;
  timing: string;
  education: string;
  notes: string;
}

export const COURSES: Course[] = [
  {
    id: 'eps-topik',
    name: 'EPS-TOPIK Korean Language',
    category: 'Language',
    duration: '4 Months (Intensive)',
    timings: ['06:00 AM - 07:30 AM', '11:00 AM - 12:30 PM', '05:00 PM - 06:30 PM'],
    instructor: 'Mr. Min-jun Kim & Team',
    syllabus: [
      'Hangul alphabet and core phonetics',
      'EPS TOPIK standard textbook chapters 1-60',
      'Grammar and sentence structuring',
      'Weekly computer-based mock tests',
      'Korean culture and workplace safety vocabulary'
    ],
    highlights: [
      'Simulated UBT computer labs identical to the official HRD Korea interface',
      'Free high-yield textbook PDFs and vocab flashcards',
      '92% passing rate in previous EPS-TOPIK rounds',
      'Direct guidance from instructors who worked in South Korea'
    ],
    feeInfo: 'Scholarships available for SEE toppers and female candidates.',
    image: 'https://images.unsplash.com/photo-1544531516-a5e34e2d3df3?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'japanese-language',
    name: 'Japanese Language & Study in Japan Prep',
    category: 'Language',
    duration: '6 Months',
    timings: ['07:30 AM - 09:00 AM', '01:00 PM - 02:30 PM', '03:30 PM - 05:00 PM'],
    instructor: 'Ms. Sakura Tanaka & Mr. K.P. Baskota',
    syllabus: [
      'Hiragana, Katakana, and essential kanji',
      'Minna no Nihongo I and II',
      'Listening, speaking, and reading comprehension',
      'NAT-TEST and JLPT mock examinations',
      'Interview preparation for colleges and visa interviews'
    ],
    highlights: [
      'Comprehensive document counseling for student visa processing in Japan',
      'Direct tie-ups with Japanese language schools',
      'Interactive speaking drills with native audio systems',
      'Support for Certificate of Eligibility approvals'
    ],
    feeInfo: 'Standard tuition includes NAT-TEST guide materials.',
    image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'ielts-pte',
    name: 'IELTS Academic and PTE-Academic Training',
    category: 'Language',
    duration: '6-8 Weeks',
    timings: ['08:00 AM - 10:00 AM', '12:00 PM - 02:00 PM', '04:00 PM - 06:00 PM'],
    instructor: 'Ms. Anjali Sharma',
    syllabus: [
      'Listening strategies and note-taking',
      'Reading skimming and scanning',
      'Writing Task 1 and Task 2 formats',
      'Speaking fluency and pronunciation drills',
      'PTE templates and write-from-dictation practice'
    ],
    highlights: [
      'Computer lab with noise-cancelling headphones',
      'Real PTE software simulation',
      'Daily speaking evaluations',
      'Access to physical and digital preparation library'
    ],
    feeInfo: 'Includes free full-length mock exam booklets.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'web-dev',
    name: 'Full-Stack Web Development Diploma',
    category: 'Computer',
    duration: '3 Months',
    timings: ['10:00 AM - 11:30 AM', '02:30 PM - 04:00 PM'],
    instructor: 'Mr. Dinesh Thapa',
    syllabus: [
      'Advanced HTML5, CSS3, Flexbox and Grid',
      'Tailwind CSS and responsive design',
      'JavaScript, DOM, APIs, and async programming',
      'React.js core hooks and state',
      'Next.js and Node.js integration basics'
    ],
    highlights: [
      'Build portfolio-ready projects',
      'GitHub workflow and hosting',
      'Figma-to-code visual slicing',
      'Internship opportunities for top students'
    ],
    feeInfo: 'Requires personal laptop. Lab Wi-Fi and power backup provided.',
    image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'graphic-design',
    name: 'Professional Graphic Design and UI/UX Diploma',
    category: 'Computer',
    duration: '3 Months',
    timings: ['09:00 AM - 10:30 AM', '01:00 PM - 02:30 PM'],
    instructor: 'Mr. Bibek Pokhrel',
    syllabus: [
      'Photoshop image manipulation',
      'Illustrator vector design and branding',
      'InDesign publishing layouts',
      'Figma wireframing and prototyping',
      'Printing standards and export settings'
    ],
    highlights: [
      'Real-world branding projects',
      'Modern freelance strategies',
      'Lifetime access to design resources',
      'Dedicated design lab with IPS displays'
    ],
    feeInfo: 'Includes learning resources for Photoshop and Illustrator.',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'tally-accounting',
    name: 'Financial Accounting with Tally and Busy',
    category: 'Computer',
    duration: '2 Months',
    timings: ['11:30 AM - 01:00 PM', '04:00 PM - 05:30 PM'],
    instructor: 'Mr. Rajesh Ghimire',
    syllabus: [
      'Double-entry accounting concepts',
      'Ledgers, groups, and voucher entries',
      'Inventory management',
      'VAT and TDS basics',
      'Balance sheet and reconciliation statements'
    ],
    highlights: [
      'Practice with practical bank statements',
      'Nepalese tax guidelines',
      'Useful for local accounts roles',
      'Completion certificate recognized locally'
    ],
    feeInfo: 'Special batch for BBS/BBA students.',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'bridge-course',
    name: 'SEE Bridge Course and College Entrance Prep',
    category: 'Academic',
    duration: '3 Months',
    timings: ['06:30 AM - 10:00 AM', '11:00 AM - 02:30 PM'],
    instructor: 'Dr. Ram Prasad Adhikari',
    syllabus: [
      'Physics, chemistry, and biology review',
      'Mathematics and advanced algebra',
      'English verbal aptitude',
      'General knowledge and IQ practice',
      'Mock CBT examinations'
    ],
    highlights: [
      'Study materials from experienced teachers',
      'Career counseling for stream selection',
      'Scholarship support for top students',
      'Soft-skills and presentation modules'
    ],
    feeInfo: 'Top mock-test students get preparation fee refunds.',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=600&auto=format&fit=crop'
  }
];

export const FACULTY: Faculty[] = [
  {
    id: 'f1',
    name: 'Dr. Ram Prasad Adhikari',
    role: 'Founder & Academic Director',
    credentials: 'Ph.D. in Educational Planning, M.Sc. Physics',
    experience: '22+ Years in Administration',
    specialty: 'Academic Guidance and Scholarship Advisory',
    bio: 'Dr. Adhikari founded Famous Star Academy to expand access to quality language and technical education in eastern Nepal.',
    quote: 'Education is not just about memorizing facts, but about training the mind to think and the hands to construct.',
    avatar: 'https://picsum.photos/seed/director/300/300'
  },
  {
    id: 'f2',
    name: 'Ms. Sakura Tanaka',
    role: 'Senior Japanese Language Expert',
    credentials: 'M.A. Japanese Language Education',
    experience: '8+ Years teaching Nihongo',
    specialty: 'NAT-TEST/JLPT prep and cultural acculturation',
    bio: 'Ms. Sakura helps students learn vocabulary, polite expressions, and workplace manners for success in Japan.',
    quote: 'Consistency is power. Learning Japanese daily is the key to mastering NAT-TEST.',
    avatar: 'https://picsum.photos/seed/sakura/300/300'
  },
  {
    id: 'f3',
    name: 'Mr. Min-jun Kim',
    role: 'Korean Department Lead',
    credentials: 'TOPIK Level VI, former HRD Korea instructor',
    experience: '10+ Years in EPS-TOPIK Training',
    specialty: 'Exam simulation, vocabulary drills, and mock tests',
    bio: 'Mr. Kim brings real workplace Korean experience to the classroom and helps students clear EPS-TOPIK with confidence.',
    quote: 'If you master the standard textbook and practice the mock exams, South Korea is within reach.',
    avatar: 'https://picsum.photos/seed/kim/300/300'
  },
  {
    id: 'f4',
    name: 'Mr. Dinesh Thapa',
    role: 'Lead Computer & Web Tech Instructor',
    credentials: 'B.Sc. CSIT, certified Full Stack Engineer',
    experience: '6+ Years in Software Engineering',
    specialty: 'HTML, CSS, React, Next.js, and UX slicing',
    bio: 'Dinesh bridges academic IT curricula with real industry demands through hands-on coding labs.',
    quote: 'Do not just memorize code. Build real projects, commit them to GitHub, and let the code speak for you.',
    avatar: 'https://picsum.photos/seed/dinesh/300/300'
  },
  {
    id: 'f5',
    name: 'Ms. Anjali Sharma',
    role: 'IELTS & PTE Chief Specialist',
    credentials: 'M.A. Applied Linguistics, Certified Pearson Trainer',
    experience: '7+ Years in language coaching',
    specialty: 'Speaking drills, reading skimming, and custom templates',
    bio: 'Anjali gives personalized feedback on speaking and essay structure to help students improve quickly.',
    quote: 'Achieving Band 7.5 or PTE 70+ is a matter of strategy and focus.',
    avatar: 'https://picsum.photos/seed/anjali/300/300'
  }
];

export const DEFAULT_INQUIRIES: Inquiry[] = [
  {
    id: 'inq-1',
    name: 'Roshan Karki',
    phone: '9842055667',
    email: 'roshan.karki@gmail.com',
    course: 'eps-topik',
    timing: '06:00 AM - 07:30 AM',
    education: 'Plus Two (Completed)',
    notes: 'I want to apply for the manufacturing sector in South Korea.',
    status: 'Pending',
    date: '2026-07-17',
    counselorNotes: 'Emailed the preliminary handbook. Scheduled for Sunday morning visit.'
  },
  {
    id: 'inq-2',
    name: 'Priyanka Chaudhary',
    phone: '9819033221',
    email: 'priya.chaudhary@hotmail.com',
    course: 'japanese-language',
    timing: '01:00 PM - 02:30 PM',
    education: 'Bachelors (Running)',
    notes: 'Planning to apply for Student Visa in Tokyo for the October intake.',
    status: 'Followed-up',
    date: '2026-07-16',
    counselorNotes: 'Discussed the financial document requirements. Student will bring parents on Friday for consultation.'
  },
  {
    id: 'inq-3',
    name: 'Sanjeev Shrestha',
    phone: '9852088771',
    email: 'sanjeev.tech@gmail.com',
    course: 'web-dev',
    timing: '10:00 AM - 11:30 AM',
    education: 'SEE (Completed)',
    notes: 'Interested in frontend web development. Do you provide real client work?',
    status: 'Enrolled',
    date: '2026-07-15',
    counselorNotes: 'Paid admission deposit. Enrolled in Batch Code W-4.'
  }
];

export const NAV_TABS: { id: ActiveTab; label: string }[] = [
  { id: 'home', label: 'Home Page' },
  { id: 'programs', label: 'Program Catalog' },
  { id: 'faculty', label: 'Faculty Profiles' },
  { id: 'admissions', label: 'Admissions Inquiry' },
  { id: 'admin', label: 'Inquiry Inbox' }
];

export const MOBILE_TABS: { id: ActiveTab; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'programs', label: 'Programs' },
  { id: 'faculty', label: 'Faculty' },
  { id: 'admissions', label: 'Inquire' },
  { id: 'admin', label: 'Inquiries Log' }
];

export const CHAT_PILLS = [
  'What are the classes for Korean TOPIK?',
  'When do NAT-TEST Japanese batches start?',
  'Do you have computer lab for PTE mock tests?',
  'Are there any scholarship schemes for SEE toppers?'
];

export const PROGRAM_CATEGORIES: { id: 'all' | CourseCategory; label: string }[] = [
  { id: 'all', label: 'All Courses' },
  { id: 'Language', label: 'Languages' },
  { id: 'Computer', label: 'IT & Computer' },
  { id: 'Academic', label: 'Academic Tuitions' }
];

export const INQUIRY_STATUS_OPTIONS: InquiryStatus[] = [
  'Pending',
  'Followed-up',
  'Enrolled',
  'Archived'
];

export function getCourseById(courseId: string) {
  return COURSES.find((course) => course.id === courseId);
}
