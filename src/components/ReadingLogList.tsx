import React, { useState } from 'react';
import { ReadingLog } from '../types';
import { Star, Search, Filter, Download, Trash2, Eye, Sparkles, Quote, BookOpen } from 'lucide-react';

interface ReadingLogListProps {
  logs: ReadingLog[];
  onDeleteLog: (id: string) => void;
}

export const ReadingLogList: React.FC<ReadingLogListProps> = ({ logs, onDeleteLog }) => {
  const [selectedClass, setSelectedClass] = useState<string>('전체');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedLogModal, setSelectedLogModal] = useState<ReadingLog | null>(null);

  const classes = ['전체', '1반', '2반', '3반', '4반', '5반', '6반'];

  const filteredLogs = logs.filter((log) => {
    const matchesClass = selectedClass === '전체' || `${log.classNum}반` === selectedClass;
    const matchesSearch =
      log.studentName.includes(searchQuery) ||
      log.bookTitle.includes(searchQuery) ||
      log.review.includes(searchQuery);
    return matchesClass && matchesSearch;
  });

  const totalLogs = logs.length;
  const avgRating = totalLogs
    ? (logs.reduce((acc, curr) => acc + curr.starRating, 0) / totalLogs).toFixed(1)
    : '0.0';

  const exportToCSV = () => {
    if (logs.length === 0) {
      alert('저장된 독서록이 없습니다.');
      return;
    }

    const headers = ['제출시간,학번,학생이름,읽은책제목,읽은분량,별점,독서감상평,인상깊은구절'];
    const rows = logs.map((log) => {
      const studentId = `5학년 ${log.classNum}반 ${log.studentNum}번`;
      const safeReview = `"${log.review.replace(/"/g, '""')}"`;
      const safeQuote = `"${(log.favoriteQuote || '').replace(/"/g, '""')}"`;
      return `${log.timestamp},${studentId},${log.studentName},"${log.bookTitle}",${log.readingAmount},${log.starRating},${safeReview},${safeQuote}`;
    });

    const csvContent = '\uFEFF' + [headers, ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `5학년_인문학_독서록_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Overview Stats Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-[#F2E8DF] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#6D5D53]">전체 독서록 제출</span>
            <div className="text-2xl font-bold text-[#2D241E] mt-0.5">
              {totalLogs} <span className="text-xs font-bold text-[#6D5D53]">건</span>
            </div>
          </div>
          <div className="w-11 h-11 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center font-bold text-xl">
            📖
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#F2E8DF] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#6D5D53]">평균 별점 만족도</span>
            <div className="text-2xl font-bold text-orange-600 mt-0.5 flex items-center gap-1">
              <span>★</span> {avgRating} <span className="text-xs text-[#8C7A6B]">/ 5.0</span>
            </div>
          </div>
          <div className="w-11 h-11 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center font-bold text-xl">
            ⭐️
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-[#F2E8DF] shadow-xs flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-[#6D5D53]">데이터 내보내기</span>
            <div className="mt-1">
              <button
                onClick={exportToCSV}
                className="bg-[#00695C] hover:bg-[#004D40] text-white font-bold text-xs px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>CSV 저장</span>
              </button>
            </div>
          </div>
          <div className="w-11 h-11 bg-[#E0F2F1] text-[#00695C] rounded-xl flex items-center justify-center font-bold text-xl">
            📊
          </div>
        </div>
      </div>

      {/* Filter and Search */}
      <div className="bg-[#F9F7F5] rounded-2xl p-3 shadow-xs border border-[#F2E8DF] flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Class Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 no-scrollbar">
          <Filter className="w-4 h-4 text-[#8C7A6B] ml-1 shrink-0" />
          {classes.map((cls) => (
            <button
              key={cls}
              onClick={() => setSelectedClass(cls)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedClass === cls
                  ? 'bg-orange-500 text-white shadow-xs'
                  : 'bg-white text-[#6D5D53] border border-[#F2E8DF] hover:bg-orange-50'
              }`}
            >
              {cls}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[#8C7A6B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="학생 이름 또는 책 제목 검색..."
            className="w-full pl-9 pr-3 py-1.5 bg-white border border-[#F2E8DF] rounded-xl text-xs font-medium focus:ring-2 focus:ring-orange-400 outline-none text-[#4A3B31]"
          />
        </div>
      </div>

      {/* Logs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredLogs.map((log) => (
          <div
            key={log.id}
            className="bg-white rounded-2xl p-5 shadow-xs hover:shadow-md border border-[#F2E8DF] hover:border-[#FFD9A3] transition-all flex flex-col justify-between"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between gap-2 border-b border-[#F2E8DF] pb-3 mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="bg-[#FFECC7] text-[#855A1B] font-bold text-xs px-2.5 py-0.5 rounded-md">
                      5학년 {log.classNum}반 {log.studentNum}번
                    </span>
                    <span className="font-bold text-[#2D241E] text-sm">{log.studentName}</span>
                  </div>
                  <span className="text-[11px] text-[#8C7A6B] mt-1 block">{log.timestamp}</span>
                </div>

                {/* Star Rating Badge */}
                <div className="flex items-center gap-0.5 bg-[#FFECC7]/60 px-2.5 py-1 rounded-xl border border-[#FFD9A3]">
                  <Star className="w-3.5 h-3.5 fill-orange-400 text-orange-500" />
                  <span className="font-bold text-xs text-[#855A1B]">{log.starRating}.0</span>
                </div>
              </div>

              {/* Book Info */}
              <div className="mb-3">
                <div className="flex items-center gap-1.5 text-[#2D241E]">
                  <BookOpen className="w-4 h-4 text-orange-600 shrink-0" />
                  <h3 className="font-bold text-sm text-[#2D241E] line-clamp-1">{log.bookTitle}</h3>
                </div>
                <span className="text-[11px] text-[#6D5D53] block mt-0.5 ml-5">
                  분량: {log.readingAmount}
                </span>
              </div>

              {/* Review Preview */}
              <p className="text-xs text-[#6D5D53] line-clamp-3 bg-[#F9F7F5] p-3 rounded-xl border border-[#F2E8DF] leading-relaxed">
                "{log.review}"
              </p>

              {/* Favorite Quote */}
              {log.favoriteQuote && (
                <div className="mt-2 text-[11px] text-[#855A1B] italic bg-[#FFECC7]/40 px-3 py-1.5 rounded-xl border border-[#FFD9A3] flex items-center gap-1.5">
                  <Quote className="w-3 h-3 text-orange-500 shrink-0" />
                  <span className="line-clamp-1">{log.favoriteQuote}</span>
                </div>
              )}
            </div>

            {/* Bottom Controls */}
            <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#F2E8DF]">
              <button
                onClick={() => setSelectedLogModal(log)}
                className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-orange-50 transition-colors cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>전체 내용 보기</span>
              </button>

              <button
                onClick={() => {
                  if (confirm(`${log.studentName} 학생의 독서록을 삭제하시겠습니까?`)) {
                    onDeleteLog(log.id);
                  }
                }}
                className="text-[#8C7A6B] hover:text-red-600 p-1 rounded-lg transition-colors cursor-pointer"
                title="삭제"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredLogs.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-[#F2E8DF]">
          <p className="text-[#8C7A6B] text-sm font-medium">아직 제출된 독서록이 없거나 검색 결과가 없습니다.</p>
          <p className="text-xs text-[#8C7A6B] mt-1">[독서 기록 작성하기] 탭에서 독서록을 작성해 보세요!</p>
        </div>
      )}

      {/* Log Detail Modal */}
      {selectedLogModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-xl border border-[#F2E8DF] space-y-4">
            <div className="flex items-start justify-between border-b border-[#F2E8DF] pb-3">
              <div>
                <span className="bg-[#FFECC7] text-[#855A1B] font-bold text-xs px-2.5 py-0.5 rounded-md">
                  5학년 {selectedLogModal.classNum}반 {selectedLogModal.studentNum}번
                </span>
                <h3 className="text-lg font-bold text-[#2D241E] mt-1">
                  {selectedLogModal.studentName} 학생의 독서록
                </h3>
                <span className="text-[11px] text-[#8C7A6B]">{selectedLogModal.timestamp}</span>
              </div>
              <div className="flex items-center gap-1 bg-[#FFECC7] px-3 py-1 rounded-full border border-[#FFD9A3] text-[#855A1B] font-bold text-xs">
                <Star className="w-3.5 h-3.5 fill-orange-400 text-orange-500" />
                <span>{selectedLogModal.starRating}.0</span>
              </div>
            </div>

            <div className="bg-[#F9F7F5] p-3 rounded-xl border border-[#F2E8DF]">
              <div className="text-xs font-bold text-[#855A1B]">📖 책 제목</div>
              <div className="text-sm font-bold text-[#2D241E] mt-0.5">{selectedLogModal.bookTitle}</div>
              <div className="text-xs text-[#6D5D53] mt-1">읽은 분량: {selectedLogModal.readingAmount}</div>
            </div>

            <div>
              <div className="text-xs font-bold text-[#4A3B31] mb-1">💭 독서 감상평</div>
              <div className="bg-[#F9F7F5] p-4 rounded-xl border border-[#F2E8DF] text-xs text-[#4A3B31] leading-relaxed whitespace-pre-wrap">
                {selectedLogModal.review}
              </div>
            </div>

            {selectedLogModal.favoriteQuote && (
              <div>
                <div className="text-xs font-bold text-[#4A3B31] mb-1">✨ 인상 깊은 구절</div>
                <div className="bg-[#FFECC7]/50 p-3 rounded-xl border border-[#FFD9A3] text-xs font-bold text-[#855A1B] italic">
                  "{selectedLogModal.favoriteQuote}"
                </div>
              </div>
            )}

            <div className="pt-2 text-right">
              <button
                onClick={() => setSelectedLogModal(null)}
                className="px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl transition-colors shadow-xs cursor-pointer"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
