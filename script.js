const portfolioData = {
  profile: {
    name: "홍길동",
    initials: "HG",
    eyebrow: "PRODUCT-DRIVEN FRONTEND ENGINEER",
    title: "문제를 제품으로 바꾸는 프론트엔드 개발자",
    intro: "사용자 흐름을 단순하게 만들고, 서비스의 첫인상을 설계하는 데 강점이 있습니다.",
    summary:
      "React와 TypeScript를 중심으로 제품 개발, 디자인 시스템 정리, 성능 개선, 협업 생산성 향상까지 연결해 온 개발자입니다. 이 객체의 텍스트와 링크만 바꾸면 본인 포트폴리오로 바로 사용할 수 있습니다.",
    availabilityTitle: "지금 필요한 제품 팀에 바로 기여할 준비",
    availabilityCopy:
      "빠르게 프로토타입을 만들고, 작은 디테일까지 다듬으며, 배포 이후의 유지보수까지 고려해 구현합니다.",
    about:
      "좋은 포트폴리오는 단순히 기술 스택을 나열하는 페이지가 아니라, 어떤 문제를 어떻게 풀어왔는지 보여주는 제품이라고 생각합니다. 그래서 이 템플릿도 소개, 기술, 프로젝트, 경험, 연락 흐름이 자연스럽게 이어지도록 설계했습니다.",
    codeSnippet: [
      "const developer = {",
      "  name: \"홍길동\",",
      "  base: \"Seoul / Remote\",",
      "  focus: [\"UX\", \"DX\", \"Performance\"],",
      "  ships: \"ideas -> product\",",
      "  nextMove: \"Build with clarity\"",
      "};"
    ]
  },
  heroLinks: [
    {
      label: "GitHub",
      href: "https://github.com/your-id",
      variant: "primary"
    },
    {
      label: "Email",
      href: "mailto:hello@example.com",
      variant: "secondary"
    },
    {
      label: "Resume",
      href: "https://example.com/resume.pdf",
      variant: "ghost"
    }
  ],
  stats: [
    { value: "12+", label: "프로덕션 프로젝트" },
    { value: "04", label: "핵심 전문 영역" },
    { value: "100%", label: "GitHub Pages 호환" }
  ],
  focus: ["React", "TypeScript", "Design Systems", "Performance"],
  strengths: [
    {
      title: "문제 정의부터 시작",
      description:
        "기능을 만들기 전에 사용자의 막힘과 팀의 목표를 함께 정리해, 구현 방향이 흔들리지 않게 만듭니다."
    },
    {
      title: "디자인과 개발을 연결",
      description:
        "화면을 그대로 옮기는 데서 그치지 않고, 반복 가능한 컴포넌트와 토큰 구조로 유지보수성을 확보합니다."
    },
    {
      title: "속도와 품질의 균형",
      description:
        "빠르게 보여줄 수 있는 버전을 먼저 만들고, 이후 데이터 구조와 성능, 협업 문서화를 정리합니다."
    }
  ],
  stackGroups: [
    {
      name: "Frontend",
      description: "상호작용이 많은 제품 UI를 빠르고 안정적으로 구현합니다.",
      items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Framer Motion"]
    },
    {
      name: "Product & DX",
      description: "반복 작업을 줄이고 팀이 더 빨리 배포할 수 있게 개선합니다.",
      items: ["Storybook", "Design Tokens", "ESLint", "Vite", "GitHub Actions"]
    },
    {
      name: "Collaboration",
      description: "디자인, 기획, 개발이 같은 그림을 보도록 돕는 문서화와 소통을 중요하게 생각합니다.",
      items: ["Figma", "Notion", "Jira", "Slack", "Markdown"]
    }
  ],
  projects: [
    {
      title: "SaaS Admin Redesign",
      period: "2025",
      description:
        "복잡한 운영 화면을 역할 중심의 정보 구조로 재정리하고, 공통 패턴을 묶어 관리 효율을 높인 프로젝트입니다.",
      impact: "운영 플로우 30% 단축",
      tags: ["React", "TypeScript", "Charts", "Accessibility"],
      achievements: [
        "대시보드 카드, 테이블, 필터 컴포넌트를 공통화해 신규 화면 개발 시간을 단축했습니다.",
        "키보드 네비게이션과 대비 비율을 개선해 접근성을 높였습니다.",
        "API 상태 처리와 빈 화면 경험까지 설계해 실제 운영 만족도를 높였습니다."
      ],
      links: [
        { label: "GitHub", href: "https://github.com/your-id/admin-redesign" },
        { label: "Live", href: "https://example.com/admin-redesign" }
      ]
    },
    {
      title: "Developer Community Platform",
      period: "2024",
      description:
        "콘텐츠 탐색, 작성, 북마크 흐름을 단순화해 참여율을 높이는 커뮤니티 프론트엔드를 구축했습니다.",
      impact: "재방문율 18% 상승",
      tags: ["Next.js", "SSR", "SEO", "CMS"],
      achievements: [
        "홈, 글 상세, 검색 흐름을 다시 설계해 진입 후 이탈률을 낮췄습니다.",
        "검색 엔진 노출을 고려한 메타 구조와 공유 카드 구성을 정리했습니다.",
        "콘텐츠 에디터 주변 UI를 개선해 작성 경험을 단순하게 만들었습니다."
      ],
      links: [
        { label: "GitHub", href: "https://github.com/your-id/community-platform" },
        { label: "Case Study", href: "https://example.com/community-case-study" }
      ]
    },
    {
      title: "Portfolio Design System",
      period: "2024",
      description:
        "개인 브랜딩 사이트와 랜딩 페이지를 반복 제작할 수 있도록 토큰 기반 UI 세트를 정리한 작업입니다.",
      impact: "신규 페이지 제작 시간 절반 단축",
      tags: ["Design Tokens", "Storybook", "CSS", "Branding"],
      achievements: [
        "타이포, 컬러, 간격, 카드 구조를 재사용 가능한 기준으로 정리했습니다.",
        "페이지별 비주얼 무드를 유지하면서도 구성은 빠르게 바꿀 수 있게 만들었습니다.",
        "문서화를 함께 작성해 다른 팀원도 같은 컴포넌트를 일관되게 사용할 수 있게 했습니다."
      ],
      links: [
        { label: "GitHub", href: "https://github.com/your-id/portfolio-system" }
      ]
    },
    {
      title: "Growth Experiment Microsite",
      period: "2023",
      description:
        "마케팅 팀과 함께 짧은 실험 주기로 제작한 캠페인 마이크로사이트 시리즈입니다.",
      impact: "랜딩 전환율 22% 개선",
      tags: ["Landing Page", "A/B Test", "Analytics", "Performance"],
      achievements: [
        "실험 가설별로 메시지와 CTA 위치를 바꾸는 구조를 만들어 반복 테스트를 쉽게 했습니다.",
        "이미지 최적화와 레이아웃 안정성을 개선해 초기 로딩 체감을 높였습니다.",
        "성과 측정 이벤트를 미리 정의해 실험 회고와 다음 의사결정에 활용했습니다."
      ],
      links: [
        { label: "Live", href: "https://example.com/growth-microsite" }
      ]
    }
  ],
  principles: [
    {
      title: "Narrative First",
      description: "포트폴리오를 스킬 목록이 아니라, 내가 어떤 문제를 해결해 왔는지 보여주는 이야기 구조로 만듭니다."
    },
    {
      title: "System Thinking",
      description: "페이지를 한 번 예쁘게 만드는 것보다, 이후 섹션을 계속 확장해도 흐름이 무너지지 않게 설계합니다."
    },
    {
      title: "Ship Ready",
      description: "GitHub Pages에 바로 올릴 수 있는 정적 구조라서 배포와 유지보수가 단순합니다."
    }
  ],
  timeline: [
    {
      role: "Senior Frontend Engineer",
      company: "Product Studio",
      period: "2024 - Present",
      summary:
        "서비스 리뉴얼과 신규 기능 개발을 병행하면서 공통 컴포넌트 구조와 협업 방식까지 함께 개선했습니다.",
      points: [
        "디자인 시스템 기반 화면 구조를 정리해 여러 제품군에서 재사용 가능하게 만들었습니다.",
        "기획, 디자인, 프론트엔드 사이 요구사항 정리를 주도해 개발 리드타임을 줄였습니다."
      ]
    },
    {
      role: "Frontend Developer",
      company: "B2B SaaS Team",
      period: "2022 - 2024",
      summary:
        "운영 도구와 고객용 웹앱을 개발하며 성능과 사용성 개선 작업을 지속적으로 진행했습니다.",
      points: [
        "사용자 피드백을 바탕으로 복잡한 테이블 화면을 재구성해 학습 비용을 낮췄습니다.",
        "릴리즈 체크리스트와 프론트엔드 문서 템플릿을 만들어 협업 생산성을 높였습니다."
      ]
    }
  ],
  contact: {
    title: "팀과 제품에 맞는 웹 경험을 같이 만들고 싶습니다",
    note:
      "링크와 텍스트를 본인 정보로 바꾼 뒤 GitHub 저장소에 올리면 바로 포트폴리오 사이트로 사용할 수 있습니다.",
    actions: [
      {
        label: "메일 보내기",
        href: "mailto:hello@example.com",
        variant: "primary"
      },
      {
        label: "GitHub 보기",
        href: "https://github.com/your-id",
        variant: "secondary"
      }
    ]
  }
};

const selectors = {
  heroEyebrow: document.getElementById("hero-eyebrow"),
  heroTitle: document.getElementById("hero-title"),
  heroIntro: document.getElementById("hero-intro"),
  heroSummary: document.getElementById("hero-summary"),
  availabilityTitle: document.getElementById("availability-title"),
  availabilityCopy: document.getElementById("availability-copy"),
  aboutCopy: document.getElementById("about-copy"),
  codeSnippet: document.getElementById("code-snippet"),
  heroActions: document.getElementById("hero-actions"),
  statGrid: document.getElementById("stat-grid"),
  focusTags: document.getElementById("focus-tags"),
  strengthGrid: document.getElementById("strength-grid"),
  stackGrid: document.getElementById("stack-grid"),
  projectsGrid: document.getElementById("projects-grid"),
  principlesGrid: document.getElementById("principles-grid"),
  timeline: document.getElementById("timeline"),
  contactTitle: document.getElementById("contact-title"),
  contactNote: document.getElementById("contact-note"),
  contactActions: document.getElementById("contact-actions"),
  footerName: document.getElementById("footer-name"),
  year: document.getElementById("year")
};

const isExternalLink = (href) => /^https?:\/\//.test(href);

function createLink(link) {
  const anchor = document.createElement("a");
  anchor.className = `button-link ${link.variant || "secondary"}`;
  anchor.href = link.href;
  anchor.textContent = link.label;

  if (isExternalLink(link.href)) {
    anchor.target = "_blank";
    anchor.rel = "noreferrer";
  }

  return anchor;
}

function renderHero() {
  const { profile, heroLinks, stats, focus } = portfolioData;

  selectors.heroEyebrow.textContent = profile.eyebrow;
  selectors.heroTitle.textContent = profile.title;
  selectors.heroIntro.textContent = profile.intro;
  selectors.heroSummary.textContent = profile.summary;
  selectors.availabilityTitle.textContent = profile.availabilityTitle;
  selectors.availabilityCopy.textContent = profile.availabilityCopy;
  selectors.aboutCopy.textContent = profile.about;
  selectors.codeSnippet.textContent = profile.codeSnippet.join("\n");
  selectors.footerName.textContent = profile.name;

  heroLinks.forEach((link) => {
    selectors.heroActions.appendChild(createLink(link));
  });

  stats.forEach((stat) => {
    const card = document.createElement("article");
    card.className = "stat-card";
    card.innerHTML = `
      <span class="stat-value">${stat.value}</span>
      <span class="stat-label">${stat.label}</span>
    `;
    selectors.statGrid.appendChild(card);
  });

  focus.forEach((item) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = item;
    selectors.focusTags.appendChild(chip);
  });
}

function renderStrengths() {
  portfolioData.strengths.forEach((strength) => {
    const card = document.createElement("article");
    card.className = "strength-card";
    card.setAttribute("data-reveal", "");
    card.innerHTML = `
      <h3>${strength.title}</h3>
      <p>${strength.description}</p>
    `;
    selectors.strengthGrid.appendChild(card);
  });
}

function renderStack() {
  portfolioData.stackGroups.forEach((group) => {
    const card = document.createElement("article");
    card.className = "stack-card";
    card.setAttribute("data-reveal", "");
    card.innerHTML = `
      <h3>${group.name}</h3>
      <p>${group.description}</p>
      <ul class="stack-list">
        ${group.items.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    `;
    selectors.stackGrid.appendChild(card);
  });
}

function renderProjects() {
  portfolioData.projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.setAttribute("data-reveal", "");
    card.innerHTML = `
      <div class="project-top">
        <div>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
        </div>
        <span class="project-period">${project.period}</span>
      </div>
      <span class="project-impact">${project.impact}</span>
      <div class="project-tags">
        ${project.tags.map((tag) => `<span class="chip">${tag}</span>`).join("")}
      </div>
      <ul class="project-achievements">
        ${project.achievements.map((item) => `<li>${item}</li>`).join("")}
      </ul>
      <div class="project-links">
        ${project.links
          .map((link) => {
            const extra = isExternalLink(link.href) ? ' target="_blank" rel="noreferrer"' : "";
            return `<a class="project-link" href="${link.href}"${extra}>${link.label}</a>`;
          })
          .join("")}
      </div>
    `;
    selectors.projectsGrid.appendChild(card);
  });
}

function renderPrinciples() {
  portfolioData.principles.forEach((principle) => {
    const card = document.createElement("article");
    card.className = "principle-card";
    card.setAttribute("data-reveal", "");
    card.innerHTML = `
      <h3>${principle.title}</h3>
      <p>${principle.description}</p>
    `;
    selectors.principlesGrid.appendChild(card);
  });
}

function renderTimeline() {
  portfolioData.timeline.forEach((item) => {
    const entry = document.createElement("li");
    entry.className = "timeline-item";
    entry.setAttribute("data-reveal", "");
    entry.innerHTML = `
      <article class="timeline-card">
        <div class="timeline-head">
          <div>
            <h3 class="timeline-role">${item.role}</h3>
            <p class="timeline-company">${item.company}</p>
          </div>
          <span class="timeline-period">${item.period}</span>
        </div>
        <p class="timeline-copy">${item.summary}</p>
        <ul class="timeline-points">
          ${item.points.map((point) => `<li>${point}</li>`).join("")}
        </ul>
      </article>
    `;
    selectors.timeline.appendChild(entry);
  });
}

function renderContact() {
  const { contact } = portfolioData;
  selectors.contactTitle.textContent = contact.title;
  selectors.contactNote.textContent = contact.note;

  contact.actions.forEach((action) => {
    selectors.contactActions.appendChild(createLink(action));
  });
}

function setupRevealAnimations() {
  const revealTargets = document.querySelectorAll("[data-reveal]");

  if (!("IntersectionObserver" in window)) {
    revealTargets.forEach((target) => target.classList.add("is-visible"));
    return;
  }

  revealTargets.forEach((target, index) => {
    target.style.transitionDelay = `${Math.min(index * 70, 320)}ms`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.18
    }
  );

  revealTargets.forEach((target) => observer.observe(target));
}

function setupSectionSpy() {
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  if (!("IntersectionObserver" in window)) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    {
      rootMargin: "-42% 0px -42% 0px",
      threshold: 0
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function init() {
  renderHero();
  renderStrengths();
  renderStack();
  renderProjects();
  renderPrinciples();
  renderTimeline();
  renderContact();
  setupRevealAnimations();
  setupSectionSpy();
  selectors.year.textContent = new Date().getFullYear();
}

init();
