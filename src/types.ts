export interface RecommendedBook {
  id: string;
  title: string;
  author: string;
  publisher: string;
  category: '인문/철학' | '문학/감성' | '역사/사회' | '지혜/사고';
  description: string;
  coverImage: string;
  recommendedReason: string;
}

export interface ReadingLog {
  id: string;
  timestamp: string; // ISO or formatted 'YYYY-MM-DD HH:mm'
  grade: number; // 5
  classNum: number; // e.g. 1
  studentNum: number; // e.g. 12
  studentName: string;
  bookTitle: string;
  readingAmount: string; // '다 읽었어요 (100%)', '반 이상 읽었어요 (50%~90%)', '조금 읽었어요 (10%~40%)'
  starRating: number; // 1 to 5
  review: string; // 감상평
  favoriteQuote?: string; // 인상 깊은 구절
}

export interface GasConfig {
  webAppUrl: string; // Optional deployed Google Apps Script Web App URL
  isAutoSync: boolean;
}
