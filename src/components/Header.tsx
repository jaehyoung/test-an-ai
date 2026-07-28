import React from 'react';
import { BookOpen, PenTool, LayoutList, FileSpreadsheet, Sparkles, CheckCircle2 } from 'lucide-react';

interface HeaderProps {
  activeTab: 'recommendations' | 'form' | 'logs' | 'gasGuide';
  setActiveTab: (tab: 'recommendations' | 'form' | 'logs' | 'gasGuide') => void;
  isGasConnected: boolean;
  logCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  isGasConnected,
  logCount,
}) => {
  return (
    <header className="bg-white border-b border-[#F2E8DF] sticky top-0 z-30 shadow-xs backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 py-4 sm:py-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-orange-400 rounded-xl flex items-center justify-center text-white text-2xl font-bold shadow-xs">
              📖
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-[#FFECC7] text-[#855A1B] border border-[#FFD9A3] font-bold text-[11px] px-2.5 py-0.5 rounded-full">
                  초등학교 5학년
                </span>
                <span className="text-xs font-semibold text-orange-600 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-orange-500" /> 인문학 독서 기록장
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#2D241E] tracking-tight mt-0.5">
                마음을 키우는 독서 기록장
              </h1>
            </div>
          </div>

          {/* Quick Info Badges */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('gasGuide')}
              className={`text-xs font-bold px-3.5 py-2 rounded-full border flex items-center gap-1.5 transition-all ${
                isGasConnected
                  ? 'bg-[#E0F2F1] text-[#00695C] border-[#B2DFDB] hover:bg-[#B2DFDB]'
                  : 'bg-[#FFECC7] text-[#855A1B] border-[#FFD9A3] hover:bg-[#FFD9A3]'
              }`}
            >
              {isGasConnected ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00695C]" />
                  <span>구글 시트 연동 중</span>
                </>
              ) : (
                <>
                  <FileSpreadsheet className="w-3.5 h-3.5 text-orange-600" />
                  <span>구글 시트 연동 설정</span>
                </>
              )}
            </button>

            <span className="bg-[#F9F7F5] border border-[#F2E8DF] text-[#4A3B31] text-xs font-bold px-3.5 py-2 rounded-full">
              누적 기록 <strong className="text-orange-600 font-bold">{logCount}</strong>건
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-2 mt-5 overflow-x-auto no-scrollbar pb-1">
          <button
            onClick={() => setActiveTab('recommendations')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
              activeTab === 'recommendations'
                ? 'bg-orange-500 text-white shadow-md shadow-orange-200'
                : 'bg-[#F9F7F5] hover:bg-orange-50 text-[#6D5D53] border border-[#F2E8DF] hover:text-orange-600'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>선생님 추천 도서</span>
          </button>

          <button
            onClick={() => setActiveTab('form')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
              activeTab === 'form'
                ? 'bg-orange-500 text-white shadow-md shadow-orange-200'
                : 'bg-[#F9F7F5] hover:bg-orange-50 text-[#6D5D53] border border-[#F2E8DF] hover:text-orange-600'
            }`}
          >
            <PenTool className="w-4 h-4" />
            <span>독서 기록 작성하기 ✍️</span>
          </button>

          <button
            onClick={() => setActiveTab('logs')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
              activeTab === 'logs'
                ? 'bg-orange-500 text-white shadow-md shadow-orange-200'
                : 'bg-[#F9F7F5] hover:bg-orange-50 text-[#6D5D53] border border-[#F2E8DF] hover:text-orange-600'
            }`}
          >
            <LayoutList className="w-4 h-4" />
            <span>우리 반 독서록</span>
          </button>

          <button
            onClick={() => setActiveTab('gasGuide')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
              activeTab === 'gasGuide'
                ? 'bg-[#00695C] text-white shadow-md shadow-emerald-200'
                : 'bg-[#E0F2F1] text-[#00695C] border border-[#B2DFDB] hover:bg-[#B2DFDB]'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4 text-[#00695C]" />
            <span>선생님 가이드 & GAS 코드</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
