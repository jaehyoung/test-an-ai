import React, { useState } from 'react';
import {
  GAS_STEP_BY_STEP_GUIDE,
  CODE_GS_CONTENT,
  INDEX_HTML_CONTENT,
} from '../utils/gasScriptTemplate';
import { FileSpreadsheet, Copy, Check, Link, ExternalLink, HelpCircle, Code, ShieldCheck, Sparkles } from 'lucide-react';

interface GasGuideModalProps {
  gasWebAppUrl: string;
  onSaveGasUrl: (url: string) => void;
}

export const GasGuideModal: React.FC<GasGuideModalProps> = ({ gasWebAppUrl, onSaveGasUrl }) => {
  const [inputUrl, setInputUrl] = useState<string>(gasWebAppUrl);
  const [copiedCodeGs, setCopiedCodeGs] = useState<boolean>(false);
  const [copiedIndexHtml, setCopiedIndexHtml] = useState<boolean>(false);
  const [copiedGuide, setCopiedGuide] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'guide' | 'codegs' | 'indexhtml'>('guide');
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const handleCopy = (text: string, type: 'codegs' | 'indexhtml' | 'guide') => {
    navigator.clipboard.writeText(text);
    if (type === 'codegs') {
      setCopiedCodeGs(true);
      setTimeout(() => setCopiedCodeGs(false), 2500);
    } else if (type === 'indexhtml') {
      setCopiedIndexHtml(true);
      setTimeout(() => setCopiedIndexHtml(false), 2500);
    } else {
      setCopiedGuide(true);
      setTimeout(() => setCopiedGuide(false), 2500);
    }
  };

  const handleSaveUrl = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveGasUrl(inputUrl.trim());
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Top Banner */}
      <div className="bg-[#00695C] rounded-2xl p-6 text-white shadow-xs border border-[#B2DFDB]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/20 backdrop-blur-xs rounded-xl">
              <FileSpreadsheet className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="bg-[#E0F2F1] text-[#00695C] text-[11px] font-bold px-2.5 py-0.5 rounded-full">
                선생님 전용 가이드
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white mt-0.5">
                구글 시트 & Apps Script (GAS) 연동 안내
              </h2>
              <p className="text-emerald-100 text-xs mt-1">
                초보 교사도 5분 만에 학생들의 독서록을 내 구글 시트로 자동 수집할 수 있습니다!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* URL Input Form */}
      <div className="bg-white rounded-2xl p-6 shadow-xs border border-[#F2E8DF]">
        <h3 className="text-base font-bold text-[#2D241E] mb-2 flex items-center gap-2">
          <Link className="w-5 h-5 text-[#00695C]" />
          <span>내 구글 앱스 스크립트 웹앱 URL 입력하기</span>
        </h3>
        <p className="text-xs text-[#6D5D53] mb-4">
          아래 가이드를 따라 만든 <strong>Google Apps Script 웹앱 URL</strong>을 여기에 등록하면 학생들이 적은 독서록이 선생님의 구글 시트에 실시간 자동 저장됩니다.
        </p>

        <form onSubmit={handleSaveUrl} className="flex flex-col sm:flex-row gap-2">
          <input
            type="url"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            placeholder="https://script.google.com/macros/s/.../exec"
            className="flex-1 p-3 bg-[#F9F7F5] border border-[#F2E8DF] rounded-xl text-xs font-mono font-medium focus:ring-2 focus:ring-[#00695C] outline-none text-[#4A3B31]"
          />
          <button
            type="submit"
            className="px-5 py-3 bg-[#00695C] hover:bg-[#004D40] text-white font-bold text-xs rounded-xl shadow-xs transition-all shrink-0 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>URL 저장 및 연동하기</span>
          </button>
        </form>

        {saveSuccess && (
          <div className="mt-3 text-xs font-bold text-[#00695C] bg-[#E0F2F1] border border-[#B2DFDB] p-2.5 rounded-xl flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#00695C]" />
            <span>구글 시트 웹앱 URL이 성공적으로 연결되었습니다!</span>
          </div>
        )}
      </div>

      {/* Tabs for Guide and Code */}
      <div className="bg-white rounded-2xl shadow-xs border border-[#F2E8DF] overflow-hidden">
        <div className="flex border-b border-[#F2E8DF] bg-[#F9F7F5] p-2 gap-2">
          <button
            onClick={() => setActiveTab('guide')}
            className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'guide'
                ? 'bg-[#00695C] text-white shadow-xs'
                : 'text-[#6D5D53] hover:bg-[#F2E8DF]'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>단계별 실행 가이드 (5단계)</span>
          </button>

          <button
            onClick={() => setActiveTab('codegs')}
            className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'codegs'
                ? 'bg-[#00695C] text-white shadow-xs'
                : 'text-[#6D5D53] hover:bg-[#F2E8DF]'
            }`}
          >
            <Code className="w-4 h-4" />
            <span>Code.gs 코드 복사</span>
          </button>

          <button
            onClick={() => setActiveTab('indexhtml')}
            className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === 'indexhtml'
                ? 'bg-[#00695C] text-white shadow-xs'
                : 'text-[#6D5D53] hover:bg-[#F2E8DF]'
            }`}
          >
            <Code className="w-4 h-4" />
            <span>Index.html 코드 복사</span>
          </button>
        </div>

        <div className="p-6">
          {/* Active Tab: Guide */}
          {activeTab === 'guide' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#F2E8DF] pb-3">
                <h4 className="font-bold text-[#2D241E] text-base">
                  📘 초보 교사를 위한 구글 시트 연동 상세 안내
                </h4>
                <button
                  onClick={() => handleCopy(GAS_STEP_BY_STEP_GUIDE, 'guide')}
                  className="px-3 py-1.5 bg-[#F9F7F5] hover:bg-[#F2E8DF] text-[#6D5D53] border border-[#F2E8DF] font-bold text-xs rounded-xl flex items-center gap-1 transition-colors cursor-pointer"
                >
                  {copiedGuide ? <Check className="w-3.5 h-3.5 text-[#00695C]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>가이드 텍스트 복사</span>
                </button>
              </div>

              {/* Step Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[#FFECC7]/50 p-4 rounded-xl border border-[#FFD9A3] space-y-1.5">
                  <span className="bg-[#855A1B] text-white font-bold text-[10px] px-2 py-0.5 rounded-full">
                    1단계
                  </span>
                  <h5 className="font-bold text-[#2D241E] text-xs">구글 시트 생성 및 1행 헤더 설정</h5>
                  <p className="text-xs text-[#6D5D53] leading-relaxed">
                    구글 드라이브에서 새 스프레드시트를 생성하고, 1행에 다음 항목을 꼭 적어주세요:
                    <br />
                    <code className="text-[11px] font-bold bg-white text-[#855A1B] p-1 rounded-md mt-1 block border border-[#FFD9A3]">
                      A1:제출시간 | B1:학번 | C1:학생이름 | D1:도서제목 | E1:읽은분량 | F1:별점 | G1:독서감상평 | H1:인상깊은구절
                    </code>
                  </p>
                </div>

                <div className="bg-[#FFECC7]/50 p-4 rounded-xl border border-[#FFD9A3] space-y-1.5">
                  <span className="bg-[#855A1B] text-white font-bold text-[10px] px-2 py-0.5 rounded-full">
                    2단계
                  </span>
                  <h5 className="font-bold text-[#2D241E] text-xs">Apps Script 편집기 열기</h5>
                  <p className="text-xs text-[#6D5D53] leading-relaxed">
                    구글 시트 상단 메뉴에서 <strong>[확장 프로그램] → [Apps Script]</strong>를 클릭합니다. 기존 코드는 모두 지웁니다.
                  </p>
                </div>

                <div className="bg-[#FFECC7]/50 p-4 rounded-xl border border-[#FFD9A3] space-y-1.5">
                  <span className="bg-[#855A1B] text-white font-bold text-[10px] px-2 py-0.5 rounded-full">
                    3단계
                  </span>
                  <h5 className="font-bold text-[#2D241E] text-xs">Code.gs 코드 붙여넣기 및 저장</h5>
                  <p className="text-xs text-[#6D5D53] leading-relaxed">
                    상단 탭에서 <strong>[Code.gs 코드 복사]</strong> 버튼을 클릭 후 앱스 스크립트에 붙여놓고 💾(저장) 버튼을 누릅니다.
                  </p>
                </div>

                <div className="bg-[#FFECC7]/50 p-4 rounded-xl border border-[#FFD9A3] space-y-1.5">
                  <span className="bg-[#855A1B] text-white font-bold text-[10px] px-2 py-0.5 rounded-full">
                    4단계
                  </span>
                  <h5 className="font-bold text-[#2D241E] text-xs">웹 앱 배포 설정 (중요 ⭐)</h5>
                  <p className="text-xs text-[#6D5D53] leading-relaxed">
                    우측 상단 <strong>[배포] → [새 배포] → [웹 앱]</strong>을 선택하고, 액세스 권한을 <strong className="text-[#00695C]">"모든 사용자 (Anyone)"</strong>로 설정합니다.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-[#E0F2F1] border border-[#B2DFDB] rounded-xl text-xs text-[#004D40] space-y-1">
                <strong className="font-bold text-[#00695C] block">🔒 권한 승인 안내 (경고창 해결 방법)</strong>
                <p>
                  배포 시 "Google에서 이 앱을 검증하지 않았습니다" 창이 나오면 <strong>[Advanced(고급)] → [Go to 무제 프로젝트(이동)] → [Allow(허용)]</strong>을 순서대로 누르면 안전하게 완성됩니다!
                </p>
              </div>
            </div>
          )}

          {/* Active Tab: Code.gs */}
          {activeTab === 'codegs' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-[#2D241E] text-sm">Code.gs 소스 코드</h4>
                  <p className="text-xs text-[#6D5D53]">Apps Script 편집기의 Code.gs 파일에 원클릭 붙여넣기 하세요.</p>
                </div>
                <button
                  onClick={() => handleCopy(CODE_GS_CONTENT, 'codegs')}
                  className="px-4 py-2 bg-[#00695C] hover:bg-[#004D40] text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
                >
                  {copiedCodeGs ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedCodeGs ? '복사 완료!' : 'Code.gs 코드 전체 복사'}</span>
                </button>
              </div>

              <pre className="bg-[#2D241E] text-[#FFD9A3] p-4 rounded-xl text-xs font-mono leading-relaxed overflow-x-auto max-h-96 border border-[#4A3B31]">
                {CODE_GS_CONTENT}
              </pre>
            </div>
          )}

          {/* Active Tab: Index.html */}
          {activeTab === 'indexhtml' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-[#2D241E] text-sm">Index.html 소스 코드 (선택사항)</h4>
                  <p className="text-xs text-[#6D5D53]">단독 가벼운 HTML 웹앱 형태로 활용할 때 사용하는 프론트엔드 코드입니다.</p>
                </div>
                <button
                  onClick={() => handleCopy(INDEX_HTML_CONTENT, 'indexhtml')}
                  className="px-4 py-2 bg-[#00695C] hover:bg-[#004D40] text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
                >
                  {copiedIndexHtml ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedIndexHtml ? '복사 완료!' : 'Index.html 코드 전체 복사'}</span>
                </button>
              </div>

              <pre className="bg-[#2D241E] text-[#B2DFDB] p-4 rounded-xl text-xs font-mono leading-relaxed overflow-x-auto max-h-96 border border-[#4A3B31]">
                {INDEX_HTML_CONTENT}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
