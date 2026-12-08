/*
 * 프로젝트 상세 데이터 편집 안내
 * - images 배열에 이미지 경로와 해당 이미지가 보일 때 오른쪽에 표시할 설명을 추가하세요.
 * - 예시 이미지는 4개로 구성되어 있습니다. 필요한 만큼 추가하거나 삭제할 수 있습니다.
 * - dateStart / dateEnd에 프로젝트 시작일과 종료일을 입력하세요.
 * - GitHub / YouTube URL은 없으면 빈 문자열로 둡니다. 둘 다 비어 있으면 하단 링크 영역 전체가 숨겨집니다.
 */
window.projectDetails = {
  utility1: {
    title: "Utility 1",
    dateStart: "2024-01-01",
    dateEnd: "2024-01-31",
    category: "UTILITY",
    images: [
      { src: "./components/bg.png", alt: "Utility 1 프로젝트 대표 이미지", heading: "프로젝트 소개", description: "프로젝트의 목적과 제작 배경을 소개해 주세요." },
      { src: "./components/bg.png", alt: "Utility 1 화면 구성", heading: "화면 구성", description: "주요 화면의 구성과 사용자 인터페이스에 관한 설명을 입력해 주세요." },
      { src: "./components/bg.png", alt: "Utility 1 주요 기능", heading: "주요 기능", description: "핵심 기능과 실제 동작 방식에 관한 설명을 입력해 주세요." },
      { src: "./components/bg.png", alt: "Utility 1 제작 과정", heading: "제작 과정 및 결과", description: "개발 과정에서 담당한 작업과 최종 결과를 소개해 주세요." }
    ],
    github: "",
    youtube: "",
    youtubeTitle: "프로젝트 영상",
    youtubeDescription: "프로젝트 시연 및 제작 과정 영상"
  },
  utility2: {
    title: "Utility 2",
    dateStart: "2024-02-01",
    dateEnd: "2024-02-29",
    category: "UTILITY",
    images: [
      { src: "./components/bg.png", alt: "Utility 2 프로젝트 대표 이미지", heading: "프로젝트 소개", description: "프로젝트의 목적과 제작 배경을 소개해 주세요." },
      { src: "./components/bg.png", alt: "Utility 2 화면 구성", heading: "화면 구성", description: "주요 화면의 구성과 사용자 인터페이스에 관한 설명을 입력해 주세요." },
      { src: "./components/bg.png", alt: "Utility 2 주요 기능", heading: "주요 기능", description: "핵심 기능과 실제 동작 방식에 관한 설명을 입력해 주세요." },
      { src: "./components/bg.png", alt: "Utility 2 제작 과정", heading: "제작 과정 및 결과", description: "개발 과정에서 담당한 작업과 최종 결과를 소개해 주세요." }
    ],
    github: "",
    youtube: "",
    youtubeTitle: "프로젝트 영상",
    youtubeDescription: "프로젝트 시연 및 제작 과정 영상"
  },
  game1: {
    title: "Game 1",
    dateStart: "2024-03-01",
    dateEnd: "2024-03-31",
    category: "GAME",
    images: [
      { src: "./components/bg.png", alt: "Game 1 게임 대표 이미지", heading: "프로젝트 소개", description: "게임의 콘셉트와 기획 의도, 핵심 플레이 경험을 소개해 주세요." },
      { src: "./components/bg.png", alt: "Game 1 게임 플레이", heading: "게임 플레이", description: "게임의 핵심 시스템과 플레이 흐름에 관한 설명을 입력해 주세요." },
      { src: "./components/bg.png", alt: "Game 1 아트 및 디자인", heading: "아트 및 디자인", description: "캐릭터, 배경, UI 등 시각 요소의 디자인 방향을 소개해 주세요." },
      { src: "./components/bg.png", alt: "Game 1 제작 결과", heading: "제작 과정 및 결과", description: "담당한 작업과 개발 과정, 최종 결과를 소개해 주세요." }
    ],
    github: "",
    youtube: "",
    youtubeTitle: "프로젝트 영상",
    youtubeDescription: "게임 플레이 및 제작 과정 영상"
  },
  game2: {
    title: "Game 2",
    dateStart: "2024-04-01",
    dateEnd: "2024-04-30",
    category: "GAME",
    images: [
      { src: "./components/bg.png", alt: "Game 2 게임 대표 이미지", heading: "프로젝트 소개", description: "게임의 콘셉트와 기획 의도, 핵심 플레이 경험을 소개해 주세요." },
      { src: "./components/bg.png", alt: "Game 2 게임 플레이", heading: "게임 플레이", description: "게임의 핵심 시스템과 플레이 흐름에 관한 설명을 입력해 주세요." },
      { src: "./components/bg.png", alt: "Game 2 아트 및 디자인", heading: "아트 및 디자인", description: "캐릭터, 배경, UI 등 시각 요소의 디자인 방향을 소개해 주세요." },
      { src: "./components/bg.png", alt: "Game 2 제작 결과", heading: "제작 과정 및 결과", description: "담당한 작업과 개발 과정, 최종 결과를 소개해 주세요." }
    ],
    github: "",
    youtube: "",
    youtubeTitle: "프로젝트 영상",
    youtubeDescription: "게임 플레이 및 제작 과정 영상"
  },
  utility3: {
    title: "Utility 3",
    dateStart: "2024-05-01",
    dateEnd: "2024-05-31",
    category: "UTILITY",
    images: [
      { src: "./components/bg.png", alt: "Utility 3 프로젝트 대표 이미지", heading: "프로젝트 소개", description: "프로젝트의 목적과 제작 배경을 소개해 주세요." },
      { src: "./components/bg.png", alt: "Utility 3 화면 구성", heading: "화면 구성", description: "주요 화면의 구성과 사용자 인터페이스에 관한 설명을 입력해 주세요." },
      { src: "./components/bg.png", alt: "Utility 3 주요 기능", heading: "주요 기능", description: "핵심 기능과 실제 동작 방식에 관한 설명을 입력해 주세요." },
      { src: "./components/bg.png", alt: "Utility 3 제작 과정", heading: "제작 과정 및 결과", description: "개발 과정에서 담당한 작업과 최종 결과를 소개해 주세요." }
    ],
    github: "",
    youtube: "",
    youtubeTitle: "프로젝트 영상",
    youtubeDescription: "프로젝트 시연 및 제작 과정 영상"
  }
};
