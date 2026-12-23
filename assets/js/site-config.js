/* =========================================================
   K-TECK 홈페이지 설정 파일
   ---------------------------------------------------------
   전화번호·이메일·주소·카카오톡 채널 주소·케이텍몰 주소 등
   사이트 전체에 쓰이는 값을 이 파일 한 곳에서 관리합니다.
   (HTML을 몰라도 아래 값만 바꾸면 사이트 전체에 반영됩니다.)

   ▶ 카카오톡 문의 연결 방법 (기능 1)
     - 카카오 채널 주소:  kakao.channelUrl  예) "https://pf.kakao.com/_abcde"
     - 카카오 오픈채팅 주소: kakao.openChatUrl 예) "https://open.kakao.com/o/sXXXXXX"
     - 지금은 카카오톡 채널 홈(https://pf.kakao.com/_IHleT)으로 연결되어 있습니다.
     - 주소를 바꾸면 사이트 전 페이지의 카카오톡 문의 버튼(플로팅 버튼·문의하기 카드)이 그 주소로 연결됩니다.
   ========================================================= */
window.KTECK_CONFIG = {
  company: {
    name: "케이텍",
    nameEn: "K-TECK",
    tagline: "환경측정·가스분석 계측기기 전문",
    tel: "02-3391-2200",
    fax: "02-3391-2300",
    email: "rkh647@gmail.com",
    address: "경기도 의정부시 배꽃길 7 더리브센텀스퀘어 2동 707호",
    addressShort: "의정부시 배꽃길 7 더리브센텀스퀘어 2동 707호",
    bizNo: "",            // 사업자등록번호가 확인되면 입력하세요. (비어 있으면 표시되지 않습니다)
    ceo: "유광현",
    hours: ""             // 예) "평일 09:00 ~ 18:00" — 비어 있으면 표시되지 않습니다
  },

  /* ---- 카카오톡 문의 (기능 1) ---- */
  kakao: {
    channelUrl: "https://pf.kakao.com/_IHleT",   // 카카오톡 채널 「실내공기질,대기질장비 판매업체 케이텍」
    openChatUrl: ""       // 카카오톡 오픈채팅방 주소
  },

  /* ---- 외부 링크 ---- */
  links: {
    mall: "https://kteckmall.cafe24.com",                                  // 케이텍몰(카페24)
    legacy: "https://www.k-teck.kr",                                       // 기존 홈페이지
    news: "https://www.k-teck.kr/bbs/board.php?bo_table=notice",           // 환경뉴스
    directions: "https://map.naver.com/p/search/경기도 의정부시 배꽃길 7"
  },

  /* ---- 사이트 문구 ---- */
  site: {
    title: "케이텍(K-TECK) | 환경측정·가스분석 계측기기 전문",
    description: "환경측정·가스분석 계측기기와 소모품 공급, 환경부 형식승인 장비, 정도검사·수리 대행. 실내공기질·굴뚝·대기질·실험실 장비를 한 곳에서 상담하세요.",
    url: "https://k-teck.co.kr"
  }
};
