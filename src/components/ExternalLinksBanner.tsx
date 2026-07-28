import React from 'react';
import { ExternalLink, BookOpen, Globe, Sparkles } from 'lucide-react';

export const ExternalLinksBanner: React.FC = () => {
  return (
    <section id="external-libraries" className="mb-8">
      <div className="bg-[#FFECC7] rounded-2xl p-5 sm:p-6 text-[#4A3B31] border border-[#FFD9A3] shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-orange-500 rounded-xl text-white shadow-xs">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-[#855A1B] text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                  추천 전자도서관 & 독서 사이트
                </span>
                <span className="text-xs font-semibold text-orange-700 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> 바로 접속하기
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#2D241E] mt-0.5">
                선생님 추천 도서를 온라인에서 바로 읽어보세요!
              </h2>
            </div>
          </div>
        </div>

        {/* Link Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {/* 경남교육청 아이좋아 전자도서관 */}
          <a
            href="https://ebook.gne.go.kr"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-white hover:bg-orange-50/50 text-[#4A3B31] p-4 rounded-xl transition-all border border-[#F2E8DF] flex items-center justify-between shadow-xs"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 bg-[#E0F2F1] text-[#00695C] rounded-lg flex items-center justify-center font-bold text-lg group-hover:scale-105 transition-transform">
                📚
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-[#2D241E] group-hover:text-orange-600 transition-colors text-sm">
                    경남교육청 아이좋아 전자도서관
                  </h3>
                  <span className="text-[10px] bg-[#E0F2F1] text-[#00695C] px-2 py-0.5 rounded-full font-bold">
                    전자책 무료
                  </span>
                </div>
                <p className="text-xs text-[#6D5D53] mt-0.5">
                  ebook.gne.go.kr · 다양한 전자책 대출
                </p>
              </div>
            </div>
            <div className="bg-[#00695C] text-white p-2 rounded-lg group-hover:bg-[#004D40] transition-colors ml-2">
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </a>

          {/* 독서로 */}
          <a
            href="https://www.read365.edunet.net"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative bg-white hover:bg-orange-50/50 text-[#4A3B31] p-4 rounded-xl transition-all border border-[#F2E8DF] flex items-center justify-between shadow-xs"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 bg-sky-100 text-sky-800 rounded-lg flex items-center justify-center font-bold text-lg group-hover:scale-105 transition-transform">
                🌐
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-[#2D241E] group-hover:text-orange-600 transition-colors text-sm">
                    독서로 (Reading Portal)
                  </h3>
                  <span className="text-[10px] bg-sky-100 text-sky-800 px-2 py-0.5 rounded-full font-bold">
                    독서 종합 포털
                  </span>
                </div>
                <p className="text-xs text-[#6D5D53] mt-0.5">
                  www.read365.edunet.net · 독서퀴즈 & 검색
                </p>
              </div>
            </div>
            <div className="bg-sky-600 text-white p-2 rounded-lg group-hover:bg-sky-700 transition-colors ml-2">
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};
