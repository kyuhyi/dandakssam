export interface Mvp {
  id: string;
  title: string;
  tagline: string;
  core_feature: string;
  revenue_hypothesis: string;
  url?: string;
  image_url?: string;
  category: string;
  stack: string[];
  build_hours: number;
  likes: number;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
  submitterEmail?: string;
}

export type MvpCategory =
  | '자동화'
  | '크롤링'
  | '이미지/영상'
  | '교육'
  | '생산성'
  | '마케팅'
  | '기타';

export type SortOption = 'latest' | 'popular';
