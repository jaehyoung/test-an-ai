import React, { useState } from 'react';
import { RecommendedBook } from '../types';
import { Search, Filter, Plus, BookCheck, ExternalLink, Sparkles, Heart } from 'lucide-react';

interface RecommendedBooksProps {
  books: RecommendedBook[];
  onSelectBookForReview: (bookTitle: string) => void;
  onAddBook: (book: Omit<RecommendedBook, 'id'>) => void;
}

export const RecommendedBooks: React.FC<RecommendedBooksProps> = ({
  books,
  onSelectBookForReview,
  onAddBook,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  // New book form state
  const [newTitle, setNewTitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newPublisher, setNewPublisher] = useState('');
  const [newCategory, setNewCategory] = useState<RecommendedBook['category']>('인문/철학');
  const [newDescription, setNewDescription] = useState('');
  const [newReason, setNewReason] = useState('');

  const categories = ['전체', '인문/철학', '문학/감성', '역사/사회', '지혜/사고'];

  const filteredBooks = books.filter((book) => {
    const matchesCategory = selectedCategory === '전체' || book.category === selectedCategory;
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newAuthor.trim()) return;

    onAddBook({
      title: newTitle,
      author: newAuthor,
      publisher: newPublisher || '추천 출판사',
      category: newCategory,
      description: newDescription || '5학년 인문학 추천 도서입니다.',
      recommendedReason: newReason || '생각의 깊이를 더해주는 5학년 필독서',
      coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80',
    });

    setNewTitle('');
    setNewAuthor('');
    setNewPublisher('');
    setNewDescription('');
    setNewReason('');
    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Title & Add Button Header */}
      <div className="bg-white rounded-2xl p-6 shadow-xs border border-[#F2E8DF] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-[#FFECC7] text-[#855A1B] border border-[#FFD9A3] font-bold text-xs px-2.5 py-0.5 rounded-full">
              📚 5학년 선생님 픽
            </span>
            <span className="text-xs text-[#6D5D53]">인문학적 사유와 세상을 보는 눈</span>
          </div>
          <h2 className="text-2xl font-bold text-[#2D241E] tracking-tight">
            선생님이 추천하는 이달의 인문학 도서
          </h2>
          <p className="text-[#6D5D53] text-sm mt-1">
            마음에 드는 책을 골라 읽은 후 <strong className="text-orange-600 font-bold">[이 책으로 독서록 쓰기]</strong> 버튼을 눌러보세요!
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs transition-all shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>추천 도서 추가 (선생님)</span>
        </button>
      </div>

      {/* Filter and Search Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#F9F7F5] p-3 rounded-2xl border border-[#F2E8DF]">
        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 no-scrollbar">
          <Filter className="w-4 h-4 text-[#8C7A6B] ml-1 shrink-0 hidden sm:block" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-orange-500 text-white shadow-xs'
                  : 'bg-white text-[#6D5D53] border border-[#F2E8DF] hover:bg-orange-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[#8C7A6B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="책 제목 또는 저자 검색..."
            className="w-full pl-9 pr-3 py-1.5 bg-white border border-[#F2E8DF] rounded-xl text-xs font-medium focus:ring-2 focus:ring-orange-400 outline-none text-[#4A3B31]"
          />
        </div>
      </div>

      {/* Book Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className="bg-white rounded-2xl p-5 shadow-xs hover:shadow-md border border-[#F2E8DF] hover:border-[#FFD9A3] flex flex-col justify-between transition-all group"
          >
            <div>
              {/* Top Meta */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <span className="bg-[#FFECC7] text-[#855A1B] border border-[#FFD9A3] text-[11px] font-bold px-2.5 py-0.5 rounded-lg">
                  {book.category}
                </span>
                <span className="text-[11px] font-medium text-[#8C7A6B]">
                  {book.publisher}
                </span>
              </div>

              {/* Title & Author */}
              <h3 className="text-lg font-bold text-[#2D241E] group-hover:text-orange-600 transition-colors line-clamp-1">
                {book.title}
              </h3>
              <p className="text-xs font-bold text-orange-600 mt-0.5 mb-3">
                저자: {book.author}
              </p>

              {/* Description */}
              <p className="text-xs text-[#6D5D53] leading-relaxed line-clamp-3 mb-4 bg-[#F9F7F5] p-3 rounded-xl border border-[#F2E8DF]">
                {book.description}
              </p>

              {/* Teacher's Note */}
              <div className="bg-[#FFECC7]/60 border border-[#FFD9A3] rounded-xl p-3 mb-4 text-xs text-[#4A3B31] flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-[11px] text-[#855A1B] font-bold">
                    💡 선생님의 추천 포인트
                  </strong>
                  <span className="text-[#6D5D53] leading-snug">{book.recommendedReason}</span>
                </div>
              </div>
            </div>

            {/* Card Actions */}
            <div className="space-y-2 pt-2 border-t border-[#F2E8DF]">
              <button
                onClick={() => onSelectBookForReview(book.title)}
                className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <BookCheck className="w-4 h-4" />
                <span>이 책으로 독서록 작성하기 ✍️</span>
              </button>

              <div className="flex items-center gap-2 text-[11px]">
                <a
                  href="https://ebook.gne.go.kr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#E0F2F1] hover:bg-[#B2DFDB] text-[#00695C] border border-[#B2DFDB] py-1.5 px-2 rounded-lg font-bold text-center transition-colors flex items-center justify-center gap-1"
                >
                  <span>아이좋아 전자도서관</span>
                  <ExternalLink className="w-3 h-3 text-[#00695C]" />
                </a>
                <a
                  href="https://www.read365.edunet.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 py-1.5 px-2 rounded-lg font-bold text-center transition-colors flex items-center justify-center gap-1"
                >
                  <span>독서로 검색</span>
                  <ExternalLink className="w-3 h-3 text-sky-600" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-[#F2E8DF]">
          <p className="text-[#8C7A6B] text-sm">검색 결과에 맞는 추천 도서가 없습니다.</p>
        </div>
      )}

      {/* Add Book Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-xl border border-[#F2E8DF]">
            <h3 className="text-lg font-bold text-[#2D241E] mb-4 flex items-center gap-2">
              <span>📚</span> 새 추천 도서 등록하기 (선생님용)
            </h3>

            <form onSubmit={handleAddSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#4A3B31] mb-1">책 제목 *</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="예: 지혜로운 아이의 철학 노트"
                  required
                  className="w-full p-2.5 bg-[#F9F7F5] border border-[#F2E8DF] rounded-xl text-xs font-medium focus:ring-2 focus:ring-orange-400 outline-none text-[#4A3B31]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#4A3B31] mb-1">저자 *</label>
                  <input
                    type="text"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="예: 홍길동"
                    required
                    className="w-full p-2.5 bg-[#F9F7F5] border border-[#F2E8DF] rounded-xl text-xs font-medium focus:ring-2 focus:ring-orange-400 outline-none text-[#4A3B31]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A3B31] mb-1">카테고리</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full p-2.5 bg-[#F9F7F5] border border-[#F2E8DF] rounded-xl text-xs font-medium focus:ring-2 focus:ring-orange-400 outline-none text-[#4A3B31]"
                  >
                    <option value="인문/철학">인문/철학</option>
                    <option value="문학/감성">문학/감성</option>
                    <option value="역사/사회">역사/사회</option>
                    <option value="지혜/사고">지혜/사고</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A3B31] mb-1">출판사</label>
                <input
                  type="text"
                  value={newPublisher}
                  onChange={(e) => setNewPublisher(e.target.value)}
                  placeholder="예: 창비"
                  className="w-full p-2.5 bg-[#F9F7F5] border border-[#F2E8DF] rounded-xl text-xs font-medium focus:ring-2 focus:ring-orange-400 outline-none text-[#4A3B31]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A3B31] mb-1">책 줄거리 / 간단 소개</label>
                <textarea
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="책의 줄거리나 주요 내용을 간단히 적어주세요."
                  rows={2}
                  className="w-full p-2.5 bg-[#F9F7F5] border border-[#F2E8DF] rounded-xl text-xs font-medium focus:ring-2 focus:ring-orange-400 outline-none resize-none text-[#4A3B31]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A3B31] mb-1">선생님의 추천 이유</label>
                <input
                  type="text"
                  value={newReason}
                  onChange={(e) => setNewReason(e.target.value)}
                  placeholder="예: 5학년 도덕 교과와 연계하여 생각을 넓히기 좋습니다."
                  className="w-full p-2.5 bg-[#F9F7F5] border border-[#F2E8DF] rounded-xl text-xs font-medium focus:ring-2 focus:ring-orange-400 outline-none text-[#4A3B31]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-[#F9F7F5] text-[#6D5D53] border border-[#F2E8DF] font-bold text-xs rounded-xl hover:bg-[#F2E8DF] cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-orange-500 text-white font-bold text-xs rounded-xl hover:bg-orange-600 shadow-xs cursor-pointer"
                >
                  추천 도서 추가하기
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
