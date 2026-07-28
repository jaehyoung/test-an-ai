/**
 * Google Apps Script (Code.gs) & Index.html Template Generator
 * Includes detailed Korean step-by-step documentation at the top of the file.
 */

export const GAS_STEP_BY_STEP_GUIDE = `
================================================================
  [초보 교사를 위한 구글 시트 & Apps Script 웹앱 실행 안내]
================================================================

📌 1단계: 구글 드라이브에서 구글 시트 생성하기
  1. 구글 드라이브(https://drive.google.com) 접속 로그인
  2. [새로 만들기] 버튼 클릭 -> [Google 스프레드시트] 클릭
  3. 시트 제목을 "5학년 인문학 독서 기록장 DB"로 변경
  4. 시트 첫 번째 행(1행)에 다음 열 제목들을 순서대로 작성해 주세요:
     A1: 제출시간 | B1: 학번 | C1: 학생이름 | D1: 도서제목 | E1: 읽은분량 | F1: 별점 | G1: 독서감상평 | H1: 인상깊은구절

📌 2단계: Apps Script(앱스 스크립트) 편집기 열기
  1. 생성한 구글 시트 상단 메뉴에서 [확장 프로그램] -> [Apps Script] 클릭
  2. 편집기 창이 뜨면 기존에 적혀있는 'function myFunction() {}' 내용을 모두 삭제합니다.

📌 3단계: Code.gs 코드 붙여넣기
  1. 아래 제공된 [Code.gs 코드 복사] 버튼을 누릅니다.
  2. Apps Script 편집기의 Code.gs 파일에 붙여넣습니다.
  3. 상단💾(저장) 아이콘 클릭 (단축키: Ctrl + S / Cmd + S)

📌 4단계: 웹 앱으로 배포하기
  1. 우측 상단 파란색 [배포] 버튼 -> [새 배포] 클릭
  2. 유형 선택(톱니바퀴 아이콘) -> [웹 앱] 선택
  3. 설정 항목 입력:
     - 설명: 5학년 독서기록장 웹앱 v1.0
     - 다음 사용자 권한으로 실행: "나 (내 구글 계정)"
     - 액세스 권한 있는 사용자: "모든 사용자 (Anyone)" ⭐ (중요: 학생들이 로그인 없이도 기록할 수 있게 합니다)
  4. 하단 [배포] 버튼 클릭

📌 5단계: 권한 승인하기 (처음 1회만 발생)
  1. [액세스 승인] 클릭 -> 본인 구글 계정 선택
  2. "Google에서 이 앱을 검증하지 않았습니다" 경고창이 나오면 하단의 [Advanced (고급)] 클릭
  3. [Go to 무제 프로젝트 (unsafe) / 프로젝트 이동] 클릭
  4. [Allow (허용)] 클릭

📌 6단계: 웹앱 URL 복사 및 활용
  1. 배포 완료 후 나온 '웹 앱 URL'을 복사합니다.
  2. 학급 홈페이지, 알리미, 패들렛, 혹은 본 웹앱의 [선생님 설정]에 URL을 등록하면
     학생들이 작성한 모든 기록이 선생님의 구글 시트에 실시간 자동 누적 저장됩니다!
`;

export const CODE_GS_CONTENT = `/**
 * ================================================================================
 * [초등 5학년 인문학 독서 기록장 - Google Apps Script (Code.gs)]
 * 
 * 🛠️ [실행 및 배포 가이드]
 * 1. 구글 시트 생성: 구글 드라이브에서 새 'Google 스프레드시트'를 만듭니다.
 * 2. 시트 헤더 설정: 1행(A1~H1)에 아래 항목을 작성합니다.
 *    [A1: 제출시간] [B1: 학번] [C1: 학생이름] [D1: 도서제목] [E1: 읽은분량] [F1: 별점] [G1: 독서감상평] [H1: 인상깊은구절]
 * 3. Apps Script 열기: 구글 시트 상단 [확장 프로그램] -> [Apps Script] 클릭
 * 4. 코드 붙여넣기: 이 파일의 전체 코드를 복사하여 Code.gs 에 붙여넣고 저장(Ctrl+S)합니다.
 * 5. 웹앱 배포:
 *    - 우측 상단 [배포] -> [새 배포] -> 톱니바퀴 [웹 앱] 선택
 *    - 다음 사용자 권한으로 실행: '나'
 *    - 액세스 권한 있는 사용자: '모든 사용자 (Anyone)' ⭐ (필수!)
 *    - [배포] 클릭 후 계정 권한 승인 (고급 -> 이동 -> 허용)
 * 6. 웹앱 URL 복사: 배포 후 제공되는 URL을 학생들에게 전달하거나 독서기록장 앱에 입력하세요.
 * ================================================================================
 */

// GET 요청 처리 (웹페이지 열기 or 데이터 조회)
function doGet(e) {
  // JSON API 조회 요청인 경우
  if (e && e.parameter && e.parameter.action === 'read') {
    return getLogsJsonResponse();
  }
  
  // HTML 웹앱 화면 렌더링
  return HtmlService.createTemplateFromFile('Index')
    .evaluate()
    .setTitle('📖 5학년 인문학 독서 기록장')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.5, maximum-scale=1.0, user-scalable=no')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// POST 요청 처리 (학생 데이터 제출 자동 저장)
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data;
    
    if (e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else {
      data = e.parameter;
    }
    
    var timestamp = new Date();
    var formattedDate = Utilities.formatDate(timestamp, "Asia/Seoul", "yyyy-MM-dd HH:mm:ss");
    
    // 데이터 행 추가 (A열~H열)
    sheet.appendRow([
      formattedDate,
      data.studentId || (data.grade + "학년 " + data.classNum + "반 " + data.studentNum + "번"),
      data.studentName || "",
      data.bookTitle || "",
      data.readingAmount || "",
      Number(data.starRating) || 5,
      data.review || "",
      data.favoriteQuote || ""
    ]);
    
    return ContentService
      .createTextOutput(JSON.stringify({ result: "success", message: "구글 시트에 성공적으로 저장되었습니다!" }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// 저장된 데이터 목록 JSON으로 반환
function getLogsJsonResponse() {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var rows = sheet.getDataRange().getValues();
  var logs = [];
  
  // 1행(헤더)을 제외하고 데이터 추출
  for (var i = 1; i < rows.length; i++) {
    var row = rows[i];
    if (row[0] || row[2]) { // 데이터가 있는 행만
      logs.push({
        id: "gs_" + i,
        timestamp: row[0] ? String(row[0]) : "",
        studentId: row[1] || "",
        studentName: row[2] || "",
        bookTitle: row[3] || "",
        readingAmount: row[4] || "",
        starRating: Number(row[5]) || 5,
        review: row[6] || "",
        favoriteQuote: row[7] || ""
      });
    }
  }
  
  return ContentService
    .createTextOutput(JSON.stringify({ result: "success", data: logs }))
    .setMimeType(ContentService.MimeType.JSON);
}
`;

export const INDEX_HTML_CONTENT = `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>5학년 인문학 독서 기록장</title>
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- FontAwesome Icons -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <style>
    @import url('https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css');
    body { font-family: 'Pretendard', sans-serif; background-color: #FFFDF7; }
  </style>
</head>
<body class="text-slate-800 pb-12">

  <!-- 헤더 -->
  <header class="bg-gradient-to-r from-amber-400 via-amber-300 to-orange-300 p-6 shadow-md text-center rounded-b-3xl">
    <div class="max-w-2xl mx-auto">
      <span class="inline-block bg-white/80 text-amber-900 font-bold px-3 py-1 rounded-full text-xs mb-2">
        🎒 초등학교 5학년 인문학 독서 교실
      </span>
      <h1 class="text-2xl sm:text-3xl font-black text-amber-950 flex items-center justify-center gap-2">
        <span>📖</span> 마음을 키우는 독서 기록장
      </h1>
      <p class="text-amber-900 text-sm mt-1">책 속에서 만난 지혜와 생각을 차곡차곡 기록해요!</p>
    </div>
  </header>

  <!-- 메인 컨테이너 -->
  <main class="max-w-2xl mx-auto px-4 mt-6">

    <!-- 빠르게 이동하는 추천 링크 -->
    <div class="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 mb-6 shadow-sm">
      <h3 class="font-bold text-amber-900 text-sm mb-2 flex items-center gap-1.5">
        <i class="fa-solid fa-link text-amber-600"></i> 선생님 추천 전자도서관 & 독서 사이트
      </h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <a href="https://ebook.gne.go.kr" target="_blank" rel="noopener noreferrer" 
           class="bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-300 px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-colors shadow-xs">
          <span>📚 경남교육청 아이좋아 전자도서관</span>
          <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
        </a>
        <a href="https://www.read365.edunet.net" target="_blank" rel="noopener noreferrer" 
           class="bg-white hover:bg-sky-50 text-sky-700 border border-sky-300 px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between transition-colors shadow-xs">
          <span>🌐 독서로 (Reading Portal)</span>
          <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
        </a>
      </div>
    </div>

    <!-- 독서 감상 작성 폼 -->
    <div class="bg-white rounded-3xl p-6 shadow-xl border-2 border-amber-100">
      <h2 class="text-xl font-bold text-slate-800 border-b pb-3 mb-5 flex items-center gap-2">
        <span class="text-amber-500">✍️</span> 오늘 읽은 책 기록하기
      </h2>

      <form id="readingForm" onsubmit="handleFormSubmit(event)" class="space-y-4">
        
        <!-- 학번 및 이름 -->
        <div class="grid grid-cols-3 gap-2">
          <div>
            <label class="block text-xs font-bold text-slate-600 mb-1">반</label>
            <select id="classNum" required class="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-amber-400">
              <option value="1">1반</option>
              <option value="2">2반</option>
              <option value="3">3반</option>
              <option value="4">4반</option>
              <option value="5">5반</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-600 mb-1">번호</label>
            <input type="number" id="studentNum" placeholder="예: 15" min="1" max="40" required
                   class="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-amber-400">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-600 mb-1">이름</label>
            <input type="text" id="studentName" placeholder="예: 김독서" required
                   class="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-amber-400">
          </div>
        </div>

        <!-- 책 제목 -->
        <div>
          <label class="block text-xs font-bold text-slate-600 mb-1">읽은 책 제목 📖</label>
          <input type="text" id="bookTitle" placeholder="예: 자전거 도둑 (박완서)" required
                 class="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-amber-400">
        </div>

        <!-- 읽은 정도 -->
        <div>
          <label class="block text-xs font-bold text-slate-600 mb-1">얼마나 읽었나요? 📊</label>
          <select id="readingAmount" class="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-amber-400">
            <option value="다 읽었어요 (100%)">🎉 끝까지 다 읽었어요 (100%)</option>
            <option value="반 이상 읽었어요 (50%~90%)">📖 반 이상 재미있게 읽었어요</option>
            <option value="조금 읽었어요 (10%~40%)">🌱 차근차근 조금 읽었어요</option>
          </select>
        </div>

        <!-- 시각적 별점 클릭 폼 -->
        <div>
          <label class="block text-xs font-bold text-slate-600 mb-1">이 책의 별점 주기 ⭐️</label>
          <div class="flex items-center gap-1.5 p-3 bg-amber-50/60 rounded-2xl border border-amber-200/60 justify-center">
            <input type="hidden" id="starRating" value="5">
            <button type="button" onclick="setStar(1)" class="star-btn text-3xl text-amber-400 transition-transform hover:scale-125">★</button>
            <button type="button" onclick="setStar(2)" class="star-btn text-3xl text-amber-400 transition-transform hover:scale-125">★</button>
            <button type="button" onclick="setStar(3)" class="star-btn text-3xl text-amber-400 transition-transform hover:scale-125">★</button>
            <button type="button" onclick="setStar(4)" class="star-btn text-3xl text-amber-400 transition-transform hover:scale-125">★</button>
            <button type="button" onclick="setStar(5)" class="star-btn text-3xl text-amber-400 transition-transform hover:scale-125">★</button>
            <span id="starText" class="ml-2 font-bold text-amber-800 text-sm">5점 (최고의 책!)</span>
          </div>
        </div>

        <!-- 독서 감상평 -->
        <div>
          <label class="block text-xs font-bold text-slate-600 mb-1">
            독서 감상평 💭 <span class="font-normal text-slate-400">(인상 깊은 장면이나 내 생각을 적어보세요)</span>
          </label>
          <textarea id="review" rows="4" placeholder="책을 읽고 느낀 점, 주인공에게 하고 싶은 말, 나에게 남긴 질문 등을 솔직하게 작성해요." required
                    class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-amber-400 resize-none"></textarea>
        </div>

        <!-- 제출 버튼 -->
        <button type="submit" id="submitBtn"
                class="w-full py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black text-base rounded-2xl shadow-lg hover:shadow-xl transition-all transform active:scale-98 flex items-center justify-center gap-2">
          <span>✨ 구글 시트에 독서록 제출하기</span>
        </button>

      </form>
    </div>
  </main>

  <script>
    let currentRating = 5;
    const ratingTexts = {
      1: "1점 (아쉬워요)",
      2: "2점 (보통이에요)",
      3: "3점 (재밌어요)",
      4: "4점 (유익해요!)",
      5: "5점 (최고의 책! ⭐)"
    };

    function setStar(rating) {
      currentRating = rating;
      document.getElementById('starRating').value = rating;
      document.getElementById('starText').innerText = ratingTexts[rating];
      
      const btns = document.querySelectorAll('.star-btn');
      btns.forEach((btn, idx) => {
        if (idx < rating) {
          btn.classList.add('text-amber-400');
          btn.classList.remove('text-slate-300');
        } else {
          btn.classList.remove('text-amber-400');
          btn.classList.add('text-slate-300');
        }
      });
    }

    function handleFormSubmit(e) {
      e.preventDefault();
      const btn = document.getElementById('submitBtn');
      btn.disabled = true;
      btn.innerText = "⏳ 구글 시트에 저장 중...";

      const data = {
        grade: "5",
        classNum: document.getElementById('classNum').value,
        studentNum: document.getElementById('studentNum').value,
        studentName: document.getElementById('studentName').value,
        bookTitle: document.getElementById('bookTitle').value,
        readingAmount: document.getElementById('readingAmount').value,
        starRating: currentRating,
        review: document.getElementById('review').value
      };

      google.script.run
        .withSuccessHandler(function(response) {
          alert("🎉 독서록이 구글 시트에 안전하게 저장되었습니다!");
          document.getElementById('readingForm').reset();
          setStar(5);
          btn.disabled = false;
          btn.innerHTML = "<span>✨ 구글 시트에 독서록 제출하기</span>";
        })
        .withFailureHandler(function(error) {
          alert("저장 중 오류가 발생했습니다: " + error);
          btn.disabled = false;
          btn.innerHTML = "<span>✨ 구글 시트에 독서록 제출하기</span>";
        })
        .doPost(data);
    }
  </script>
</body>
</html>
`;
