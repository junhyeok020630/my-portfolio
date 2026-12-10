// 작성자: 최준혁
import {
  FaBookOpen, FaCertificate, FaCloud, FaCode, FaComments, FaCompass, FaDatabase,
  FaDisplay, FaGraduationCap, FaHandshake, FaLightbulb, FaMedal, FaServer, FaTrophy, FaUsers,
} from "react-icons/fa6";

export interface PortfolioImage {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

interface ProjectProblem {
  title: string;
  problem: string;
  solution: string;
  outcome: string;
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  period?: string;
  role: string;
  technology: string;
  category?: string;
  team?: string;
  result?: string;
  githubUrl?: string;
  thumbnail?: PortfolioImage;
  screenshots?: readonly PortfolioImage[];
  overview?: string;
  contribution?: string;
  responsibilities?: readonly string[];
  implementation?: readonly { title: string; description: string }[];
  techStack?: readonly { title: string; items: readonly string[] }[];
  problem?: string;
  solution?: string;
  outcome?: string;
  problemCases?: readonly ProjectProblem[];
  retrospective?: string;
}

// 실제 자료는 페이지 구성 확인 후 배포 전에 이 파일에 반영합니다.
export const profile: {
  name: string;
  firstName: string;
  lastName: string;
  initials: string;
  introduction: string;
  about: readonly string[];
  email?: string;
  phone?: string;
  githubUrl?: string;
  instagramUrl?: string;
  image?: PortfolioImage;
} = {
  name: "최준혁",
  firstName: "Jun Hyeok",
  lastName: "Choi",
  initials: "CJH",
  introduction: "한계에 부딪혀도 포기하지 않고 문제 해결을 향해 끊임없이 도전하는 개발자입니다",
  about: [
    "Spring Boot 기반 서버·API 개발부터 MSA 설계, 데이터 처리, AWS 배포까지 경험했습니다\n서비스 구조와 주요 설계 결정은 문서로 남기고, Swagger로 API 명세를 문서화해 변경 사항과 함께 관리하며 작업합니다",
    "React와 React Native 기반의 웹·모바일 화면 개발부터 컴포넌트 구성, 상태 관리, 화면 전환까지 경험했습니다\nVercel을 통한 웹 배포와 Expo를 통한 앱 배포도 경험했습니다",
  ],
  email: "legoboy02@gachon.ac.kr",
  phone: "010-2723-3558",
  githubUrl: "https://github.com/junhyeok020630",
  instagramUrl: "https://www.instagram.com/hyugi_ob3o/",
  image: {
    src: import.meta.env.BASE_URL + "portfolio_profile_img.jpg",
    alt: "최준혁 프로필 사진",
  },
};

export const workingStyles = [
  {
    icon: FaHandshake,
    title: "Team Collaboration",
    description: "팀장과 PM을 맡은 경험을 바탕으로 목표와 우선순위를 팀원과 공유하고, 필요한 논의를 먼저 시작합니다",
  },
  {
    icon: FaLightbulb,
    title: "Learning by Building",
    description: "기존 방식으로 풀기 어려운 문제를 만나면 필요한 기술을 학습하고, 프로젝트에 직접 적용해 해결책을 확인합니다",
  },
  {
    icon: FaCompass,
    title: "Service & Infrastructure Design",
    description: "서비스 간 요청 흐름과 운영 인프라를 함께 설계하는 데 관심이 있습니다",
  },
];

export const experiences = [
  {
    period: "2021.03 — 현재",
    icon: FaGraduationCap,
    title: "가천대학교 컴퓨터공학과",
    description: "재학 중",
  },
  {
    period: "2024.03 — 2024.09",
    icon: FaBookOpen,
    title: "코리아 IT 아카데미",
    description: "백엔드 트랙 수강",
  },
  {
    period: "2024.09",
    icon: FaCertificate,
    title: "SQLD 취득",
    description: "SQL 개발자 자격",
  },
  {
    period: "2025.12",
    icon: FaTrophy,
    title: "교내 P-실무 프로젝트 우수상",
    description: "Emoji-Diary로 수상",
  },
  {
    period: "2026.03 — 현재",
    icon: FaUsers,
    title: "UMC 11th",
    description: "Product Engineer Web 챌린저",
  },
  {
    period: "2026.05",
    icon: FaMedal,
    title: "교내 AI 바이브코딩 해커톤 장려상",
    description: "학과 포트폴리오 관리 페이지 개선 프로젝트",
  },
];

export const skills = [
  { icon: FaCode, title: "Language", items: ["Java", "Python", "SQL", "JavaScript", "TypeScript"] },
  { icon: FaServer, title: "Backend", items: ["Spring Boot", "Spring Data JPA", "REST API", "Node.js", "Swagger"] },
  { icon: FaDisplay, title: "Frontend", items: ["React", "React Native", "Next.js", "HTML/CSS"] },
  { icon: FaDatabase, title: "Database", items: ["MySQL", "PostgreSQL", "Redis", "PostGIS"] },
  {
    icon: FaCloud,
    title: "Infrastructure & DevOps",
    items: ["Docker", "AWS EC2", "Nginx", "GitHub Actions", "Vercel", "Expo"],
  },
  { icon: FaComments, title: "Collaboration", items: ["Git", "GitHub", "Notion", "Discord"] },
];

export const collaborationProjects: Project[] = [
  {
    id: "after-buy",
    title: "After-Buy",
    summary: "전자기기 구매 이후 제품 정보와 보증기간을 통합적으로 관리하는 생명주기 관리 서비스",
    period: "2026.03 ~ 2026.06",
    category: "졸업 프로젝트",
    team: "5명",
    role: "Backend Developer",
    technology: "Spring Boot · MySQL · MSA",
    githubUrl: "https://github.com/After-Buy",
    thumbnail: {
      src: import.meta.env.BASE_URL + "After-buy_main_img.png",
      alt: "After-Buy 프로젝트 대표 이미지",
      width: 1491,
      height: 1055,
    },
    screenshots: [
      {
        src: import.meta.env.BASE_URL + "After-Buy_screen_1_img.png",
        alt: "카카오 로그인, After-Buy 홈, 제품 모델명 입력 화면",
        caption: "카카오 로그인부터 제품 등록까지",
      },
      {
        src: import.meta.env.BASE_URL + "After-Buy_screen_2_img.png",
        alt: "등록한 제품의 상세 정보, 제품 목록, 홈의 자산 요약 화면",
        caption: "등록한 제품 정보와 보증기간 확인",
      },
    ],
    overview: "전자기기 구매 이후 분산된 제품 정보와 보증기간을 사용자가 직접 기록하고 관리해야 하는 불편함을 해결하기 위해 개발한 서비스입니다\nOCR 및 AI를 활용한 제품 정보 자동 등록과 통합적인 제품 관리 기능을 제공합니다",
    responsibilities: [
      "MSA 기반 백엔드 아키텍처 및 서비스 간 통신 구조 설계",
      "Device 및 Admin 서버 개발",
      "도메인별 데이터베이스 및 REST API 설계",
      "Gemini API 및 외부 API 연동",
    ],
    implementation: [
      {
        title: "MSA 기반 서비스 아키텍처 설계",
        description: "Auth, Device, Notification, Admin 4개의 서버로 도메인을 분리하고, 각 서비스가 독립적인 데이터베이스를 관리하도록 설계했습니다\nInternal API를 활용하여 서비스 간 필요한 데이터를 교환하는 구조를 구축했습니다",
      },
      {
        title: "Device 및 Admin 서버 개발",
        description: "전자기기 정보 등록 및 관리, 관리자 기능에 필요한 비즈니스 로직과 REST API를 구현했습니다",
      },
      {
        title: "OCR 및 AI 기반 제품 정보 자동 등록",
        description: "Gemini API 연동 환경을 구축하고 OCR 결과를 제품 등록에 필요한 데이터로 가공하는 기능을 개발했습니다\n네이버 쇼핑 API를 연동하여 부족한 제품 정보를 보완했습니다",
      },
    ],
    techStack: [
      { title: "Backend", items: ["Java", "Spring Boot", "Spring Data JPA"] },
      { title: "Database", items: ["MySQL"] },
      { title: "Architecture", items: ["MSA", "REST API", "Internal API"] },
      { title: "External API", items: ["Gemini API", "Naver Shopping API"] },
      { title: "Collaboration", items: ["Git", "GitHub"] },
    ],
    problem: "MSA에서 서비스별로 데이터베이스를 분리했지만, 일부 기능은 다른 도메인의 정보를 함께 사용해야 했습니다\n다른 서비스의 테이블을 직접 조회하면 스키마 변경이 호출하는 서비스에도 영향을 줄 수 있었습니다",
    solution: "Auth, Device, Notification, Admin 서버별로 담당 기능과 데이터 소유 범위를 정의했습니다\n다른 도메인의 정보가 필요한 기능은 데이터를 소유한 서비스의 Internal API에서 필요한 값만 받아 처리하도록 설계했습니다",
    outcome: "도메인별 데이터 관리 책임을 분리하면서 여러 서비스의 정보가 필요한 기능을 구현했습니다\n서비스 간 데이터 연동 지점을 Internal API로 명확히 했습니다",
    retrospective: "기기 관리와 관리자 기능을 함께 개발하면서, 같은 제품 정보를 여러 곳에서 쓰더라도 수정 책임은 한 곳에 있어야 한다는 점을 배웠습니다. 어느 서버가 원본을 관리하는지 분명하면 제품 정보가 바뀔 때 어디를 수정하고 어떤 기능을 다시 확인해야 하는지도 짚을 수 있습니다. 이 경험 이후 서비스 구조를 볼 때는 정보 하나를 바꾸면 그 변경이 어디까지 영향을 주는지부터 생각하게 됐습니다",
  },
  {
    id: "aura",
    title: "AURA",
    summary: "AI 기반으로 불필요한 디지털 데이터를 탐지하고 정리를 권고하여 탄소 절감 효과를 시각화하는 서비스",
    period: "2026.06 ~ 2026.08",
    category: "컴퓨터공학과·인공지능학과 연합 학술제",
    team: "4명",
    role: "PM & Full-Stack / Infrastructure Developer",
    technology: "Spring Boot · React Native · AWS",
    githubUrl: "https://github.com/gcu-AI-Computer-AURA-project",
    thumbnail: {
      src: import.meta.env.BASE_URL + "AURA_main_img.png",
      alt: "AURA 프로젝트 대표 이미지",
      width: 1492,
      height: 1054,
    },
    screenshots: [
      {
        src: import.meta.env.BASE_URL + "AURA_screen_1_img.png",
        alt: "Google 로그인, 홈, 포함·제외 키워드 설정, Gmail과 Google Drive 스캔 진행 화면",
        caption: "Google 로그인부터 키워드 설정과 스캔까지",
      },
      {
        src: import.meta.env.BASE_URL + "AURA_screen_2_img.png",
        alt: "분석 결과 요약, 휴지통 이동, 정리 완료, 스캔 이력 화면",
        caption: "분석 결과 확인부터 데이터 정리와 스캔 이력까지",
      },
    ],
    overview: "Gmail과 Google Drive에 쌓이는 불필요한 데이터를 찾아 정리 후보로 제안하는 서비스입니다\n사용자가 승인한 항목만 휴지통으로 이동하고, 정리한 데이터 용량을 바탕으로 예상 탄소 절감량을 보여 줍니다",
    responsibilities: [
      "서비스 기획 및 요구사항 정의, 개발 방향 수립",
      "백엔드 API 검토 및 비즈니스 로직 개선",
      "프론트엔드 UI/UX 재설계 및 구현",
      "AWS 기반 배포 환경 및 CI/CD 파이프라인 구축",
      "팀원 코드 리뷰, 브랜치 및 PR 관리",
    ],
    implementation: [
      {
        title: "AI 기반 데이터 분석 및 정리 권고",
        description: "Gmail과 Google Drive에서 제한된 메타데이터를 수집하고 Gemini API로 의미를 분석합니다\nSpring Boot의 Decision Engine에서 보호 규칙과 사용자 조건을 검증해 정리 후보와 보호 대상을 분류합니다",
      },
      {
        title: "서비스 배포 환경 및 CI/CD 구축",
        description: "Docker와 Nginx를 활용하여 AWS EC2 기반 서비스 실행 환경을 구축했습니다\nGitHub Actions를 적용하여 코드 변경부터 서버 배포까지의 과정을 자동화했습니다",
      },
      {
        title: "서비스 연동 및 UI/UX 개선",
        description: "백엔드 API 명세와 실제 구현의 정합성을 검토하고 비즈니스 로직을 수정했습니다\n또한 사용자의 서비스 이용 흐름을 고려하여 프론트엔드 UI/UX를 재설계하고 구현했습니다",
      },
    ],
    techStack: [
      { title: "Backend", items: ["Java", "Spring Boot"] },
      { title: "Frontend", items: ["React Native"] },
      { title: "Database", items: ["MySQL"] },
      { title: "Infrastructure", items: ["AWS EC2", "Docker", "Nginx"] },
      { title: "CI/CD", items: ["GitHub Actions"] },
      { title: "External API", items: ["Google OAuth 2.0", "Gmail API", "Google Drive API", "Gemini API", "Firebase Cloud Messaging"] },
      { title: "Collaboration", items: ["Git", "GitHub"] },
    ],
    problem: "Gemini가 메일과 파일의 의미를 분석하더라도, 분석 결과가 사용자의 정리 조건과 보호 규칙을 항상 만족하는 것은 아니었습니다\n실제 사용자 데이터가 휴지통으로 이동하는 서비스라서 정리 후보를 확정하기 전에 검증할 단계가 필요했습니다",
    solution: "Gemini는 정리 후보를 제안하고, Spring Boot의 Decision Engine은 수집한 메타데이터와 서버 정책을 기준으로 제안을 재검증하도록 역할을 나눴습니다\n보호 규칙과 기간·키워드 조건을 적용해 후보를 확정하고, 실제 휴지통 이동은 사용자가 승인한 항목에만 수행하도록 구성했습니다",
    outcome: "AI의 분석 결과가 곧바로 정리 작업으로 이어지지 않도록 서버 검증과 사용자 승인 단계를 연결했습니다\n각 단계에서 후보 제안, 정책 검증, 실제 정리가 서로 다른 책임을 갖도록 구현했습니다",
    retrospective: "정리 후보에서 빠진 메일은 나중에 정리할 수 있습니다. 중요한 메일이 잘못 옮겨지면 사용자는 그 메일을 다시 찾아야 합니다. 이 차이를 생각하면서 사용자가 추천 목록을 확인하고 중요한 메일을 제외할 수 있는 단계에 의미를 두게 됐습니다. AI 기능의 품질을 볼 때는 추천의 정확도와 함께, 잘못된 추천이 사용자에게 어떤 수고를 더하는지도 살피게 됐습니다",
  },
  {
    id: "emoji-diary",
    title: "Emoji-Diary",
    summary: "일기 내용을 기반으로 감정을 분석하고 AI 그림일기와 개인화된 콘텐츠를 제공하는 웹 서비스",
    period: "2025.11",
    category: "대학혁신지원사업 P-실무 프로젝트",
    team: "4명",
    role: "PM & Backend Developer",
    technology: "Spring Boot · MariaDB · WebClient",
    githubUrl: "https://github.com/junhyeok020630/Emoji-Diary",
    thumbnail: {
      src: import.meta.env.BASE_URL + "emoji-diary_main_img.png",
      alt: "Emoji-Diary 프로젝트 대표 이미지",
      width: 1672,
      height: 941,
    },
    screenshots: [
      {
        src: import.meta.env.BASE_URL + "emoji-diary_screen_1_img.png",
        alt: "AI 말투 선택, 일기 작성, 감정 분석 결과와 AI 그림일기 화면",
        caption: "AI 말투 선택부터 감정 분석과 그림일기 생성까지",
      },
      {
        src: import.meta.env.BASE_URL + "emoji-diary_screen_2_img.png",
        alt: "감정 변화 그래프, 감정 상태 알림, 상담 연결 리소스 화면",
        caption: "감정 통계와 상태 알림, 상담 연결 안내",
      },
    ],
    result: "P-실무 프로젝트 우수상",
    overview: "기존 일기 서비스가 단순한 기록에 집중되어 있다는 점에서 출발한 프로젝트입니다\n사용자가 작성한 일기를 기반으로 감정을 분석하고, AI 그림일기 생성 및 감정에 따른 맞춤형 음식 추천을 제공하는 서비스입니다",
    responsibilities: [
      "서비스 기획 및 요구사항 정의",
      "Spring Boot 기반 사용자 API 서버 개발",
      "데이터베이스 및 REST API 설계",
      "백엔드와 AI 서버 간 API 연동",
      "개발 일정 관리 및 팀원 업무 분담",
    ],
    implementation: [
      {
        title: "사용자 API 서버 개발",
        description: "Spring Boot 기반 비즈니스 로직과 REST API를 구현하고, Spring Data JPA와 MariaDB를 활용하여 서비스 데이터를 관리했습니다",
      },
      {
        title: "AI 서버 연동",
        description: "WebClient로 Spring Boot 백엔드와 FastAPI 기반 AI 서버를 연동했습니다\n일기를 작성하면 감정 분석 결과와 AI 그림일기를 받을 수 있도록 서비스 흐름을 연결했습니다",
      },
      {
        title: "프로젝트 일정 및 우선순위 관리",
        description: "한 달이라는 제한된 개발 기간 내에 서비스를 완성하기 위해 팀원별 업무를 분담하고, 개발 진행 상황에 따라 기능 구현의 우선순위를 조정했습니다",
      },
    ],
    techStack: [
      { title: "Backend", items: ["Java", "Spring Boot", "Spring Data JPA", "Spring Security", "WebClient"] },
      { title: "Frontend", items: ["React", "Tailwind CSS"] },
      { title: "AI", items: ["FastAPI", "KoBERT", "Gemini API"] },
      { title: "Database", items: ["MariaDB"] },
      { title: "Collaboration", items: ["Git", "GitHub"] },
    ],
    problem: "일기 작성 요청에서 감정 분석과 AI 그림일기 생성 결과까지 제공하려면 Spring Boot 백엔드와 Python 기반 AI 서버를 연결해야 했습니다\n사용자 데이터 관리와 모델 연산의 역할을 나누면서도, 앱에서는 하나의 일기 작성 흐름으로 결과를 받아야 했습니다",
    solution: "Spring Boot가 사용자 요청과 일기 데이터를 처리하고, FastAPI가 감정 분석과 그림일기 생성을 담당하도록 나눴습니다\nSpring Boot에서 WebClient로 AI 서버에 요청하고, 일기 작성 흐름에서 결과를 제공해야 하므로 응답을 기다린 뒤 후속 처리를 이어갔습니다",
    outcome: "일기 작성부터 감정 분석과 그림일기 결과 제공까지 하나의 사용자 흐름으로 연결했습니다\nPython 모델 연산을 별도 서버가 담당하도록 구성해 백엔드의 서비스 로직과 AI 처리의 경계를 명확히 했습니다",
    retrospective: "일기를 다 쓴 사람에게 가장 먼저 필요한 소식은 글이 잘 저장됐다는 확인입니다. 당시에는 감정 분석과 그림 생성 결과를 일기 작성 흐름에서 함께 보여주도록 설계했고, 그만큼 AI 처리 시간이 사용자가 기다리는 시간에도 영향을 줬습니다. 다시 만든다면 저장 직후에는 일기를 확인할 수 있게 하고, 생성에 시간이 걸리는 그림은 진행 상태를 보여준 뒤 결과가 준비되면 열어볼 수 있도록 흐름을 나누고 싶습니다",
  },
];

export const personalProjects: Project[] = [
  {
    id: "city-run",
    title: "City-Run",
    summary: "공간 데이터와 경로 탐색 알고리즘을 활용하여 횡단보도를 회피하는 러너 맞춤형 경로 추천 서비스",
    period: "2025.10",
    category: "개인 프로젝트",
    team: "1명",
    role: "Full-Stack Developer",
    technology: "React · Spring Boot · PostGIS · pgRouting",
    githubUrl: "https://github.com/junhyeok020630/Cityrun-project",
    thumbnail: {
      src: import.meta.env.BASE_URL + "city-run_main_img.png",
      alt: "City-Run 프로젝트 대표 이미지",
      width: 1672,
      height: 941,
    },
    screenshots: [
      {
        src: import.meta.env.BASE_URL + "city-run_screen_1_img.png",
        alt: "로그인, 지도 홈 화면, 출발지 검색 결과",
        caption: "로그인 후 러닝 출발지 검색",
      },
      {
        src: import.meta.env.BASE_URL + "city-run_screen_2_img.png",
        alt: "러닝 진행 중 지도, 추천 코스 상세 정보, 활동 기록 목록",
        caption: "추천 코스에서 러닝하고 활동 기록 확인",
      },
    ],
    overview: "도심에서 러닝할 때 횡단보도와 신호 대기로 인해 주행 흐름이 끊기는 문제를 해결하기 위해 개발한 서비스입니다\n기존 지도 API의 일반적인 경로 탐색 방식에서 벗어나 실제 공간 데이터를 가공하고, 횡단보도 회피를 고려한 러너 맞춤형 경로 탐색 기능을 제공합니다",
    contribution: "개인 프로젝트로 서비스 기획부터 프론트엔드, 백엔드, 공간 데이터 처리 및 배포 환경 구축까지 전체 개발을 담당했습니다",
    responsibilities: [
      "OSM 기반 공간 데이터 수집 및 전처리",
      "공간 데이터베이스 및 경로 탐색 알고리즘 구현",
      "프론트엔드 및 백엔드 서버 개발",
      "사용자 인증 및 세션 관리 구현",
      "서비스 아키텍처 설계 및 배포 환경 구축",
    ],
    implementation: [
      {
        title: "공간 데이터 수집 및 전처리",
        description: "OpenStreetMap 기반 서울시 공간 데이터를 수집하고, osm2pgsql을 활용하여 경로 탐색에 필요한 도로 및 횡단보도 데이터를 전처리했습니다\nPostGIS를 활용하여 공간 데이터를 저장하고 관리하는 데이터베이스를 구축했습니다",
      },
      {
        title: "횡단보도 회피 경로 탐색",
        description: "pgRouting 기반의 경로 탐색 과정에서 횡단보도를 통과하는 경로에 추가 가중치를 부여했습니다\n이를 통해 단순 거리 중심의 경로 탐색이 아닌 러닝 환경을 고려한 경로 추천 기능을 구현했습니다",
      },
      {
        title: "역할별 서버 및 데이터베이스 분리",
        description: "Spring Boot API 서버와 Node.js·Express 기반 공간 데이터 처리 서버를 분리했습니다\n사용자 데이터는 MySQL, 공간 데이터는 PostGIS에서 관리하도록 구성하고, Redis를 활용하여 사용자 세션을 관리했습니다",
      },
      {
        title: "서비스 시각화 및 실행 환경 구축",
        description: "React를 활용하여 추천 경로를 지도 위에 시각화하고, Docker와 Nginx를 활용하여 서비스 실행 및 배포 환경을 구축했습니다",
      },
    ],
    techStack: [
      { title: "Frontend", items: ["JavaScript", "React", "Vite"] },
      { title: "Backend", items: ["Java", "Spring Boot", "Node.js", "Express", "WebClient"] },
      { title: "Database", items: ["MySQL", "PostgreSQL", "PostGIS", "Redis"] },
      { title: "GIS", items: ["OpenStreetMap", "osm2pgsql", "pgRouting"] },
      { title: "Infrastructure", items: ["Docker", "Nginx"] },
      { title: "Collaboration", items: ["Git", "GitHub"] },
    ],
    problem: "기존 지도 API의 경로 탐색에서는 횡단보도 통과에 별도 비용을 주거나, 목표 거리에 맞춰 출발점으로 돌아오는 경로를 만들기 어려웠습니다\n도심 러너에게는 실제 이동 거리와 신호 대기를 줄이는 조건을 함께 반영한 경로가 필요했습니다",
    solution: "OpenStreetMap 서울시 데이터를 osm2pgsql과 osm2pgrouting으로 가공해 PostGIS에 보행 네트워크를 구축했습니다\npgRouting의 pgr_drivingDistance로 목표 거리의 절반 부근에서 반환점 후보를 찾고, pgr_dijkstra로 출발점에서 반환점까지의 경로와 돌아오는 경로를 각각 계산했습니다\n횡단보도 회피 옵션을 켜면 횡단보도 한 곳마다 실제 구간 길이에 150m 상당의 탐색 비용을 더했습니다",
    outcome: "사용자가 설정한 목표 거리에 가까운 순환 경로를 추천하고, 회피 옵션에 따라 횡단보도 통과가 적은 경로를 우선할 수 있게 구현했습니다\n원천 데이터 가공부터 자체 경로 계산, 지도 위 결과 표시까지 연결했습니다",
    retrospective: "신호 대기를 줄이려고 횡단보도를 피하면, 목표 거리보다 더 멀리 돌아가는 경로가 나올 수 있습니다. City-Run을 만들면서 얼마나 돌아가도 괜찮은지가 러너마다 다를 수 있다는 점이 흥미로웠습니다. 경로를 더 다듬는다면 목표 거리와의 차이, 줄어든 횡단보도 수를 함께 비교해 보고 싶습니다. 그 결과를 바탕으로 회피 강도를 고정할지, 러너가 직접 선택할 수 있게 할지 판단할 수 있을 것 같습니다",
  },
];

export const hackathonProjects: Project[] = [
  {
    id: "devlink",
    title: "DevLink",
    summary: "학생들이 프로젝트를 직접 공유하고 기술을 교류하는 학과 포트폴리오 플랫폼",
    period: "1박 2일",
    category: "2026 컴퓨터공학과 AI 바이브코딩 해커톤",
    team: "6명",
    role: "PM & Backend Developer",
    result: "장려상",
    technology: "Spring Boot · React · PostgreSQL",
    githubUrl: "https://github.com/AI-Hackerthon-2026",
    screenshots: [
      {
        src: import.meta.env.BASE_URL + "dev-link_screen_1_img.png",
        alt: "학기별 필터와 인기 프로젝트가 표시된 DevLink 메인 화면",
        caption: "메인 화면에서 인기 포트폴리오 탐색",
        width: 1131,
        height: 706,
      },
      {
        src: import.meta.env.BASE_URL + "dev-link_screen_2_img.png",
        alt: "학기별 상위 3개 프로젝트와 순위 목록을 보여주는 DevLink 랭킹 화면",
        caption: "학기별 포트폴리오 랭킹 확인",
        width: 1126,
        height: 701,
      },
    ],
    overview: "기존 학과 포트폴리오 페이지를 학생들이 직접 프로젝트를 등록하고 공유할 수 있는 플랫폼으로 개선했습니다\n기술 스택별 검색, 학기별 프로젝트 랭킹, Q&A를 통해 서로의 작업을 찾아보고 질문할 수 있게 구성했습니다",
    contribution: "PM과 백엔드 개발을 맡아 서비스의 핵심 기능을 정하고, 팀이 병렬로 작업할 수 있도록 데이터 모델과 API 계약을 설계했습니다",
    responsibilities: [
      "초기 요구사항 정리 및 개발 범위 설정",
      "데이터베이스 모델링 및 REST API 설계",
      "팀 공통 AI 에이전트 활용 규칙 수립 및 MCP를 활용한 개발",
      "일정 관리 및 팀원 간 작업 조율",
    ],
    implementation: [
      {
        title: "요구사항 분석 및 서비스 설계",
        description: "기존 학과 페이지의 개선점을 정리하고, 제한된 개발 시간 안에 완성할 핵심 기능과 동작 규칙을 정의했습니다",
      },
      {
        title: "데이터 모델 및 API 계약 설계",
        description: "사용자, 포트폴리오, 프로젝트 참여자, 기술 스택의 관계를 ERD로 정리하고 REST API의 요청과 응답 형식을 정의했습니다\n프론트엔드와 백엔드가 같은 명세를 기준으로 각자 구현할 수 있게 했습니다",
      },
      {
        title: "AI 에이전트의 공통 개발 기준 정리",
        description: "팀의 Custom Rules를 통일하고, MCP를 통해 AI 에이전트가 구현에 필요한 프로젝트 정보를 참조할 수 있도록 구성했습니다",
      },
    ],
    techStack: [
      { title: "Backend", items: ["Java", "Spring Boot", "Spring Security", "Spring Data JPA"] },
      { title: "Frontend", items: ["React", "TypeScript", "Vite"] },
      { title: "Database", items: ["PostgreSQL"] },
      { title: "API Documentation", items: ["Swagger"] },
      { title: "AI-assisted Development", items: ["AI Agent", "Custom Rules", "MCP"] },
      { title: "Collaboration", items: ["Git", "GitHub"] },
    ],
    problemCases: [
      {
        title: "AI 에이전트를 활용한 병렬 개발의 일관성 확보",
        problem: "1박 2일 동안 여러 팀원이 AI 에이전트를 활용해 동시에 개발해야 했습니다\n각자 다른 요구사항이나 코드 규칙을 전달하면 데이터 구조와 API 형식이 달라져 통합할 때 다시 수정해야 할 수 있었습니다",
        solution: "구현 전에 기능 범위, ERD, API 계약을 정하고 팀의 Custom Rules를 통일했습니다\n에이전트가 추가 정보가 필요할 때 MCP로 프로젝트 자료를 참조할 수 있도록 구성했습니다",
        outcome: "팀원들이 동일한 데이터 모델과 API 계약을 기준으로 각자의 기능을 병렬로 개발해 제한된 시간 안에 핵심 기능을 완성했습니다",
      },
    ],
    retrospective: "1박 2일 동안 PM을 맡으면서, 각자 맡은 기능이 끝났다는 보고만으로는 시연할 준비가 됐는지 알기 어렵다는 점을 느꼈습니다. 팀원과 AI 에이전트가 동시에 작업할수록 모두가 확인할 수 있는 완료 기준이 필요했습니다. 다시 해커톤에 참여한다면 ‘학생이 프로젝트를 등록한 뒤 다른 학생이 검색해 열어본다’처럼 핵심 사용 흐름을 먼저 합의하고, 개발 초반에 화면과 서버를 한 번 연결해 볼 시간을 잡고 싶습니다",
  },
  {
    id: "safecall",
    title: "SafeCall",
    summary: "불안한 귀갓길에 AI 음성 통화와 상황별 대응 안내를 제공하는 안심 통화 서비스",
    period: "2026.09",
    category: "원티드 AI 챔피언십 해커톤",
    team: "4명",
    role: "Frontend & Infrastructure Developer",
    technology: "React · Gemini Live API · AWS",
    githubUrl: "https://github.com/COSH-SafeCall",
    thumbnail: {
      src: import.meta.env.BASE_URL + "safecall_main_img.png",
      alt: "SafeCall 프로젝트 대표 이미지",
      width: 1672,
      height: 941,
    },
    screenshots: [
      {
        src: import.meta.env.BASE_URL + "SafeCall_screen_1_img.png",
        alt: "SafeCall 시작 화면, 안심 통화 홈 화면, 현재 상황 선택 화면",
        caption: "서비스 시작부터 안심 통화 상황 선택까지",
        width: 2137,
        height: 1100,
      },
      {
        src: import.meta.env.BASE_URL + "SafeCall_screen_2_img.png",
        alt: "가상 통화 상대 선택, 녹음 음원을 재생하는 대체 통화, 보호자 메시지 작성 데모",
        caption: "통화 상대 선택, 대체 음원 재생, 보호자 메시지 작성",
        width: 2137,
        height: 1100,
      },
    ],
    overview: "늦은 귀가나 불안한 이동 중에 가족이나 지인과 통화하는 느낌을 주는 안전 보조 서비스입니다\n사용자가 상황과 통화 상대를 선택하면 Gemini Live API 기반의 음성 대화가 시작되며, 보호자에게 보낼 안심 메시지 초안과 긴급 전화 안내도 제공합니다",
    contribution: "프론트엔드와 인프라를 맡아 안심 통화 화면과 대체 통화 흐름을 구현하고 서버 배포 환경을 구성했습니다",
    responsibilities: [
      "React·TypeScript 기반 화면 구현 및 백엔드 API 연동",
      "AI 연결 실패 시 대체 통화 음원으로 전환하는 로직 구현",
      "AWS EC2와 Docker Compose 기반 서버 인프라 구축",
      "AWS Secrets Manager 기반 민감 정보 관리 및 Nginx HTTPS 구성",
      "GitHub Actions와 GHCR을 활용한 배포 자동화",
    ],
    implementation: [
      {
        title: "안심 통화 UI와 대체 음원 연동",
        description: "상황과 통화 상대 선택부터 안심 통화까지 이어지는 화면을 개발했습니다\nAI 음성 연결에 실패하면 미리 녹음된 음원으로 전환하도록 구성했습니다",
      },
      {
        title: "실행 환경의 민감 정보 관리",
        description: "Gemini API 키와 로그인에 쓰이는 암호화 키를 AWS Secrets Manager에서 관리하고 서버 실행 환경에서 불러오도록 구성했습니다",
      },
      {
        title: "컨테이너 네트워크 구성",
        description: "EC2에서 Docker Compose로 서버를 구동하고, 외부 요청은 Nginx를 거쳐 내부 네트워크의 Spring Boot 서버로 전달했습니다",
      },
      {
        title: "HTTPS 구성 및 인증서 관리",
        description: "Nginx와 Let's Encrypt로 HTTPS를 구성하고 Certbot으로 인증서 갱신을 자동화했습니다",
      },
      {
        title: "빌드 및 배포 자동화",
        description: "GitHub Actions로 Docker 이미지를 빌드해 GitHub Container Registry에 게시하고 EC2에 배포하는 흐름을 구성했습니다",
      },
    ],
    techStack: [
      { title: "Frontend", items: ["React", "TypeScript", "Vite"] },
      { title: "Backend", items: ["Java", "Spring Boot"] },
      { title: "AI", items: ["Gemini Live API"] },
      { title: "Infrastructure", items: ["AWS EC2", "AWS Secrets Manager", "Docker", "Docker Compose", "Nginx"] },
      { title: "Security", items: ["HTTPS", "Let's Encrypt", "Certbot"] },
      { title: "CI/CD", items: ["GitHub Actions", "GitHub Container Registry", "Vercel"] },
    ],
    problemCases: [
      {
        title: "API 키와 인증 정보 노출 위험 줄이기",
        problem: "실시간 음성 서비스에 사용하는 Gemini API 키가 노출되면 비인가 요청에 따른 사용량과 비용이 발생할 수 있었습니다\nAPI 키와 로그인 암호화 키를 소스 코드와 분리해 관리할 필요가 있었습니다",
        solution: "AWS Secrets Manager에 민감한 설정값을 저장하고 서버 실행 환경에 주입하도록 구성했습니다",
        outcome: "민감한 설정값을 버전 관리 밖에서 관리할 수 있게 해 저장소에 키가 노출될 위험을 줄였습니다",
      },
      {
        title: "AI 연결 실패 시 안심 통화 흐름 유지",
        problem: "불안한 상황에 안심 통화를 시작했는데 외부 AI 연결이 실패하면 서비스의 핵심 흐름이 끊길 수 있었습니다",
        solution: "프론트엔드에서 AI 음성 연결 실패를 감지하면 미리 준비한 통화 음원을 재생하는 대체 흐름을 구현했습니다",
        outcome: "실시간 AI 연결에 실패해도 녹음된 음원으로 전환해 통화 화면에서 안심 통화 흐름을 이어갈 수 있게 했습니다",
      },
    ],
    retrospective: "해커톤 이후 SafeCall을 얼마나 오래 운영할 수 있을지 검토하면서, 서버 유지비와 음성 API 사용료도 서비스 범위를 정하는 조건이라는 점을 체감했습니다. 특히 실시간 음성 기능은 통화가 얼마나 자주, 얼마나 길게 이뤄지는지에 따라 월 비용이 달라질 수 있습니다. 비슷한 프로젝트를 다시 맡는다면 예상 통화 시간과 이용 횟수로 운영비를 먼저 추정하고, 팀이 감당할 수 있는 예산 안에서 시연과 공개 운영의 범위를 정하고 싶습니다",
  },
];
