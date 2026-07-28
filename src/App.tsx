import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ExternalLinksBanner } from './components/ExternalLinksBanner';
import { RecommendedBooks } from './components/RecommendedBooks';
import { ReadingForm } from './components/ReadingForm';
import { ReadingLogList } from './components/ReadingLogList';
import { GasGuideModal } from './components/GasGuideModal';

import { RecommendedBook, ReadingLog } from './types';
import { INITIAL_RECOMMENDED_BOOKS } from './data/mockBooks';
import { INITIAL_READING_LOGS } from './data/mockLogs';

export default function App() {
  const [activeTab, setActiveTab] = useState<'recommendations' | 'form' | 'logs' | 'gasGuide'>(
    'recommendations'
  );

  // Recommended Books State
  const [books, setBooks] = useState<RecommendedBook[]>(() => {
    const saved = localStorage.getItem('grade5_books');
    return saved ? JSON.parse(saved) : INITIAL_RECOMMENDED_BOOKS;
  });

  // Reading Logs State
  const [logs, setLogs] = useState<ReadingLog[]>(() => {
    const saved = localStorage.getItem('grade5_logs');
    return saved ? JSON.parse(saved) : INITIAL_READING_LOGS;
  });

  // Google Apps Script Web App URL
  const [gasWebAppUrl, setGasWebAppUrl] = useState<string>(() => {
    return localStorage.getItem('grade5_gas_url') || '';
  });

  const [prefilledBookTitle, setPrefilledBookTitle] = useState<string>('');

  // LocalStorage Persist
  useEffect(() => {
    localStorage.setItem('grade5_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('grade5_logs', JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    localStorage.setItem('grade5_gas_url', gasWebAppUrl);
  }, [gasWebAppUrl]);

  // Handler: Select a book from recommendations to review
  const handleSelectBookForReview = (bookTitle: string) => {
    setPrefilledBookTitle(bookTitle);
    setActiveTab('form');
  };

  // Handler: Add new recommended book (teacher)
  const handleAddBook = (newBookData: Omit<RecommendedBook, 'id'>) => {
    const newBook: RecommendedBook = {
      ...newBookData,
      id: `book-${Date.now()}`,
    };
    setBooks((prev) => [newBook, ...prev]);
  };

  // Handler: Delete log
  const handleDeleteLog = (id: string) => {
    setLogs((prev) => prev.filter((log) => log.id !== id));
  };

  // Handler: Submit new reading log
  const handleSubmitLog = async (logData: Omit<ReadingLog, 'id' | 'timestamp'>) => {
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;

    const newLog: ReadingLog = {
      ...logData,
      id: `log-${Date.now()}`,
      timestamp: formattedDate,
    };

    // Save locally
    setLogs((prev) => [newLog, ...prev]);

    // Send to Google Apps Script if URL exists
    let gasMessage = '로컬 데이터베이스에 저장되었습니다.';

    if (gasWebAppUrl && gasWebAppUrl.trim().startsWith('http')) {
      try {
        const payload = {
          grade: newLog.grade,
          classNum: newLog.classNum,
          studentNum: newLog.studentNum,
          studentName: newLog.studentName,
          bookTitle: newLog.bookTitle,
          readingAmount: newLog.readingAmount,
          starRating: newLog.starRating,
          review: newLog.review,
          favoriteQuote: newLog.favoriteQuote || '',
          studentId: `5학년 ${newLog.classNum}반 ${newLog.studentNum}번`,
        };

        // Use no-cors or standard fetch for GAS Web Apps
        await fetch(gasWebAppUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8',
          },
          body: JSON.stringify(payload),
        });

        gasMessage = '구글 시트 및 앱에 성공적으로 저장되었습니다!';
      } catch (err) {
        console.warn('Google Sheet Sync Warning:', err);
        gasMessage = '앱에 저장되었으나 구글 시트 전송 중 네트워크 확인이 필요합니다.';
      }
    }

    return { success: true, message: gasMessage };
  };

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-slate-800 font-sans flex flex-col selection:bg-amber-200 selection:text-amber-900">
      {/* Header Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isGasConnected={Boolean(gasWebAppUrl && gasWebAppUrl.trim())}
        logCount={logs.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 sm:py-8 space-y-8">
        {/* Recommended Libraries & Portal Banner */}
        <ExternalLinksBanner />

        {/* Tab Views */}
        {activeTab === 'recommendations' && (
          <RecommendedBooks
            books={books}
            onSelectBookForReview={handleSelectBookForReview}
            onAddBook={handleAddBook}
          />
        )}

        {activeTab === 'form' && (
          <ReadingForm
            recommendedBooks={books}
            prefilledBookTitle={prefilledBookTitle}
            onSubmitLog={handleSubmitLog}
            gasWebAppUrl={gasWebAppUrl}
          />
        )}

        {activeTab === 'logs' && (
          <ReadingLogList logs={logs} onDeleteLog={handleDeleteLog} />
        )}

        {activeTab === 'gasGuide' && (
          <GasGuideModal
            gasWebAppUrl={gasWebAppUrl}
            onSaveGasUrl={(url) => setGasWebAppUrl(url)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-amber-100/60 border-t border-amber-200/80 py-8 text-center text-xs text-amber-900 space-y-2 mt-12">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-extrabold bg-amber-500 text-white px-2 py-0.5 rounded-md">
              초등 5학년
            </span>
            <span className="font-black text-amber-950">
              인문학 & 독서 교육 지원 웹앱
            </span>
          </div>

          <p className="text-amber-800/80 text-[11px]">
            구글 시트(Google Sheets) & 구글 앱스 스크립트(Google Apps Script) 실시간 자동 연동
          </p>

          <div className="flex items-center gap-3 font-bold text-amber-900">
            <a
              href="https://ebook.gne.go.kr"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline text-emerald-800"
            >
              경남교육청 아이좋아 전자도서관
            </a>
            <span>·</span>
            <a
              href="https://www.read365.edunet.net"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline text-sky-800"
            >
              독서로
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
