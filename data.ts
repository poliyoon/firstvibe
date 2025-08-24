export interface Idea {
  icon: string;
  title: string;
  desc: string;
}

export interface ContentData {
  hero: {
    brand: string;
    tagline: string;
    one_liner: string;
    cta_label: string;
    cta_target: string;
  };
  ideas: Idea[];
  footer: {
    copyright_name: string;
    links: {
      label: string;
      href: string;
    }[];
  };
}

export const content: ContentData = {
  hero: {
    brand: "윤씨네",
    tagline: "신뢰를 기반으로 핵심을 전달하는 기술.",
    one_liner: "복잡한 문제를 명확한 아이디어로 정의하고, 빠른 실행으로 가치를 증명합니다.",
    cta_label: "핵심 아이디어 보기",
    cta_target: "#ideas",
  },
  ideas: [
    {
      icon: "🎯",
      title: "목표 중심의 문제 정의",
      desc: "비즈니스 목표에 맞춰 핵심 문제를 정의합니다. 불필요한 과정을 최소화하고 가장 중요한 것에 집중합니다.",
    },
    {
      icon: "⚡️",
      title: "초경량·고속 실행",
      desc: "빠른 프로토타이핑과 반복을 통해 아이디어를 현실로 만듭니다. 속도는 가장 강력한 경쟁력입니다.",
    },
    {
      icon: "🤝",
      title: "신뢰 기반의 협업",
      desc: "투명한 커뮤니케이션과 책임감 있는 태도로 함께 성장하는 파트너십을 구축합니다.",
    },
  ],
  footer: {
    copyright_name: "윤씨네",
    links: [
      {
        label: "GitHub",
        href: "#",
      },
      {
        label: "LinkedIn",
        href: "#",
      },
    ],
  },
};