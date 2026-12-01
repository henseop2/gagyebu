// ① Firebase 콘솔 → 프로젝트 설정(톱니바퀴) → 일반 → 내 앱(웹 </>) 에서 보이는
//    firebaseConfig 값을 아래 { } 안에 그대로 붙여 넣으세요. (README 2단계)
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyDbT_X0Y0gNmaHXFBSrpo6exErWwunQ94Y",
  authDomain: "henseop-fa027.firebaseapp.com",
  projectId: "henseop-fa027",
  storageBucket: "henseop-fa027.firebasestorage.app",
  messagingSenderId: "1006927147093",
  appId: "1:1006927147093:web:8629d8188627675ee824dc"
};


// ② 캡쳐 읽기·AI 한 줄 평에 쓰는 Gemini 모델 이름 (보통은 바꾸지 않아도 돼요)
window.GEMINI_MODEL = "gemini-3.8-flash";
