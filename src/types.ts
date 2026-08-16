export interface RewardOption {
  id: string;
  category: 'cod' | 'gaming' | 'shopping' | 'tech' | 'entertainment';
  title: string;
  rewardValue: string;
  badge: string;
  description: string;
  sampleCode: string;
  brandName: string;
  iconName: string;
  popular?: boolean;
  savings: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface RecentClaim {
  id: string;
  userName: string;
  location: string;
  rewardTitle: string;
  rewardValue: string;
  timeAgo: string;
}
