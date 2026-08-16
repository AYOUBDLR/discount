import { RewardOption, FaqItem, RecentClaim } from '../types';

export const REWARD_OPTIONS: RewardOption[] = [
  {
    id: 'student-discount-unlimited',
    category: 'shopping',
    title: 'Student VIP Discount & Tech Savings',
    rewardValue: 'Up to 80% OFF Student Discount',
    badge: 'HOTTEST DEAL',
    description: 'Exclusive verified student coupon valid on laptops, software subscriptions, campus tech, apparel, and dorm gear.',
    sampleCode: 'STUDENT-SAVE80-VIP-2026',
    brandName: 'STUDENT DISCOUNT',
    iconName: 'GraduationCap',
    popular: true,
    savings: '80% Student Savings'
  },
  {
    id: 'student-tech-100',
    category: 'tech',
    title: 'Student Campus Tech & Gear $100 Voucher',
    rewardValue: '$100 Student Gift Voucher',
    badge: 'INSTANT UNLOCK',
    description: 'Valid across major educational tech stores, study tablets, headphones, and academic accessories.',
    sampleCode: 'STUDENT-TECH100-CAMPUS',
    brandName: 'STUDENT TECH',
    iconName: 'Percent',
    popular: true,
    savings: 'Save $100 Instantly'
  },
  {
    id: 'student-prime-pass',
    category: 'shopping',
    title: 'Student Prime & Delivery Pass',
    rewardValue: 'Free Annual Student Membership',
    badge: 'POPULAR',
    description: 'Enjoy free fast campus delivery, student streaming, exclusive book deals, and grocery savings.',
    sampleCode: 'STUDENT-PRIME-FREE1YR',
    brandName: 'STUDENT PRIME',
    iconName: 'Sparkles',
    popular: false,
    savings: '$140 Annual Value'
  },
  {
    id: 'student-software-pack',
    category: 'tech',
    title: 'Student Pro Creative & Study Suite',
    rewardValue: '100% Free 1-Year License',
    badge: 'VERIFIED',
    description: 'Unlock pro design tools, coding IDE suites, PDF editors, and AI study assistants with your student ID.',
    sampleCode: 'STUDENT-PRO-SUITE-FREE',
    brandName: 'STUDENT PRO',
    iconName: 'Gift',
    popular: false,
    savings: '$240 Value'
  },
  {
    id: 'student-fashion-50',
    category: 'shopping',
    title: 'Student Fashion & Streetwear 50% OFF',
    rewardValue: '50% OFF Apparel Promo Code',
    badge: 'EXCLUSIVE',
    description: 'Apply on top brand sneakers, backpacks, sportswear, hoodies, and seasonal outfits.',
    sampleCode: 'STUDENT-FIT50-CAMPUS',
    brandName: 'CAMPUS FASHION',
    iconName: 'ShoppingBag',
    popular: false,
    savings: 'Save 50% Off'
  },
  {
    id: 'student-gaming-food',
    category: 'entertainment',
    title: 'Student Dining & Food Delivery $50 Promo',
    rewardValue: '$50 Meal Discount Code',
    badge: 'STUDENT LIFE',
    description: 'Save on late-night study snacks, coffee runs, dorm meal orders, and campus takeout.',
    sampleCode: 'STUDENT-EATS50-SAVE',
    brandName: 'STUDENT EATS',
    iconName: 'Flame',
    popular: false,
    savings: '$50 Order Credit'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How long do the student discount deals take?',
    answer: 'Most student discount codes and vouchers are generated and unlocked within 30 to 60 seconds once you complete the quick one-time verification step. Your generated code is instantly presented on screen and copied with a single click.'
  },
  {
    id: 'faq-2',
    question: 'What are promotional student deals?',
    answer: 'Promotional deals are limited-time sponsor-backed vouchers and digital codes provided to reward students and campus shoppers. You can use these unique discount codes at checkout on supported partner retailers, tech stores, student portals, and digital services.'
  },
  {
    id: 'faq-3',
    question: 'How do I redeem my Student Discount code at checkout?',
    answer: '1. Copy your unlocked student promo code.\n2. Head to your favorite online store checkout or student discount portal.\n3. Paste the code into the "Promo Code", "Coupon", or "Student Discount" field.\n4. Click Apply to receive your discount or reward credit instantly!'
  },
  {
    id: 'faq-4',
    question: 'Is this student promotion really free to claim?',
    answer: 'Yes! Participating in this student discount campaign is completely free of charge. Sponsors provide these voucher codes to support students and promote campus savings.'
  },
  {
    id: 'faq-5',
    question: 'How many student discount codes can I claim?',
    answer: 'To ensure fair distribution among all students and users, each person/IP is allowed to claim up to 3 verified promotional student discount codes every 24-hour cycle.'
  },
  {
    id: 'faq-6',
    question: 'What happens if my code does not activate immediately?',
    answer: 'All generated codes are tested and cryptographically signed. If you experience any delay on a checkout page, wait a minute or utilize our built-in Code Tester tool to re-validate your unique key.'
  }
];

export const RECENT_CLAIMS: RecentClaim[] = [
  {
    id: 'claim-1',
    userName: 'Tyler D.',
    location: 'Harvard University',
    rewardTitle: '80% OFF Student Discount Code',
    rewardValue: '80% OFF',
    timeAgo: 'Just now'
  },
  {
    id: 'claim-2',
    userName: 'Liam K.',
    location: 'Oxford Campus',
    rewardTitle: 'Student Tech $100 Voucher Code',
    rewardValue: '$100 Value',
    timeAgo: '1 min ago'
  },
  {
    id: 'claim-3',
    userName: 'Sophie M.',
    location: 'University of Toronto',
    rewardTitle: 'Free Annual Student Membership',
    rewardValue: 'Free Year',
    timeAgo: '3 mins ago'
  },
  {
    id: 'claim-4',
    userName: 'Marcus B.',
    location: 'Melbourne Uni',
    rewardTitle: 'Student Pro Creative 1-Year Suite',
    rewardValue: '$240 Value',
    timeAgo: '4 mins ago'
  },
  {
    id: 'claim-5',
    userName: 'David H.',
    location: 'Berlin Tech Institute',
    rewardTitle: 'Student Fashion 50% OFF Promo',
    rewardValue: '50% OFF',
    timeAgo: '6 mins ago'
  }
];
