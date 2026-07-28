import React, { useState, useEffect } from 'react';
import { ReadingLog, RecommendedBook } from '../types';
import { Star, Send, Sparkles, BookOpen, CheckCircle2, HelpCircle, FileText } from 'lucide-react';

interface ReadingFormProps {
  recommendedBooks: RecommendedBook[];
  prefilledBookTitle?: string;
  onSubmitLog: (log: Omit<ReadingLog, 'id' | 'timestamp'>) => Promise<{ success: boolean; message: string }>;
  gasWebAppUrl: string;
}

export const ReadingForm: React.FC<ReadingFormProps> = ({
  recommendedBooks,
  prefilledBookTitle = '',
  onSubmitLog,
  gasWebAppUrl,
}) => {
  const [classNum, setClassNum] = useState<number>(1);
  const [studentNum, setStudentNum] = useState<number | ''>('');
  const [studentName, setStudentName] = useState<string>('');
  const [bookTitle, setBookTitle] = useState<string>('');
  const [readingAmount, setReadingAmount] = useState<string>('다 읽었어요 (100%)');
  const [starRating, setStarRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [review, setReview] = useState<string>('');
  const [favoriteQuote, setFavoriteQuote] = useState<string>('');

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitSuccessMsg, setSubmitSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledBookTitle) {
      setBookTitle(prefilledBookTitle);
    }
  }, [prefilledBookTitle]);

  const ratingDescriptions: Record<number, { text: string; emoji: string; color: string }> = {
    1: { text: '조금 아쉬워요', emoji: '🙁', color: 'text-amber-600' },
    2: { text: '보통이에요', emoji: '😐', color: 'text-amber-600' },
    3: { text: '재밌고 유익해요', emoji: '🙂', color: 'text-amber-600' },
    4: { text: '생각을 많이 하게 해줘요!', emoji: '😄', color: 'text-amber-600' },
    5: { text: '모두에게 추천하는 최고의 책! ⭐', emoji: '🤩', color: 'text-amber-600' },
  };

  const handlePromptClick = (promptText: string) => {
    setReview((prev) => (prev ? `${prev}\n\n[${promptText}]\n` : `[${promptText}]\n`));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!studentNum || !studentName.trim() || !bookTitle.trim() || !review.trim()) {
      alert('학번, 이름, 책 제목, 그리고 독서 감상평을 꼭 입력해 주세요!');
      return;
    }

    setIsSubmitting(true);
    setSubmitSuccessMsg(null);

    const result = await onSubmitLog({
      grade: 5,
      classNum,
      studentNum: Number(studentNum),
      studentName: studentName.trim(),
      bookTitle: bookTitle.trim(),
      readingAmount,
      starRating,
      review: review.trim(),
      favoriteQuote: favoriteQuote.trim(),
    });

    setIsSubmitting(false);

    if (result.success) {
      setSubmitSuccessMsg(result.message);
      // Reset form text
      setReview('');
      setFavoriteQuote('');
      // Smooth scroll to success message
      window.scrollTo({ top: 100, behavior: 'smooth' });
    } else {
      alert(`저장 중 오류가 발생했습니다: ${result.message}`);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Form Container */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xs border border-[#F2E8DF] relative overflow-hidden">

        {/* Success Alert Banner */}
        {submitSuccessMsg && (
          <div className="mb-6 p-4 bg-[#E0F2F1] border border-[#B2DFDB] rounded-xl flex items-start gap-3 animate-fade-in shadow-xs">
            <CheckCircle2 className="w-5 h-5 text-[#00695C] shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-bold text-[#00695C] text-sm">
                🎉 독서록이 성공적으로 제출되었습니다!
              </h4>
              <p className="text-xs text-[#004D40] mt-0.5">{submitSuccessMsg}</p>
              <button
                onClick={() => setSubmitSuccessMsg(null)}
                className="mt-2 text-xs font-bold text-[#00695C] underline hover:text-[#004D40]"
              >
                다른 책 독서록 추가로 작성하기
              </button>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between border-b border-[#F2E8DF] pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-lg">
              ✍️
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#2D241E]">독서 감상 기록하기</h2>
              <p className="text-xs text-[#6D5D53] mt-0.5">
                5학년 {classNum}반 나만의 인문학 독서 노트
              </p>
            </div>
          </div>
          <span className="bg-[#FFECC7] text-[#855A1B] border border-[#FFD9A3] font-bold text-xs px-3 py-1 rounded-full">
            초등 5학년용
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 1. Student Identification */}
          <div className="bg-[#F9F7F5] p-4 rounded-xl border border-[#F2E8DF] space-y-3">
            <h3 className="text-xs font-bold text-[#2D241E] flex items-center gap-1.5">
              <span>👤</span> 학생 정보 입력
            </h3>
            <div className="grid grid-cols-12 gap-2.5">
              <div className="col-span-4 sm:col-span-3">
                <label className="block text-[11px] font-bold text-[#6D5D53] mb-1">학년 / 반</label>
                <div className="flex items-center gap-1">
                  <span className="text-xs font-bold text-[#4A3B31]">5학년</span>
                  <select
                    value={classNum}
                    onChange={(e) => setClassNum(Number(e.target.value))}
                    className="w-full p-2 bg-white border border-[#F2E8DF] rounded-xl text-xs font-bold text-[#4A3B31] focus:ring-2 focus:ring-orange-400 outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((c) => (
                      <option key={c} value={c}>
                        {c}반
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="col-span-4 sm:col-span-3">
                <label className="block text-[11px] font-bold text-[#6D5D53] mb-1">번호 *</label>
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={studentNum}
                  onChange={(e) => setStudentNum(e.target.value ? Number(e.target.value) : '')}
                  placeholder="예: 15"
                  required
                  className="w-full p-2 bg-white border border-[#F2E8DF] rounded-xl text-xs font-bold text-[#4A3B31] focus:ring-2 focus:ring-orange-400 outline-none"
                />
              </div>

              <div className="col-span-4 sm:col-span-6">
                <label className="block text-[11px] font-bold text-[#6D5D53] mb-1">이름 *</label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="예: 홍길동"
                  required
                  className="w-full p-2 bg-white border border-[#F2E8DF] rounded-xl text-xs font-bold text-[#4A3B31] focus:ring-2 focus:ring-orange-400 outline-none"
                />
              </div>
            </div>
          </div>

          {/* 2. Book Title & Progress */}
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-[#2D241E]">
                  읽은 책 제목 📖 <span className="text-orange-600">*</span>
                </label>
                <span className="text-[11px] text-[#8C7A6B]">추천 목록에서 선택하거나 입력하세요</span>
              </div>

              {/* Recommended Quick Select */}
              <select
                onChange={(e) => {
                  if (e.target.value) setBookTitle(e.target.value);
                }}
                className="w-full p-2.5 bg-[#F9F7F5] border border-[#F2E8DF] rounded-xl text-xs font-medium text-[#4A3B31] mb-2 focus:ring-2 focus:ring-orange-400 outline-none"
              >
                <option value="">-- 선생님 추천 도서목록에서 선택하기 --</option>
                {recommendedBooks.map((b) => (
                  <option key={b.id} value={b.title}>
                    [{b.category}] {b.title} - {b.author}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                placeholder="책 제목을 직접 입력하세요 (예: 자전거 도둑)"
                required
                className="w-full p-3 bg-white border border-[#F2E8DF] rounded-xl text-sm font-bold text-[#2D241E] focus:ring-2 focus:ring-orange-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2D241E] mb-1">
                책을 얼마나 읽었나요? 📊
              </label>
              <select
                value={readingAmount}
                onChange={(e) => setReadingAmount(e.target.value)}
                className="w-full p-3 bg-[#F9F7F5] border border-[#F2E8DF] rounded-xl text-xs font-bold text-[#4A3B31] focus:ring-2 focus:ring-orange-400 outline-none"
              >
                <option value="다 읽었어요 (100%)">🎉 끝까지 다 읽었어요 (100%)</option>
                <option value="반 이상 읽었어요 (50%~90%)">📖 반 이상 재미있게 읽었어요 (50%~90%)</option>
                <option value="조금 읽었어요 (10%~40%)">🌱 차근차근 조금 읽었어요 (10%~40%)</option>
              </select>
            </div>
          </div>

          {/* 3. VISUAL STAR RATING ⭐️ */}
          <div className="bg-[#FFECC7]/60 p-5 rounded-2xl border border-[#FFD9A3] text-center space-y-2">
            <label className="block text-xs font-bold text-[#855A1B]">
              이 책에 별점 주기 ⭐️ <span className="text-[#6D5D53] font-normal">(클릭해서 선택하세요)</span>
            </label>

            {/* Large Interactive Star Buttons */}
            <div className="flex items-center justify-center gap-1.5 sm:gap-3 py-2">
              {[1, 2, 3, 4, 5].map((star) => {
                const isActive = (hoverRating !== null ? hoverRating : starRating) >= star;
                return (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setStarRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(null)}
                    className="p-1 text-amber-400 transform transition-all hover:scale-125 active:scale-95 focus:outline-none cursor-pointer"
                    title={`${star}점`}
                  >
                    <Star
                      className={`w-9 h-9 sm:w-10 sm:h-10 transition-colors ${
                        isActive
                          ? 'fill-orange-400 text-orange-500'
                          : 'fill-slate-200 text-slate-300'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="text-sm font-bold text-[#2D241E] bg-white inline-block px-4 py-1.5 rounded-full border border-[#FFD9A3]">
              <span className="text-base mr-1">{ratingDescriptions[starRating].emoji}</span>
              <span>{starRating}점</span> -{' '}
              <span className="text-orange-600 font-bold">
                {ratingDescriptions[starRating].text}
              </span>
            </div>
          </div>

          {/* 4. Humanities Writing Helper Prompts & Review Input */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <label className="block text-xs font-bold text-[#2D241E]">
                독서 감상평 💭 <span className="text-orange-600">*</span>
              </label>
              <span className="text-[11px] text-orange-700 font-medium">
                💡 생각 도우미 질문을 누르면 글쓰기가 더 쉬워져요!
              </span>
            </div>

            {/* Quick Helper Buttons */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => handlePromptClick('가장 인상 깊었던 장면과 이유')}
                className="text-[11px] font-bold bg-[#FFECC7] hover:bg-[#FFD9A3] text-[#855A1B] border border-[#FFD9A3] px-2.5 py-1 rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-orange-500" />
                <span>장면과 이유</span>
              </button>
              <button
                type="button"
                onClick={() => handlePromptClick('만약 내가 주인공이었다면?')}
                className="text-[11px] font-bold bg-[#FFECC7] hover:bg-[#FFD9A3] text-[#855A1B] border border-[#FFD9A3] px-2.5 py-1 rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-orange-500" />
                <span>내가 주인공이라면</span>
              </button>
              <button
                type="button"
                onClick={() => handlePromptClick('이 책이 나에게 준 가르침이나 변화')}
                className="text-[11px] font-bold bg-[#FFECC7] hover:bg-[#FFD9A3] text-[#855A1B] border border-[#FFD9A3] px-2.5 py-1 rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-orange-500" />
                <span>나에게 준 깨달음</span>
              </button>
            </div>

            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="책을 읽고 느낀 점, 주인공에게 하고 싶은 말, 나에게 남긴 질문 등을 솔직하고 자유롭게 적어보세요."
              rows={5}
              required
              className="w-full p-4 bg-[#F9F7F5] border border-[#F2E8DF] rounded-xl text-sm focus:ring-2 focus:ring-orange-400 outline-none leading-relaxed resize-none font-medium text-[#4A3B31]"
            />
          </div>

          {/* 5. Favorite Quote (Optional) */}
          <div>
            <label className="block text-xs font-bold text-[#2D241E] mb-1 flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-orange-600" />
              <span>가장 마음에 남는 인상 깊은 구절 (선택)</span>
            </label>
            <input
              type="text"
              value={favoriteQuote}
              onChange={(e) => setFavoriteQuote(e.target.value)}
              placeholder="예: 가장 중요한 것은 눈에 보이지 않는다."
              className="w-full p-3 bg-[#F9F7F5] border border-[#F2E8DF] rounded-xl text-xs font-medium text-[#4A3B31] focus:ring-2 focus:ring-orange-400 outline-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm rounded-xl shadow-md shadow-orange-200 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="animate-spin">⌛</span> 독서록을 구글 시트로 전달하는 중...
              </span>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>구글 시트에 독서록 제출하기 ✨</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
