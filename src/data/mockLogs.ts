import { ReadingLog } from '../types';

export const INITIAL_READING_LOGS: ReadingLog[] = [
  {
    id: 'log-1',
    timestamp: '2026-07-27 10:15',
    grade: 5,
    classNum: 1,
    studentNum: 3,
    studentName: '김민준',
    bookTitle: '자전거 도둑',
    readingAmount: '다 읽었어요 (100%)',
    starRating: 5,
    review: '수남이가 바람에 날려온 자전거를 타고 그냥 달아났을 때 양심에 가책을 느끼는 모습이 정말 인상 깊었습니다. 저라도 당황해서 일단 도망쳤을 것 같지만, 할아버지 말씀대로 양심을 속이지 않는 정직함이 가장 소중하다는 것을 배웠습니다.',
    favoriteQuote: '"내 속에 도둑놈이 들어앉아 있단 말인가..." - 수남이의 도덕적 고민'
  },
  {
    id: 'log-2',
    timestamp: '2026-07-26 16:30',
    grade: 5,
    classNum: 1,
    studentNum: 12,
    studentName: '박서연',
    bookTitle: '마당을 나온 암탉',
    readingAmount: '다 읽었어요 (100%)',
    starRating: 5,
    review: '잎싹이가 초록머리를 자식처럼 사랑으로 키우고 끝내 족제비 새끼들에게 자신의 몸을 던지는 장면에서 눈물이 났습니다. 조건 없는 사랑과 자유에 대한 갈망이 무엇인지 알게 해준 인문학 동화였습니다.',
    favoriteQuote: '너도 날고 싶지? 하늘을 마음껏 날아봐라!'
  },
  {
    id: 'log-3',
    timestamp: '2026-07-25 14:20',
    grade: 5,
    classNum: 1,
    studentNum: 21,
    studentName: '이지후',
    bookTitle: '어린이를 위한 정의란 무엇인가',
    readingAmount: '반 이상 읽었어요 (50%~90%)',
    starRating: 4,
    review: '다수를 위한 선택이 항상 옳은지, 억울한 한 사람의 희생이 정당한지에 대한 질문들이 어려우면서도 재미있었습니다. 친구들과 학급 회의를 할 때도 다른 사람의 입장을 꼭 헤아려보아야겠습니다.',
    favoriteQuote: '모두가 행복한 사회를 만들기 위해 우리는 계속 질문해야 합니다.'
  }
];
