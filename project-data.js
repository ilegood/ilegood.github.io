/*
 * Portfolio project data
 * 이미지가 실제 UI 캡처가 아닌 프로젝트 커버인 경우 caption에 구분해 표시합니다.
 */
window.projectDetails = {
  arcadia: {
    title: "아카디아(Arcadia) - 졸업작품",
    periodLabel: "2026.08.24 – 2026.10.19",
    dateLabel: "2026.08.24 – 2026.10.19",
    tags: ["개인", "게임", "모델링", "게임 구현"],
    category: "GAME",
    images: [
      {
        src: "./components/project-covers/arcadia.svg",
        alt: "아카디아 졸업작품 프로젝트 커버",
        caption: "프로젝트 커버",
        heading: "아카디아(Arcadia) - 졸업작품",
        description: "졸업작품으로 진행한 디자인·개발 프로젝트야. 담당 역할은 모델링 및 게임 구현이야."
      }
    ],
    live: "https://canva.link/nny0ijn34ndjl7i",
    liveTitle: "프로젝트 결과물",
    liveDescription: "Canva에 정리한 졸업작품 자료 확인"
  },
  arcanaBrew: {
    title: "아르카나 브루 (Arcana Brew)",
    periodLabel: "2026.03.10 – 2026.06.10",
    dateLabel: "2026.03.10 – 2026.06.10",
    tags: ["팀", "게임", "게임 엔진", "환경 구성", "보스 모델링"],
    category: "GAME",
    images: [
      {
        src: "./components/project-covers/arcana-brew.svg",
        alt: "아르카나 브루 프로젝트 커버",
        caption: "프로젝트 커버",
        heading: "아르카나 브루 (Arcana Brew)",
        description: "팀으로 진행한 디자인·개발 프로젝트야. 게임 엔진 구현과 환경 구성, 보스 몬스터 모델링을 담당했어."
      }
    ],
    live: "https://canva.link/jr3ph6f32lqjpfz",
    liveTitle: "프로젝트 결과물",
    liveDescription: "Canva에 정리한 프로젝트 자료 확인"
  },
  growFarm: {
    title: "그로우 팜 (Grow Farm)",
    periodLabel: "2025.03.11 – 2025.06.09",
    dateLabel: "2025.03.11 – 2025.06.09",
    tags: ["팀", "게임", "캐릭터 디자인"],
    category: "GAME",
    images: [
      {
        src: "./components/project-covers/grow-farm.svg",
        alt: "그로우 팜 프로젝트 커버",
        caption: "프로젝트 커버",
        heading: "그로우 팜 (Grow Farm)",
        description: "팀으로 진행한 디자인·개발 프로젝트야. 캐릭터 디자인 및 개발을 담당했어."
      }
    ],
    live: "https://canva.link/7vvvnqcaosfi4u4",
    liveTitle: "프로젝트 결과물",
    liveDescription: "Canva에 정리한 프로젝트 자료 확인"
  },
  blankspace: {
    title: "BlankSpace",
    periodLabel: "기간 미정",
    dateLabel: "기간 미정",
    tags: ["개인", "웹", "생산성"],
    category: "UTILITY",
    images: [
      {
        src: "./components/project-covers/blankspace.svg",
        alt: "BlankSpace 게임 창작 워크스페이스 대표 커버",
        caption: "프로젝트 콘셉트 커버",
        heading: "게임 창작자를 위한 올인원 워크스페이스",
        description: "세계관, 캐릭터 설정, 시스템 기획, 레퍼런스와 데이터 시트를 한곳에서 관리하는 웹 기반 창작 도구야. 문서 편집부터 관계도·세계관 지도·게임 플로우차트·아이템 시트까지 게임 제작에 필요한 작업 공간을 하나의 서비스로 묶었어.\n\n주요 기능: 계층형 프로젝트/폴더 관리, Tiptap 기반 다중 페이지 문서 편집, 500ms 디바운스 자동 저장, 문서 간 내부 링크와 백링크, 특수 편집기, PNG 내보내기, Ctrl/Cmd + K 통합 검색.\n\n기술: React 19, TypeScript, Vite, Tailwind CSS, Tiptap, React Flow, IndexedDB(idb-keyval), LocalStorage fallback, html-to-image."
      }
    ],
    github: "https://github.com/ilegood/BlankSpace"
  },
  peepedia: {
    title: "Peepedia · 짹과사전",
    periodLabel: "기간 미정",
    dateLabel: "기간 미정",
    tags: ["개인", "웹", "도감"],
    category: "UTILITY",
    images: [
      {
        src: "./components/project-covers/peepedia.svg",
        alt: "Peepedia 온라인 새 도감 대표 커버",
        caption: "프로젝트 콘셉트 커버",
        heading: "새의 사진과 소리, 생태 정보를 모은 온라인 도감",
        description: "다양한 새의 정보를 탐색할 수 있도록 만든 온라인 새 도감이야. 새 목록과 상세 정보, 검색·정렬·페이지네이션을 제공하고 사진 갤러리, 라이트박스, 울음소리 플레이어, 서식지 정보 등을 한 화면 흐름으로 연결했어.\n\n데이터는 종별 JSON으로 관리하고 별도 검증 스크립트로 데이터와 미디어 경로를 검사하도록 구성했어. Vitest와 Testing Library 기반 테스트도 포함돼 있어. 현재 저장소의 새 데이터는 개발용 45종 테스트 데이터이므로 실제 서비스용 데이터와 사진은 별도 보완이 필요해.\n\n기술: React 19, TypeScript, Vite, React Router, Tailwind CSS 4, Vitest, Testing Library."
      }
    ],
    github: "https://github.com/ilegood/Peepedia"
  },
  geulssedam: {
    title: "Geulssedam · 글씨담",
    periodLabel: "기간 미정",
    dateLabel: "기간 미정",
    tags: ["개인", "웹", "폰트 제작"],
    category: "UTILITY",
    images: [
      {
        src: "./components/project-covers/geulssedam.svg",
        alt: "글씨담 손글씨 폰트 제작 서비스 대표 커버",
        caption: "프로젝트 콘셉트 커버",
        heading: "내 손글씨를 실제 폰트 파일로",
        description: "사용자가 템플릿을 내려받아 글자를 작성한 뒤 투명 PNG로 업로드하면, 품질 검증과 이미지 처리 과정을 거쳐 TTF·WOFF2 폰트로 만드는 웹 서비스야.\n\n10×10 표준 템플릿, 글자 칸 단위의 해상도·투명 배경·빈 칸·잘림·획 두께·가이드선 검증, 칸 분할, 벡터화, 폰트 빌드 파이프라인으로 구성돼. 비회원 임시 토큰 방식과 업로드 파일의 7일 후 자동 삭제도 설계 항목에 포함되어 있어. README 기준 자동 삭제와 일부 마무리 작업은 아직 로드맵에 남아 있어.\n\n기술: React, TypeScript, Vite, Python, FastAPI, OpenCV, Pillow, NumPy, fontTools, Docker Compose, pytest."
      }
    ],
    github: "https://github.com/ilegood/Geulssedam",
    live: "https://ilegood.github.io/Geulssedam/",
    liveTitle: "Live Demo",
    liveDescription: "GitHub Pages에 배포된 프런트엔드"
  },
  hallae: {
    title: "할래말래",
    periodLabel: "2026.03.16 – 2026.04.20",
    dateLabel: "2026.03.16 – 2026.04.20",
    tags: ["팀", "웹", "커뮤니티", "실시간 채팅"],
    category: "UTILITY",
    images: [
      {
        src: "https://raw.githubusercontent.com/ilegood/hlml-server/main/images/main.png",
        alt: "할래말래 메인 및 모임 탐색 화면",
        heading: "관심사 기반 모임 커뮤니티",
        description: "관심사가 비슷한 사람들과 함께할 모임을 만들고 참여하는 커뮤니티 웹 서비스야. 지역·일정·카테고리 등을 기준으로 모임을 탐색하고, 모임 생성과 참여부터 게시글·댓글, 프로필 관리까지 이어지는 흐름을 제공해."
      },
      {
        src: "https://raw.githubusercontent.com/ilegood/hlml-server/main/images/register.png",
        alt: "할래말래 회원가입 화면",
        heading: "회원 인증과 사용자 관리",
        description: "회원가입, 로그인, 이메일 인증, JWT 기반 인증을 구현했어. 비밀번호는 bcrypt로 암호화하고 사용자 프로필과 관심사 정보를 관리해."
      },
      {
        src: "https://raw.githubusercontent.com/ilegood/hlml-server/main/images/post.png",
        alt: "할래말래 모임 게시글 화면",
        heading: "모임 게시글과 커뮤니티",
        description: "모임 중심으로 게시글·댓글·대댓글, 좋아요, 이미지 첨부, 신고와 차단 기능을 구성했어. 모임의 모집 정보와 참여 인원도 함께 관리해."
      },
      {
        src: "https://raw.githubusercontent.com/ilegood/hlml-server/main/images/chatRoom.png",
        alt: "할래말래 실시간 채팅 화면",
        heading: "Socket.IO 기반 실시간 소통",
        description: "모임별 채팅방과 1:1 DM을 제공하고 메시지 저장·수정·삭제·답장·이모지 반응·읽음 상태를 관리해.\n\n3인 팀 프로젝트이며 저장소 README에 기재된 담당 분야는 Full-Stack Development야.\n\n기술: React, Vite, Node.js, Express, MySQL, JWT, bcrypt, Socket.IO, Cloudinary, Docker, Fly.io, Vercel."
      }
    ],
    github: "https://github.com/ilegood/hlml-client",
    githubServer: "https://github.com/ilegood/hlml-server",
    live: "https://hlml-bice.vercel.app/"
  },
  doNotPlay: {
    title: "Do Not Play This Game",
    periodLabel: "기간 미정",
    dateLabel: "기간 미정",
    tags: ["개인", "게임", "JavaScript", "Canvas"],
    category: "GAME",
    images: [
      {
        src: "./components/project-covers/donot.svg",
        alt: "Do Not Play This Game 브라우저 탄막 생존 게임 대표 커버",
        caption: "프로젝트 콘셉트 커버",
        heading: "게임 자체가 플레이어를 방해하는 탄막 생존 게임",
        description: "플레이어는 탄막을 피하며 최대한 오래 생존해야 하지만, 이 게임은 적의 공격만으로 플레이어를 압박하지 않아. 게임 시스템이 직접 시야, 조작, UI, 플레이 공간을 교란하는 이벤트를 발생시켜 익숙한 게임 인터페이스 자체를 위협 요소로 바꾸는 것이 핵심 콘셉트야.\n\nWindows 98 스타일의 데스크톱과 창 UI를 연출하고, 팝업·가짜 업데이트·스크롤바 오류·화면 노이즈 등 다양한 방해 이벤트를 게임 플레이에 결합했어.\n\n기술: HTML, CSS, JavaScript, HTML5 Canvas, Web Audio API. 외부 라이브러리 없이 구현한 브라우저 게임이야."
      }
    ],
    github: "https://github.com/ilegood/Do-Not-Play-This-Game",
    live: "https://ilegood.github.io/Do-Not-Play-This-Game/",
    liveTitle: "Play Demo",
    liveDescription: "README에 기재된 브라우저 플레이 링크"
  }
};
