import { Locale } from "@/types/portfolio";

export const LOCALES: Locale[] = ["ja", "en", "ko"];

export const LOCALE_LABELS: Record<Locale, string> = {
  ja: "JP",
  en: "EN",
  ko: "KO",
};

export const dictionaries = {
  ja: {
    meta: {
      title: "イ・ウンビン (Lee Eun Been) | VFX 2D コンポジター ポートフォリオ",
      description:
        "Nukeを軸とした3D合成、2Dマットペイント、キーイング、ロトスコープ、クリーンアップのショーリールと制作工程をまとめたポートフォリオサイトです。",
    },
    nav: {
      role: "VFX 2D コンポジター",
      name: "イ・ウンビン | Lee Eun Been",
      showreel: "ショーリール",
      works: "作品一覧",
      tools: "NUKE Tools",
      skills: "スキル",
      contact: "お問い合わせ",
      resumeBtn: "履歴書・経歴書 (PDF)",
    },
    toolsPage: {
      backToPortfolio: "ポートフォリオへ戻る",
      eyebrow: "NUKE SCRIPT & PLUGIN DEVELOPMENT",
      pageTitle: "NUKE スクリプト・プラグイン開発記録",
      pageSubtitle:
        "実務での作業効率と正確性を高めるために制作したNUKEカスタムツールと、その開発プロセスをご紹介します。",
      hostLabel: "対応ソフト",
      stackLabel: "開発技術",
      purposeLabel: "開発目的",
      processTitle: "開発プロセス・課題解決",
      processSubtitle: "各工程ボタンをクリックすると、設計上の課題と解決策を切り替えて確認できます。",
      challengeTitle: "開発時の課題",
      solutionTitle: "実装・解決策",
    },
    hero: {
      eyebrow: "VFX 2D COMPOSITOR PORTFOLIO",
      headlineLine1: "現実とCGの境界をなくす、",
      headlineLine2: "精密なコンポジットを。",
      subheadline:
        "良いコンポジットは==「違和感のない自然さ」==から始まると信じています。\n光・色・影を徹底して合わせ、フィードバックに柔軟なノード構成で、\n日本の2D Compositorとしての参画を目指しています。",
      watchShowreel: "2026 ショーリールを再生",
      duration: "01:24",
      viewWorks: "制作工程を見る",
      hudLabel: "VIEWER: 1920×1080 / 24fps",
    },
    showreelModal: {
      title: "2026 Compositing Showreel — イ・ウンビン (Lee Eun Been)",
      subtitle: "タイムコードをクリックすると該当ショットへ移動できます。",
      shotsTitle: "ショーリール構成 (Shot Breakdown Index)",
      goToBreakdown: "制作工程・ノードを見る",
      close: "閉じる",
      videoPlaceholderNote:
        "※ 動画を読み込めない場合はパスをご確認ください (public/videos/showreel.mp4)。",
    },
    works: {
      sectionTitle: "Click to View Details",
      sectionDesc:
        "各ショットをクリックすると詳細な制作工程をご覧いただけます。",
      categories: {
        all: "すべて",
        "cg-integration": "3D合成",
        "set-extension": "2Dマットペイント",
        keying: "キーヤ (Keying)",
        rotoscoping: "ロトスコープ",
        cleanup: "ラン消し (Removing)",
      },
      viewProcess: "制作工程・ノード構成を見る",
      dragHint: "ドラッグして比較",
    },
    breakdown: {
      backToWorks: "作品一覧に戻る",
      specTitle: "Shot Specification",
      frames: "フレーム数 / FPS",
      resolution: "解像度",
      colorSpace: "カラースペース",
      role: "担当範囲",
      tools: "使用ソフト・ツール",
      durationLabel: "制作期間",
      durationValue: "3週間",
      toolsLabel: "使用プログラム",
      scopeLabel: "作業内容",
      videoInfoLabel: "映像情報",
      beforeAfterTitle: "Before / After 比較",
      beforeAfterSubtitle: "矢印を左右にドラッグして作業前後の比較を確認できます。",
      layersTitle: "工程別 課題・解決プロセス (Layer Breakdown)",
      layersSubtitle: "各ステップをクリックすると段階別の詳細な作業工程を確認できます。",
      challengeTitle: "課題 (Challenge)",
      solutionTitle: "解決策 (Solution)",
      nodeGraphTitle: "Nuke ノード構成 (Node Graph)",
      zoomIn: "拡大",
      zoomOut: "縮小",
      resetZoom: "リセット",
      dragToPan: "ドラッグで移動・クリックで拡大調整",
      backdropLegend: "Backdrop グループ解説",
    },
    skills: {
      sectionTitle: "Technical Skills & Pipeline",
      sectionDesc:
        "ショットの条件に合わせた精密なキーイング・ロト・クリーンアップから、AOVベースでのCG・実写トーンマッチングまで実務対応が可能です。",
      groups: [
        {
          title: "Compositing Skills",
          items: [
            "精密キーイング＆ロトスコープ作業",
            "クリーンアップ / ラン消し (Removing)",
            "カラーグレーディング＆ライティング",
            "3Dモデル合成＆AOVパスリビルド",
            "2Dマットペイント - 3D Card Placement, 3D Projection",
            "カメラアニメーション及び自然な遠近感・被写界深度の表現",
          ],
        },
        {
          title: "Software & Tools",
          items: [
            "Foundry NUKE (ノードベースコンポジット)",
            "Autodesk Maya (3Dモデリング・AOVパスレンダリング)",
            "Adobe Photoshop / Substance 3D Painter (素材・テクスチャ制作)",
            "Adobe Premiere Pro",
          ],
        },
      ],
    },
    contact: {
      sectionTitle: "Work Ethic & Contact",
      bio: "==「違和感のない自然な画づくり」==をモットーに、光・色・影のつながりを徹底的に観察してコンポジットを行っています。また、チームでのスムーズな修正対応を意識した整理されたノード組みを心がけています。現在、日本国内のVFXスタジオでの2Dコンポジター職を希望しております。",
      availability: "2026年 随時入社・面接可能（日本国内勤務希望）",
      copyEmail: "メールアドレスをコピー",
      copied: "コピーしました！",
      downloadResume: "履歴書・職務経歴書 (PDF)",
      emailAddress: "eunbeenlee027@gmail.com",
    },
    footer: {
      copyright: "© 2026 イ・ウンビン (Lee Eun Been) — VFX 2D Compositor Portfolio.",
      note: "Built with Next.js & Tailwind CSS for fast recruiter review.",
    },
  },
  en: {
    meta: {
      title: "Lee Eun Been | VFX 2D Compositor Portfolio",
      description:
        "2D Compositor portfolio of Lee Eun Been featuring Nuke-based 3D compositing, 2D matte painting, keying, rotoscoping, and cleanup showreel.",
    },
    nav: {
      role: "VFX 2D Compositor",
      name: "Lee Eun Been",
      showreel: "Showreel",
      works: "Works",
      tools: "NUKE Tools",
      skills: "Skills",
      contact: "Contact",
      resumeBtn: "Resume (PDF)",
    },
    toolsPage: {
      backToPortfolio: "Back to Portfolio",
      eyebrow: "NUKE SCRIPT & PLUGIN DEVELOPMENT",
      pageTitle: "NUKE Script & Plugin Development",
      pageSubtitle:
        "Custom NUKE tools and gizmos built to eliminate repetitive studio bottlenecks and accelerate accurate compositing workflows.",
      hostLabel: "Host App",
      stackLabel: "Tech Stack",
      purposeLabel: "Purpose",
      processTitle: "Development Process & Solutions",
      processSubtitle: "Select each stage below to inspect the engineering challenge and implementation.",
      challengeTitle: "Challenge",
      solutionTitle: "Implementation",
    },
    hero: {
      eyebrow: "VFX 2D COMPOSITOR PORTFOLIO",
      headlineLine1: "Crafting seamless frames",
      headlineLine2: "where reality meets CG.",
      subheadline:
        "I believe great compositing starts with =='invisible realism.'==\nMatching light, color, and shadow with clean, feedback-ready node scripts,\nI aim to join a Japanese VFX studio as a 2D Compositor.",
      watchShowreel: "Watch 2026 Showreel",
      duration: "01:24",
      viewWorks: "View Breakdowns",
      hudLabel: "VIEWER: 1920×1080 / 24fps",
    },
    showreelModal: {
      title: "2026 Compositing Showreel — Lee Eun Been",
      subtitle: "Click any timecode below to jump directly to that shot.",
      shotsTitle: "Shot Breakdown Index",
      goToBreakdown: "View Process & Node Tree",
      close: "Close",
      videoPlaceholderNote:
        "* Ensure public/videos/showreel.mp4 is present for playback.",
    },
    works: {
      sectionTitle: "Click to View Details",
      sectionDesc:
        "Click any shot below to inspect its full breakdown and process.",
      categories: {
        all: "All",
        "cg-integration": "3D Compositing",
        "set-extension": "2D Matte Painting",
        keying: "Keying",
        rotoscoping: "Rotoscoping",
        cleanup: "Removing / Cleanup",
      },
      viewProcess: "Process & Node Tree",
      dragHint: "Drag to compare",
    },
    breakdown: {
      backToWorks: "Back to Works",
      specTitle: "Shot Specification",
      frames: "Frames / FPS",
      resolution: "Resolution",
      colorSpace: "Color Space",
      role: "Contribution",
      tools: "Software & Tools",
      durationLabel: "Duration",
      durationValue: "3 Weeks",
      toolsLabel: "Tools",
      scopeLabel: "Work Scope",
      videoInfoLabel: "Video Spec",
      beforeAfterTitle: "Before / After Comparison",
      beforeAfterSubtitle: "Drag the handle left or right to compare before and after.",
      layersTitle: "Step-by-Step Problem & Solution (Layer Breakdown)",
      layersSubtitle: "Click each step to view the detailed breakdown for that stage.",
      challengeTitle: "Challenge",
      solutionTitle: "Solution",
      nodeGraphTitle: "Nuke Node Graph",
      zoomIn: "Zoom In",
      zoomOut: "Zoom Out",
      resetZoom: "Reset",
      dragToPan: "Drag to pan · Use controls to zoom",
      backdropLegend: "Backdrop Group Notes",
    },
    skills: {
      sectionTitle: "Technical Skills & Pipeline",
      sectionDesc:
        "Production-ready in shot-tailored keying, rotoscoping, and cleanup, as well as AOV-based CG-to-live-action tone matching.",
      groups: [
        {
          title: "Compositing Skills",
          items: [
            "Precision Keying & Rotoscoping",
            "Cleanup / Removing",
            "Color Grading & Lighting",
            "3D Model Integration & AOV Pass Rebuild",
            "2D Matte Painting - 3D Card Placement, 3D Projection",
            "Camera Animation & Natural Perspective / Depth of Field",
          ],
        },
        {
          title: "Software & Tools",
          items: [
            "Foundry NUKE (Node-based compositing)",
            "Autodesk Maya (3D modeling & AOV pass rendering)",
            "Adobe Photoshop / Substance 3D Painter (Asset & texture prep)",
            "Adobe Premiere Pro",
          ],
        },
      ],
    },
    contact: {
      sectionTitle: "Work Ethic & Contact",
      bio: "I believe ==great compositing is invisible==. I focus on matching real-world lighting, color, and shadows while maintaining clean, well-organized node trees for fast studio iteration. Currently seeking 2D Compositor opportunities in Japan.",
      availability: "Available for 2026 opportunities in Japan",
      copyEmail: "Copy Email",
      copied: "Copied!",
      downloadResume: "Download Resume (PDF)",
      emailAddress: "eunbeenlee027@gmail.com",
    },
    footer: {
      copyright: "© 2026 Lee Eun Been — VFX 2D Compositor Portfolio.",
      note: "Built with Next.js & Tailwind CSS for fast recruiter review.",
    },
  },
  ko: {
    meta: {
      title: "이은빈 (Lee Eun Been) | VFX 2D Compositor 포트폴리오",
      description:
        "Nuke 기반 3D 합성, 2D 매트 페인팅, 키잉, 로토스코핑, 클린업(Removing) 쇼릴 및 작업 과정을 담은 포트폴리오입니다.",
    },
    nav: {
      role: "VFX 2D Compositor",
      name: "이은빈 | Lee Eun Been",
      showreel: "쇼릴",
      works: "작업물",
      tools: "NUKE Tools",
      skills: "스킬",
      contact: "연락처",
      resumeBtn: "이력서 (PDF)",
    },
    toolsPage: {
      backToPortfolio: "포트폴리오 목록으로",
      eyebrow: "NUKE SCRIPT & PLUGIN DEVELOPMENT",
      pageTitle: "NUKE 스크립트 · 플러그인 개발",
      pageSubtitle:
        "반복적인 작업 시간을 줄이고 실무 정확도를 높이기 위해 NUKE 스크립트로 직접 개발한 커스텀 툴과 개발 과정을 소개합니다.",
      hostLabel: "실행 환경",
      stackLabel: "개발 기술",
      purposeLabel: "개발 목적",
      processTitle: "플러그인 개발 과정",
      processSubtitle: "각 단계를 클릭하여 개발 당시 부딪힌 문제점과 해결 과정 확인할 수 있습니다.",
      challengeTitle: "문제점",
      solutionTitle: "해결 과정",
    },
    hero: {
      eyebrow: "VFX 2D COMPOSITOR PORTFOLIO",
      headlineLine1: "현실과 가상의 경계를 지우는",
      headlineLine2: "정교한 레이어, 2D Compositor.",
      subheadline:
        "좋은 합성은 =='눈에 띄지 않는 자연스러움'==에서 시작된다고 믿습니다.\n빛·색·그림자를 끝까지 맞추고 피드백에 유연한 노드 스크립트로,\n일본 2D Compositor 합류를 희망합니다.",
      watchShowreel: "2026 쇼릴 바로보기",
      duration: "01:24",
      viewWorks: "세부 제작과정 보기",
      hudLabel: "VIEWER: 1920×1080 / 24fps",
    },
    showreelModal: {
      title: "2026 Compositing Showreel — 이은빈 (Lee Eun Been)",
      subtitle: "아래 타임코드를 클릭하면 쇼릴 영상의 해당 구간으로 바로 이동합니다.",
      shotsTitle: "쇼릴 구성 (Shot Breakdown Index)",
      goToBreakdown: "작업 과정 & 노드 보기",
      close: "닫기",
      videoPlaceholderNote:
        "* public/videos/showreel.mp4 파일을 확인해 주세요.",
    },
    works: {
      sectionTitle: "Click to View Details",
      sectionDesc:
        "각 샷을 클릭하면 세부 작업 과정을 볼 수 있습니다.",
      categories: {
        all: "전체",
        "cg-integration": "3D 합성",
        "set-extension": "2D 매트 페인팅",
        keying: "키잉 (Keyer)",
        rotoscoping: "로토스코핑",
        cleanup: "클린업 (Removing)",
      },
      viewProcess: "작업 과정 & 노드 보기",
      dragHint: "드래그하여 비교",
    },
    breakdown: {
      backToWorks: "작업물 목록으로",
      specTitle: "Shot Specification",
      frames: "프레임 수 / FPS",
      resolution: "해상도",
      colorSpace: "컬러 스페이스",
      role: "담당 파트",
      tools: "사용 프로그램",
      durationLabel: "제작 기간",
      durationValue: "3주",
      toolsLabel: "사용 프로그램",
      scopeLabel: "작업 내용",
      videoInfoLabel: "영상 정보",
      beforeAfterTitle: "Before / After 비교",
      beforeAfterSubtitle: "화살표를 좌우로 드래그해서 작품 전과 후를 확인할 수 있습니다.",
      layersTitle: "단계별 문제해결과정 (Layer Breakdown)",
      layersSubtitle: "각 단계를 클릭하여 단계별 세부 작업과정을 확인할 수 있습니다.",
      challengeTitle: "문제점 (Challenge)",
      solutionTitle: "해결 과정 (Solution)",
      nodeGraphTitle: "Nuke 노드 구성 (Node Graph)",
      zoomIn: "확대",
      zoomOut: "축소",
      resetZoom: "초기화",
      dragToPan: "드래그하여 이동 · 버튼으로 확대/축소",
      backdropLegend: "Backdrop 영역별 정리",
    },
    skills: {
      sectionTitle: "Technical Skills & Pipeline",
      sectionDesc:
        "샷 컨디션에 맞춘 정밀 키잉·로토·클린업과 AOV 기반 CG·실사 톤 매칭 실무가 가능합니다.",
      groups: [
        {
          title: "Compositing Skills",
          items: [
            "정밀 키잉 & 로토스코핑 작업",
            "클린업 / 리무빙",
            "컬러 그레이딩 & 라이팅",
            "3D 모델 합성 & AOV 패스 리빌드",
            "2D 매트 페인팅 - 3D Card Placement, 3D Projection",
            "카메라 애니메이션 및 자연스러운 원근감과 심도 구현",
          ],
        },
        {
          title: "Software & Tools",
          items: [
            "Foundry NUKE (노드 기반 합성)",
            "Autodesk Maya (3D 모델링 및 AOV 패스 렌더링)",
            "Adobe Photoshop / Substance 3D Painter (소스 및 텍스처 작업)",
            "Adobe Premiere Pro",
          ],
        },
      ],
    },
    contact: {
      sectionTitle: "Work Ethic & Contact",
      bio: "좋은 합성은 =='눈에 띄지 않는 자연스러움'==에서 시작된다고 믿습니다. 빛과 색, 그림자의 연결고리를 끝까지 추적하며 리뷰 피드백을 빠르게 반영할 수 있는 깔끔한 노드 스크립트를 작성합니다. 현재 일본 VFX 스튜디오의 2D Compositor 포지션 합류를 희망하고 있습니다.",
      availability: "2026년 일본 취업 및 면접 가능",
      copyEmail: "이메일 주소 복사",
      copied: "복사되었습니다!",
      downloadResume: "이력서 · 경력기술서 (PDF)",
      emailAddress: "eunbeenlee027@gmail.com",
    },
    footer: {
      copyright: "© 2026 이은빈 (Lee Eun Been) — VFX 2D Compositor Portfolio.",
      note: "Built with Next.js & Tailwind CSS for fast recruiter review.",
    },
  },
} as const;

export function getDictionary(locale: Locale) {
  return dictionaries[locale] ?? dictionaries.ja;
}
