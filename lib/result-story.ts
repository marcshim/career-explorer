import type { Job, Tag } from "./types";
import type { TypeAssignment } from "./explorer-type";

export const TAG_STORIES: Record<Tag, string> = {
  창작: "새로운 아이디어를 직접 만들어보는 데 끌려요",
  분석: "문제를 논리적으로 해결하는 걸 좋아해요",
  탐구: "궁금한 건 이유를 끝까지 알고 싶어해요",
  공감: "다른 사람의 마음을 살피는 편이에요",
  소통: "생각을 말과 글로 나누는 데 익숙해요",
  실행: "생각에서 멈추지 않고 직접 해보려 해요",
  활동성: "몸을 움직이거나 현장에서 배우는 일이 잘 맞아요",
  독립성: "혼자 깊게 몰입하는 시간이 잘 맞아요",
  호기심: "처음 보는 주제에도 질문이 먼저 떠올라요",
  꼼꼼함: "작은 차이도 놓치지 않는 편이에요",
  협업: "함께 역할을 나누고 완성하는 과정이 잘 맞아요",
  도전성: "새로운 환경에서도 한 번 해보고 싶어해요",
};

export type JobVisual = {
  emoji: string;
  scene: string;
  background: string;
  imagePath?: string;
};

export const DEFAULT_JOB_VISUAL: JobVisual = {
  emoji: "🧭",
  scene: "새로운 가능성을 찾는 탐험",
  background:
    "linear-gradient(135deg, #f8fafc 0%, #dbeafe 48%, #fde68a 100%)",
};

export const JOB_VISUALS: Record<string, JobVisual> = {
  "ux-designer": {
    emoji: "📱",
    scene: "앱 화면의 길을 설계하는 순간",
    background:
      "linear-gradient(135deg, #eef2ff 0%, #bfdbfe 45%, #f0abfc 100%)",
    imagePath: "/job-images/ux-designer.png",
  },
  "air-traffic-controller": {
    emoji: "✈️",
    scene: "하늘의 길을 차분히 안내하는 관제실",
    background:
      "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 45%, #fde68a 100%)",
    imagePath: "/job-images/air-traffic-controller.png",
  },
  "ngo-worker": {
    emoji: "🌍",
    scene: "도움이 필요한 곳으로 향하는 현장",
    background:
      "linear-gradient(135deg, #dcfce7 0%, #bbf7d0 45%, #fecaca 100%)",
    imagePath: "/job-images/ngo-worker.png",
  },
  "webtoon-writer": {
    emoji: "🖌️",
    scene: "한 장면에서 이야기가 시작되는 작업실",
    background:
      "linear-gradient(135deg, #fae8ff 0%, #fbcfe8 45%, #fed7aa 100%)",
    imagePath: "/job-images/webtoon-writer.png",
  },
  "video-editor": {
    emoji: "🎬",
    scene: "장면과 장면을 이어 몰입을 만드는 편집실",
    background:
      "linear-gradient(135deg, #fef3c7 0%, #fdba74 45%, #fecdd3 100%)",
    imagePath: "/job-images/video-editor.png",
  },
  "game-designer": {
    emoji: "🎮",
    scene: "규칙과 세계를 설계하는 기획 보드",
    background:
      "linear-gradient(135deg, #e0e7ff 0%, #c4b5fd 45%, #a7f3d0 100%)",
    imagePath: "/job-images/game-designer.png",
  },
  "data-analyst": {
    emoji: "📊",
    scene: "숫자 사이에서 패턴을 발견하는 책상",
    background:
      "linear-gradient(135deg, #ecfeff 0%, #a5f3fc 45%, #ddd6fe 100%)",
    imagePath: "/job-images/data-analyst.png",
  },
  journalist: {
    emoji: "📝",
    scene: "질문을 들고 현장으로 들어가는 순간",
    background:
      "linear-gradient(135deg, #fef9c3 0%, #fde68a 45%, #bae6fd 100%)",
    imagePath: "/job-images/journalist.png",
  },
  "science-communicator": {
    emoji: "🔭",
    scene: "어려운 과학을 쉬운 이야기로 바꾸는 무대",
    background:
      "linear-gradient(135deg, #dbeafe 0%, #c7d2fe 45%, #bbf7d0 100%)",
    imagePath: "/job-images/science-communicator.png",
  },
  profiler: {
    emoji: "🕵️",
    scene: "작은 흔적에서 숨은 이야기를 읽는 현장",
    background:
      "linear-gradient(135deg, #f1f5f9 0%, #cbd5e1 45%, #fda4af 100%)",
    imagePath: "/job-images/profiler.png",
  },
  counselor: {
    emoji: "💬",
    scene: "마음을 안전하게 꺼내는 상담실",
    background:
      "linear-gradient(135deg, #fce7f3 0%, #fbcfe8 45%, #bbf7d0 100%)",
    imagePath: "/job-images/counselor.png",
  },
  "special-education-teacher": {
    emoji: "🤝",
    scene: "각자의 속도에 맞춰 배우는 교실",
    background:
      "linear-gradient(135deg, #fef3c7 0%, #fde68a 45%, #bfdbfe 100%)",
    imagePath: "/job-images/special-education-teacher.png",
  },
  "emergency-doctor": {
    emoji: "🚑",
    scene: "빠른 판단이 필요한 긴급 현장",
    background:
      "linear-gradient(135deg, #fee2e2 0%, #fecaca 45%, #bfdbfe 100%)",
    imagePath: "/job-images/emergency-doctor.png",
  },
  "elementary-teacher": {
    emoji: "📚",
    scene: "새로운 배움이 열리는 교실",
    background:
      "linear-gradient(135deg, #dcfce7 0%, #bbf7d0 45%, #fef3c7 100%)",
    imagePath: "/job-images/elementary-teacher.png",
  },
  "robotics-engineer": {
    emoji: "🤖",
    scene: "기계가 움직이기 시작하는 실험실",
    background:
      "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 45%, #c4b5fd 100%)",
    imagePath: "/job-images/robotics-engineer.png",
  },
  architect: {
    emoji: "🏛️",
    scene: "상상한 공간을 현실로 세우는 설계실",
    background:
      "linear-gradient(135deg, #f8fafc 0%, #d9f99d 45%, #fed7aa 100%)",
    imagePath: "/job-images/architect.png",
  },
  chef: {
    emoji: "🍳",
    scene: "맛과 순서를 동시에 맞추는 주방",
    background:
      "linear-gradient(135deg, #ffedd5 0%, #fdba74 45%, #bbf7d0 100%)",
    imagePath: "/job-images/chef.png",
  },
  "festival-producer": {
    emoji: "🎪",
    scene: "사람들이 모이는 무대를 만드는 현장",
    background:
      "linear-gradient(135deg, #fce7f3 0%, #f9a8d4 45%, #fde68a 100%)",
    imagePath: "/job-images/festival-producer.png",
  },
  "sports-trainer": {
    emoji: "🏃",
    scene: "몸의 움직임을 더 나아지게 돕는 코트",
    background:
      "linear-gradient(135deg, #dcfce7 0%, #86efac 45%, #bfdbfe 100%)",
    imagePath: "/job-images/sports-trainer.png",
  },
  "animal-behavior-researcher": {
    emoji: "🔬",
    scene: "생명의 행동을 관찰하는 연구 현장",
    background:
      "linear-gradient(135deg, #ecfccb 0%, #bef264 45%, #bae6fd 100%)",
    imagePath: "/job-images/animal-behavior-researcher.png",
  },
  "environmental-researcher": {
    emoji: "🌿",
    scene: "자연의 변화를 기록하는 조사 현장",
    background:
      "linear-gradient(135deg, #dcfce7 0%, #86efac 45%, #a5f3fc 100%)",
    imagePath: "/job-images/environmental-researcher.png",
  },
  entrepreneur: {
    emoji: "🚀",
    scene: "작은 아이디어를 실제 서비스로 키우는 순간",
    background:
      "linear-gradient(135deg, #ede9fe 0%, #c4b5fd 45%, #fcd34d 100%)",
    imagePath: "/job-images/entrepreneur.png",
  },
};

export const YOUTUBE_SEARCH_KEYWORDS: Record<string, string[]> = {
  "webtoon-writer": [
    "웹툰 작가 브이로그",
    "웹툰 작가 하루",
    "웹툰 작가 되는 법",
    "네이버 웹툰 작가 인터뷰",
  ],
  "video-editor": [
    "영상 편집자 브이로그",
    "유튜브 PD 하루",
    "유튜브 채널 운영 비하인드",
    "영상 제작 과정",
  ],
  "game-designer": [
    "게임 기획자 브이로그",
    "게임 회사 직무 소개",
    "게임 기획자는 무슨 일을 할까",
    "게임 개발자 인터뷰",
  ],
  "ux-designer": [
    "UX 디자이너 브이로그",
    "프로덕트 디자이너 하루",
    "UX 디자이너 현실",
    "IT 디자이너 직무 소개",
  ],
  "data-analyst": [
    "데이터 분석가 브이로그",
    "데이터 분석가 현실",
    "데이터 직무 소개",
    "현직 데이터 분석가 인터뷰",
  ],
  journalist: [
    "기자 브이로그",
    "방송국 기자 하루",
    "신문 기자 인터뷰",
    "취재 현장 브이로그",
  ],
  "science-communicator": [
    "과학 커뮤니케이터 인터뷰",
    "과학 유튜버 되는 법",
    "안될과학 직업 이야기",
    "과학 콘텐츠 제작 과정",
  ],
  profiler: [
    "프로파일러 인터뷰",
    "프로파일러 직업 소개",
    "범죄 심리 분석가",
    "프로파일러 현실",
  ],
  counselor: [
    "심리상담사 브이로그",
    "상담사가 하는 일",
    "심리학자 인터뷰",
    "심리상담 직업 소개",
  ],
  "special-education-teacher": [
    "특수교사 브이로그",
    "특수교사 하루",
    "특수교육 현장",
    "특수교사 인터뷰",
  ],
  "emergency-doctor": [
    "응급구조사 브이로그",
    "응급실 하루",
    "의사 브이로그",
    "병원 응급실 현실",
  ],
  "elementary-teacher": [
    "초등교사 브이로그",
    "교사 하루",
    "학교 선생님 직업 소개",
    "현직 교사 인터뷰",
  ],
  "robotics-engineer": [
    "로봇공학자 인터뷰",
    "로봇 연구원 하루",
    "로봇 개발 과정",
    "KAIST 로봇 연구",
  ],
  architect: [
    "건축가 브이로그",
    "건축사무소 하루",
    "건축가 인터뷰",
    "건축 설계 과정",
  ],
  chef: [
    "셰프 브이로그",
    "레스토랑 주방 현실",
    "현직 셰프 인터뷰",
    "주방 하루",
  ],
  "festival-producer": [
    "공연기획자 브이로그",
    "축제 기획 과정",
    "이벤트 기획자 인터뷰",
    "공연 제작 비하인드",
  ],
  "sports-trainer": [
    "트레이너 브이로그",
    "스포츠 트레이너 하루",
    "운동 코치 인터뷰",
    "선수 트레이닝 현장",
  ],
  "air-traffic-controller": [
    "항공관제사 브이로그",
    "항공관제사 직업 소개",
    "관제탑 하루",
    "공항 직업 이야기",
  ],
  "animal-behavior-researcher": [
    "동물 행동 연구원 인터뷰",
    "동물 행동학 소개",
    "야생동물 연구 현장",
    "동물 연구 브이로그",
  ],
  "environmental-researcher": [
    "환경 연구원 브이로그",
    "생태 연구 현장",
    "환경 과학자 인터뷰",
    "기후 연구 직업 소개",
  ],
  entrepreneur: [
    "스타트업 대표 브이로그",
    "창업가 인터뷰",
    "창업 현실",
    "스타트업 운영 이야기",
  ],
  "ngo-worker": [
    "NGO 활동가 인터뷰",
    "국경없는의사회 활동",
    "국제기구 직업 소개",
    "유니세프 직원 이야기",
  ],
};

export function getExplorerIntro(assignment: TypeAssignment): string {
  if (assignment.kind === "balanced") {
    return "한쪽으로 치우치기보다 여러 가능성을 함께 살피는 타입이에요. 그래서 다양한 분야를 비교해보며 나만의 기준을 찾을 수 있어요.";
  }

  if (assignment.kind === "hybrid" && assignment.secondaryType) {
    return `${assignment.type.description} 동시에 ${assignment.secondaryType.description} 두 가지 색깔이 함께 살아나는 직업에서 더 빛날 수 있어요.`;
  }

  return assignment.type.description;
}

export function getMatchStories(tags: Tag[], job: Job): string[] {
  const stories = tags.map((tag) => TAG_STORIES[tag]).filter(Boolean);
  if (stories.length > 0) return stories;
  return job.fits.slice(0, 2);
}

export function getJobVisual(jobId: string): JobVisual {
  return JOB_VISUALS[jobId] ?? DEFAULT_JOB_VISUAL;
}

export function getYoutubeSearchKeywords(job: Job): string[] {
  return (
    YOUTUBE_SEARCH_KEYWORDS[job.id] ?? [
      `${job.title} 브이로그`,
      `${job.title} 하루`,
      `${job.title} 직업 소개`,
      `${job.title} 인터뷰`,
    ]
  );
}
