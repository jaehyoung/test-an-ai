import { RecommendedBook } from '../types';

export const INITIAL_RECOMMENDED_BOOKS: RecommendedBook[] = [
  {
    id: 'book-1',
    title: '자전거 도둑',
    author: '박완서',
    publisher: '다림',
    category: '인문/철학',
    description: '어린 수남이의 정직함과 도덕적 갈등을 통해 진정한 삶의 가치와 양심에 대해 다 함께 생각해보는 한국 대표 단편 문학입니다.',
    coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80',
    recommendedReason: '5학년 도덕 및 국어 단원 연계 도서. 양심과 거짓말, 어른들의 모습에 대해 질문 던지기 좋습니다.'
  },
  {
    id: 'book-2',
    title: '마당을 나온 암탉',
    author: '황선미',
    publisher: '사계절',
    category: '문학/감성',
    description: '양계장을 나와 자신의 삶과 꿈을 주도적으로 개척해나가는 암탉 잎싹이의 감동적이고 아름다운 모험 이야기입니다.',
    coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=400&q=80',
    recommendedReason: '자유, 사랑, 그리고 희생의 의미를 생각하며 자신의 꿈을 다짐해보는 시간을 가질 수 있습니다.'
  },
  {
    id: 'book-3',
    title: '어린이를 위한 정의란 무엇인가',
    author: '마이클 샌델 (원작) / 안소식',
    publisher: '아이세움',
    category: '지혜/사고',
    description: '실생활에서 일어날 수 있는 다양한 도덕적 선택의 순간들을 통해 공정함과 정의에 대한 생각을 키워주는 인문학 책입니다.',
    coverImage: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=400&q=80',
    recommendedReason: '학급 토의, 토론 활동과 연계하여 서로의 다른 의견을 존중하는 태도를 기르기 아주 좋습니다.'
  },
  {
    id: 'book-4',
    title: '어린 왕자',
    author: '앙투안 드 생텍쥐페리',
    publisher: '인디고',
    category: '인문/철학',
    description: '지구와 여러 별을 여행하며 만난 인물들을 통해 "가장 중요한 것은 눈에 보이지 않는다"는 삶의 진리를 깨닫게 합니다.',
    coverImage: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=400&q=80',
    recommendedReason: '마음의 눈으로 관계의 소중함을 바라보고, 관계를 길들이는 방법에 대해 스스로 돌아봅니다.'
  },
  {
    id: 'book-5',
    title: '세종대왕과 한글에 담긴 위대한 생각',
    author: '김슬옹',
    publisher: '사계절',
    category: '역사/사회',
    description: '백성을 사랑하는 애민 정신과 창의적이고 과학적인 한글 창제 원리에 담긴 세종대왕의 따뜻한 리더십을 알아봅니다.',
    coverImage: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=400&q=80',
    recommendedReason: '5학년 사회 및 역사 인문 단원 필수 권장 도서. 바른 언어생활과 감사함을 지닙니다.'
  },
  {
    id: 'book-6',
    title: '아홉 살 마음 사전 (5학년 확장편)',
    author: '박성우',
    publisher: '창비',
    category: '문학/감성',
    description: '내가 느끼는 복잡하고 정교한 감정들을 바른 단어로 표현하고, 타인의 마음에 공감하는 법을 알려주는 감정 인문학 책입니다.',
    coverImage: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=400&q=80',
    recommendedReason: '감정 단어를 활용하여 더욱 풍부하고 정교한 독서 감상평을 쓸 수 있도록 도움을 줍니다.'
  }
];
