// ============================================================
// Firebase 프로젝트 설정
// ------------------------------------------------------------
// Firebase 콘솔(console.firebase.google.com) > 프로젝트 설정(⚙) >
// "일반" 탭 > 하단 "내 앱" > 웹 앱(</>) 에서 아래 형태의 코드를
// 확인할 수 있음. 그 값을 아래 객체에 그대로 붙여넣을 것.
// 자세한 단계는 README.md의 "1. Firebase 프로젝트 만들기" 참고.
// ============================================================
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyCo4Vyjl1mgRozbFE_GDJDyFt9zfjvKPJ0",
  authDomain: "workout-log-9a347.firebaseapp.com",
  projectId: "workout-log-9a347",
  storageBucket: "workout-log-9a347.firebasestorage.app",
  messagingSenderId: "753523135543",
  appId: "1:753523135543:web:c0ff369e82653b4504dbb2"
};

// 진입(아이디/비밀번호) 전용 — Megaline 대시보드 공용 로그인 프로젝트.
// 계정 추가 · 비밀번호 변경은 이 프로젝트의 Firebase 콘솔 > Authentication에서 관리함.
window.LOGIN_FIREBASE_CONFIG = {
  apiKey: "AIzaSyCTys1CFNFWjJZqP9mbH9Y_xSpIndyO-ew",
  authDomain: "megaline-htv-market-report.firebaseapp.com",
  projectId: "megaline-htv-market-report",
  storageBucket: "megaline-htv-market-report.firebasestorage.app",
  messagingSenderId: "1073599287472",
  appId: "1:1073599287472:web:056ecdce57ded3afe2eb75"
};
