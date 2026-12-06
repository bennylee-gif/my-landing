export const landingContent = {
  brand: {
    name: '투운사 Pass',
    homeLabel: '투운사 Pass 홈으로 이동',
  },
  navigation: {
    ariaLabel: '주요 메뉴',
    links: [
      { label: '준비의 어려움', href: '#challenges' },
      { label: '학습 흐름', href: '#flow' },
      { label: '자주 묻는 질문', href: '#faq' },
      { label: '핵심 기능', href: '#features' },
    ],
  },
  hero: {
    eyebrow: '투자자산운용사 시험 준비의 새로운 기준',
    title: '투자자산운용사 시험,\n오늘부터 계획적으로 준비하세요',
    description:
      '시험일까지 맞춤 학습 계획을 세우고, 핵심 개념부터 문제 풀이와 복습까지 이어가세요.',
    cta: '학습 흐름 살펴보기',
    ctaHref: '#flow',
    secondaryCta: '핵심 기능 보기',
    secondaryHref: '#features',
    proof: '나만의 계획으로 한 걸음씩 준비해요',
    bottomLabel: '시험 준비의 모든 흐름을 한곳에서',
    subjectTags: ['핵심 개념', '문제 풀이', '오답 복습', '진도 관리'],
    preview: {
      ariaLabel: '투운사 Pass 학습 대시보드 미리보기',
      kicker: 'MY STUDY PLAN',
      status: '학습 중',
      greeting: '오늘의 학습',
      title: '계획대로 차근차근',
      calendarMonth: 'NOV',
      calendarDay: '18',
      progressLabel: '전체 학습 진도',
      progressValue: '68%',
      progressNote: '이번 주 목표까지 잘 진행하고 있어요.',
      subjects: [
        { name: '금융상품 및 세제', detail: '3개 단원' },
        { name: '투자운용 및 전략', detail: '2개 단원' },
        { name: '직무윤리 및 법규', detail: '복습하기' },
      ],
      footer: '오늘의 학습 계획을 완료했어요',
      floatingTitle: '이번 주 학습 목표',
      floatingDetail: '목표의 4 / 5일 달성',
    },
  },
  challenges: {
    eyebrow: 'THE CHALLENGE',
    title: '시험 준비, 어디서부터 시작할지 막막하다면',
    description:
      '공부할 범위와 일정, 복습할 과목을 정하는 일을 혼자 고민하지 않도록 도와요.',
    items: [
      {
        icon: '▤',
        title: '방대한 학습 범위',
        description: '무엇부터 시작할지 고민돼요.',
      },
      {
        icon: 'Aa',
        title: '어려운 금융 용어',
        description: '개념을 이해하는 데 시간이 걸려요.',
      },
      {
        icon: '◷',
        title: '학습 계획 수립',
        description: '시험일까지 어떻게 공부할지 막막해요.',
      },
      {
        icon: '⌕',
        title: '취약 과목 파악',
        description: '무엇을 더 복습해야 할지 알기 어려워요.',
      },
    ],
  },
  flow: {
    eyebrow: 'A CLEAR STUDY FLOW',
    title: '계획하고, 풀고, 다시 확인하는 학습',
    description:
      '시험 준비 과정을 단계별로 이어가며 학습 진도를 관리해요.',
    steps: [
      {
        icon: '▦',
        title: '계획 세우기',
        description: '시험일까지 맞춤형 학습 계획을 세워요.',
      },
      {
        icon: '✓',
        title: '문제 풀기',
        description: '학습 자료를 바탕으로 만든 문제를 풀고 해설을 확인해요.',
      },
      {
        icon: '↻',
        title: '복습하기',
        description: '오답과 취약점을 확인하고 반복 학습해요.',
      },
    ],
  },
  faq: {
    eyebrow: 'FAQ',
    title: '자주 묻는 질문',
    description: '투운사 Pass에 대해 궁금한 점을 확인해보세요.',
    items: [
      {
        question: '투운사 Pass는 어떤 서비스인가요?',
        answer:
          '투자자산운용사 시험을 준비할 수 있도록 학습 계획, 핵심 개념, 문제 풀이와 복습을 한곳에서 제공하는 학습 서비스예요.',
      },
      {
        question: '시험일까지 학습 계획을 세울 수 있나요?',
        answer:
          '시험 일정에 맞춰 학습할 내용을 단계별로 계획하고, 진도를 확인하며 꾸준히 준비할 수 있도록 도와드려요.',
      },
      {
        question: '틀린 문제는 다시 확인할 수 있나요?',
        answer:
          '문제 풀이 후 정답 해설을 확인하고, 오답과 취약한 부분을 모아 반복해서 복습할 수 있어요.',
      },
    ],
  },
  features: {
    eyebrow: 'BUILT FOR YOUR STUDY',
    title: '시험 준비에 필요한 학습 기능을 한곳에서',
    description:
      '개념 학습부터 문제 풀이, 오답과 진도 관리까지 이어가세요.',
    items: [
      {
        icon: 'Aa',
        title: '핵심 개념·금융 용어',
        description: '과목별 핵심 개념과 용어를 살펴봐요.',
      },
      {
        icon: '▤',
        title: '학습 자료 기반 문제',
        description: '학습 자료를 바탕으로 생성된 문제를 풀어요.',
      },
      {
        icon: '✓',
        title: '정답 해설·오답 노트',
        description: '해설을 확인하고 오답을 복습해요.',
      },
      {
        icon: '⌁',
        title: '진도·취약점 관리',
        description: '학습 진도와 과목별 정답률을 확인해요.',
      },
    ],
  },
  closing: {
    eyebrow: 'YOUR NEXT STEP STARTS HERE',
    title: '시험 준비의 막막함을\n계획적인 학습으로 바꿔보세요',
    description:
      '투운사 Pass와 함께 오늘 할 일부터 하나씩 시작해요.',
    cta: '학습 기능 둘러보기',
    ctaHref: '#features',
  },
  footer: {
    note: '투자자산운용사 시험 준비를 위한 학습 서비스',
    copyright: '© 2026 투운사 Pass. All rights reserved.',
  },
}
