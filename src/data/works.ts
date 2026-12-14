import { ShowreelShot, WorkItem } from "@/types/portfolio";

export const SHOWREEL_VIDEO_SRC = "/videos/showreel.mp4?v=4";

export const showreelShots: ShowreelShot[] = [
  {
    timecode: "00:02",
    seconds: 2,
    title: {
      ja: "3D合成 - 実写室内空間への3Dモデル合成",
      en: "3D Compositing - 3D Model Integration in Live-Action Room",
      ko: "3D 합성 - 실사 실내 공간 3D 모델 합성",
    },
    category: "3D Compositing",
    slug: "3d-compositing-toys",
  },
  {
    timecode: "00:12",
    seconds: 12,
    title: {
      ja: "2Dマットペイント - 3Dプロジェクション＆ブルースクリーン・キーイング",
      en: "2D Matte Painting - 3D Projection & Blue Screen Keying",
      ko: "2D 매트 페인팅 - 3D 프로젝션 & 블루스크린 키잉",
    },
    category: "2D Matte Painting",
    slug: "2d-matte-painting-station",
  },
  {
    timecode: "00:29",
    seconds: 29,
    title: {
      ja: "ライティング - 発光する人工衛星3Dモデル合成",
      en: "Lighting - Glowing Satellite 3D Model Compositing",
      ko: "라이팅 - 빛나는 인공위성 3D 모델 합성",
    },
    category: "3D Compositing",
    slug: "satellite-compositing",
  },
  {
    timecode: "00:43",
    seconds: 43,
    title: {
      ja: "キーイング (Keyer) - 髪の毛ディテール抽出",
      en: "Keyer - Fine Hair Detail Extraction",
      ko: "키잉 (Keyer) - 머리카락 디테일 추출",
    },
    category: "Keyer",
    slug: "keyer-tatami-room",
  },
  {
    timecode: "01:00",
    seconds: 60,
    title: {
      ja: "ロトスコープ - バレリーナ精密ロト",
      en: "Rotoscope - Ballet Dancer Precision Roto",
      ko: "로토스코프 - 발레리나 정밀 로토",
    },
    category: "Rotoscoping",
    slug: "rotoscoping-ballet-studio",
  },
  {
    timecode: "01:14",
    seconds: 74,
    title: {
      ja: "クリーンアップ (Removing) - テーブル上の不要物除去",
      en: "Removing - Table Prop & Crumb Cleanup",
      ko: "클린업 (Removing) - 테이블 위 불필요 소품 제거",
    },
    category: "Removing",
    slug: "removing-table-cleanup",
  },
];

export const worksData: WorkItem[] = [
  {
    slug: "3d-compositing-toys",
    category: "cg-integration",
    title: {
      ja: "3D合成 - 実写室内空間への3Dモデル合成",
      en: "3D Compositing - 3D Model Integration in Live-Action Room",
      ko: "3D 합성 - 실사 실내 공간 3D 모델 합성",
    },
    shortSummary: {
      ja: "フローリングでモップ掛けをする子供の実写プレートに対し、カメラトラッキング・3D配置、AOVパス合成、ロトスコープ＆色調節を行い自然に統合。",
      en: "Integrated 3D toy assets into a live-action indoor plate through camera tracking & modeling, AOV pass compositing, and precision rotoscoping.",
      ko: "마루 바닥 위에서 밀대를 들고 있는 아이의 실사 플레이트에\n카메라 트래킹·3D 모델링, AOV 패스 합성, 로토스코핑 및 색보정을 거쳐\n자연스럽게 통합했습니다.",
    },
    tools: ["Maya", "NUKE"],
    duration: {
      ja: "3週間",
      en: "3 Weeks",
      ko: "3주",
    },
    tags: [
      "Camera Tracking",
      "3D Modeling",
      "AOV Pass",
      "Rotoscope",
      "Shadow",
    ],
    spec: {
      frames: "24fps (00:02 – 00:12)",
      resolution: "1920 × 1080 (FHD)",
      colorSpace: "Linear / sRGB",
      role: {
        ja: "カメラトラッキング＆モデリング・AOVパス合成・ロトスコープ＆色調節",
        en: "Camera Tracking & Modeling · AOV Pass Comp · Rotoscoping & Grading",
        ko: "카메라 트래킹 & 모델링 · AOV 패스 합성 · 로토스코핑 및 색보정",
      },
    },
    beforeAfter: {
      beforeLabel: "Original",
      afterLabel: "Final",
      beforeSrc: "/videos/work-01-before.mp4?v=2",
      afterSrc: "/videos/work-01-after.mp4?v=2",
      mediaType: "video",
      demoTheme: "mech-cg",
    },
    layers: [
      {
        id: "plate",
        label: { ja: "01. 元素材 (Original)", en: "01. Original Plate", ko: "01. 원본 (Original)" },
        description: {
          ja: "フローリングの上でモップを持つ子供の実写オリジナルプレートです。",
          en: "Original live-action plate of a child holding a mop on a wooden floor.",
          ko: "마루 바닥 위에서 밀대를 들고 있는 아이의 원본 실사 플레이트입니다.",
        },
        mediaType: "image",
        src: "/images/work-01-before.jpg?v=2",
      },
      {
        id: "camera-tracking",
        label: {
          ja: "01. カメラトラッキング",
          en: "01. Camera Tracking",
          ko: "01. 카메라 트래킹",
        },
        description: {
          ja: "プレートのカメラをトラッキングし、3D空間のグラウンドを精密に整合しました。",
          en: "Tracked the plate camera and aligned the 3D ground plane precisely to the footage.",
          ko: "원본 플레이트의 카메라를 트래킹해 3D 공간의 그라운드(Ground) 정합을 맞추었습니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-01-layer-2-1-a.webp",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-01-layer-2-1-b.webp",
            challenge: {
              ja: "NUKEでトラッキングしたカメラをMayaへ読み込み、グラウンド用プレートを作成してモデルを配置したところ、==トラッキングのズレ==によりおもちゃが画面内で==ガタつく（ジッター）現象==が発生しました。",
              en: "After exporting the NUKE camera track to Maya and placing models on a generated ground plate, ==slight tracking drift== caused the toys to ==jitter== within the frame.",
              ko: "NUKE 카메라 트래킹 후 Maya 배치 시 ==트래킹 정합이 미세하게 어긋나== 덜컹거림",
            },
            solution: {
              ja: "NUKE内で==3D Cardを用いてグラウンドを直接生成==し、映像とのトラッキングを正確に一致させた上でMayaへエクスポートし、そのCard上にモデルを再配置することでズレを解消しました。",
              en: "==Generated the ground plane directly inside NUKE using a 3D Card== aligned to the footage track, exported it to Maya, and re-placed the models onto the Card to eliminate jitter.",
              ko: "NUKE에서 ==그라운드를 직접 생성==해 정렬한 뒤 Maya에서 ==Card 위에 모델을 재배치==",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "key",
      },
      {
        id: "modeling",
        label: {
          ja: "02. モデリング",
          en: "02. Modeling",
          ko: "02. 모델링",
        },
        description: {
          ja: "シーンに配置した3Dおもちゃアセットをインタラクティブに確認できます。",
          en: "Inspect the 3D toy assets placed into the scene in the interactive viewer.",
          ko: "장면에 배치한 3D 장난감 모델링 에셋을 인터랙티브 뷰어로 확인할 수 있습니다.",
        },
        issues: [],
        mediaType: "demo",
        demoVariant: "cg",
        modelSrc: "/models/toy_geo4_opt.glb",
      },
      {
        id: "aov-passes",
        label: {
          ja: "03. AOVパス",
          en: "03. AOV Passes",
          ko: "03. AOV 패스",
        },
        description: {
          ja: "Mayaから出力した各種AOVパス（Beauty・Diffuse・Specular・Cryptomatteなど）です。",
          en: "Individual AOV passes rendered from Maya (Beauty, Diffuse, Specular, Cryptomatte, etc.).",
          ko: "Maya에서 추출한 각 AOV 패스(Beauty, Diffuse, Specular, Cryptomatte 등) 구성입니다.",
        },
        issues: [],
        mediaType: "demo",
        demoVariant: "cg",
        aovPasses: [
          { id: "beauty", label: "Beauty", src: "/images/aov/work-01/beauty.jpg" },
          { id: "diffuse", label: "Diffuse", src: "/images/aov/work-01/diffuse.jpg" },
          { id: "specular", label: "Specular", src: "/images/aov/work-01/specular.jpg" },
          { id: "coat", label: "Coat", src: "/images/aov/work-01/coat.jpg" },
          { id: "transmission", label: "Transmission", src: "/images/aov/work-01/transmission.jpg" },
          { id: "ambient", label: "Ambient", src: "/images/aov/work-01/ambient.jpg" },
          { id: "crypto_object", label: "Crypto Object", src: "/images/aov/work-01/crypto_object.jpg" },
          { id: "crypto_material", label: "Crypto Material", src: "/images/aov/work-01/crypto_material.jpg" },
          { id: "crypto_asset", label: "Crypto Asset", src: "/images/aov/work-01/crypto_asset.jpg" },
        ],
      },
      {
        id: "aov-comp",
        label: {
          ja: "04. パス合成",
          en: "04. Pass Compositing",
          ko: "04. 패스 합성",
        },
        description: {
          ja: "Mayaから出力したSpecular・Diffuse・Ambient ShadowなどのAOVパスを用い、室内の光源に合わせて質感を具体化しました。",
          en: "Refined toy surface textures to match the indoor lighting using Specular, Diffuse, and Ambient Shadow AOV passes from Maya.",
          ko: "Maya에서 추출한 Specular, Diffuse, Ambient Shadow 등 AOV 패스를 활용해 실내 광원에 맞추어 장난감의 질감을 구체화했습니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-01-layer-3-1-a.webp?v=2",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-01-layer-3-1-b.webp?v=2",
            compareSlider: true,
            sideBySideCompare: true,
            challenge: {
              ja: "プラスチック製のおもちゃ、サッカーボール、ブロックなど素材が多様であり、室内光に対する==質感や反射の強さがオブジェクトごとに異なっていました==。",
              en: "Different toy materials (plastic, soccer ball, wooden blocks) required ==distinct specular reflections and surface shading== under the indoor light.",
              ko: "장난감, 축구공, 블록 등 ==오브젝트별 재질과 반사 강도가 상이==하여 일괄적인 톤 보정이 어려움",
            },
            solution: {
              ja: "==Cryptomatteパスを別途出力==して各おもちゃごとに==マスクを分離==し、個別にGradeを調整することで素材ごとの質感を自然に整えました。",
              en: "==Extracted a Cryptomatte pass== to ==isolate individual toys== and applied per-asset Grade adjustments for accurate material response.",
              ko: "==Cryptomatte 패스를 별도로 추출==해 장난감 오브젝트별로 ==마스크를 분리==한 뒤, 각각에 맞는 재질로 변경",
            },
          },
          {
            mediaType: "image",
            src: "/images/work-01-layer-3-2-a.webp?v=2",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-01-layer-3-2-b.webp?v=2",
            compareSlider: true,
            sideBySideCompare: true,
            challenge: {
              ja: "壁際近くに配置したおもちゃについて、背景の壁面に対する==接地影が不足==しており、空間から浮いて見える箇所がありました。",
              en: "Toys positioned close to the wall ==lacked ambient contact shadows==, causing them to feel detached from the background wall.",
              ko: "벽면 가까이 배치된 장난감은 배경 벽과의 ==접촉 그림자가 부족==",
            },
            solution: {
              ja: "==Cryptomatteパスとロトスコープを用いて==壁際のおもちゃのシルエットを切り出し、Gradeノードで元プレートの子供の影に近い色味・濃度の影を追加しました。",
              en: "==Combined Cryptomatte and rotoscoping== to isolate wall-adjacent toys, adding soft shadows graded to match the child's shadow color in the original plate.",
              ko: "==벽과 가까운 장난감들의 알파==로 원본 플레이트 속 아이와 유사한 색감의 그림자를 추가",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "cg",
      },
      {
        id: "roto-grade",
        label: {
          ja: "05. ロトスコープ＆色調節",
          en: "05. Rotoscoping & Grading",
          ko: "05. 로토스코핑 및 색보정",
        },
        description: {
          ja: "子供とモップの領域をロトスコープして前後の奥行き感を合わせ、さらにガラス製おもちゃの透明感を再現しました。",
          en: "Rotoscoped the child and mop for accurate foreground depth, and restored transparency on the glass capsule toy.",
          ko: "아이와 밀대 영역을 로토스코핑해 전후 깊이감을 맞추고, 유리 장난감의 투명한 질감을 살렸습니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-01-layer-4-1-a.webp?v=3",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-01-layer-4-1-b.webp?v=3",
            compareSlider: true,
            sideBySideCompare: true,
            challenge: {
              ja: "配置した3Dモデルと子供が持つモップが重なる部分で、モデルがモップより手前に見えてしまい==前後の奥行き感が破綻==していました。",
              en: "Where 3D toys overlapped with the child's mop, the CG assets appeared in front of the mop, ==breaking depth perception==.",
              ko: "3D 모델과 아이가 들고 있는 밀대 영역이 겹치는 구간에서 ==전후 깊이감이 어색함==",
            },
            solution: {
              ja: "子供とモップの領域を丁寧に==ロトスコープ==して3Dモデルより手前に==配置==し、正確な前後関係（オクルージョン）を整えました。",
              en: "==Precision-rotoscoped== the child and mop to ==layer them cleanly== in front of the 3D assets, restoring proper depth occlusion.",
              ko: "==로토스코프(Rotoscope)==로 아이와 밀대 영역을 ==분리==해 3D 모델 앞단에 배치",
            },
          },
          {
            mediaType: "image",
            src: "/images/work-01-layer-4-2-a.webp?v=3",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-01-layer-4-2-b.webp?v=3",
            compareSlider: true,
            sideBySideCompare: true,
            challenge: {
              ja: "画面右端にあるカプセルガチャのガラス部分がレンダー時の黒背景のまま残ってしまい、透明な==ガラスの質感が失われていました==。",
              en: "The glass dome of the capsule toy on the far right retained a solid black render background ==instead of looking transparent==.",
              ko: "캡슐 가챠 머신의 유리 부분이 렌더 시 ==검은 바탕 그대로 남아== 유리처럼 보이지 않음",
            },
            solution: {
              ja: "ガラス領域を==ロトスコープで切り抜き==、元プレートの背景壁面を透過させて重ねることで、ガラス越しに後ろの壁が見える透明感と奥行きを表現しました。",
              en: "==Rotoscoped== the glass area and composited the original background wall plate through it, restoring realistic glass transparency and depth.",
              ko: "유리 영역을 ==로토스코프(Rotoscope)로 분리==하고 원본 벽면을 투과시켜 유리 투명도를 살림",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "cg",
      },
      {
        id: "final",
        label: { ja: "05. 完成版 (Final)", en: "05. Final Comp", ko: "05. 완성본 (Final)" },
        description: {
          ja: "実写の床面、子供のモップの動き、室内の光環境に合わせて統合された最終コンポジットです。",
          en: "Final composite matched to the live-action floor, mop motion speed, and indoor lighting.",
          ko: "실사 바닥과 아이의 밀대 속도, 실내 광원에 맞추어 통합 합성된 최종 결과물입니다.",
        },
        mediaType: "image",
        src: "/images/work-01-after.jpg?v=2",
      },
    ],
    challenge: {
      ja: "NUKE〜Maya間のカメラトラッキング整合、Cryptomatteを用いた素材別AOV調整、およびモップ・ガラス部分の前後奥行き表現が主な課題でした。",
      en: "Key challenges included NUKE-to-Maya camera alignment, per-material AOV shading via Cryptomatte, and depth/transparency integration for the mop and glass toy.",
      ko: "NUKE–Maya 간 카메라 트래킹 정합, Cryptomatte 기반 오브젝트별 AOV 질감 제어, 그리고 밀대 및 유리 장난감의 깊이감·투명도 구현이 핵심 과제였습니다.",
    },
    solution: {
      ja: "NUKEの3D Cardグラウンド基準での再配置、Cryptoパスによる個別Gradeと壁際シャドーの追加、さらにロトスコープによるオクルージョンとガラス透過処理で自然に統合しました。",
      en: "Resolved via a NUKE 3D Card ground workflow, Cryptomatte-isolated grading and wall shadows, plus rotoscoped occlusion and glass wall-plate pass-through.",
      ko: "NUKE 3D Card 기반 그라운드 재배치, Crypto 패스별 개별 Grade 및 벽면 그림자 추가, 정밀 로토스코핑을 통한 오클루전 및 유리 투과 처리로 자연스럽게 해결했습니다.",
    },
    nodeGraph: {
      summary: {
        ja: "3D Model Composition → Specular Pass → Grade → Rotoscoping → Final の流れで整理されたノード構成。",
        en: "Organized flow from 3D Model Composition and Specular Pass through Grading and Rotoscoping.",
        ko: "3D Model Composition → Specular Pass → Grade → Rotoscoping → Final 순서로 정리된 노드 구조입니다.",
      },
      groups: [
        {
          id: "model",
          backdropColor: "#3B82F6",
          title: "01_3D_Model_&_Specular",
          description: {
            ja: "3Dモデル素材の読み込みとSpecularパスの加算調整。",
            en: "3D asset read-in and Specular pass integration.",
            ko: "3D 모델 소스 로드 및 Specular 패스 합산 조정.",
          },
        },
        {
          id: "roto",
          backdropColor: "#10B981",
          title: "02_Foreground_Rotoscoping",
          description: {
            ja: "人物・モップ部分のロトスコープマスクによる前後合成。",
            en: "Foreground roto matte for child and mop occlusion.",
            ko: "인물 및 밀대 전경 로토스코핑 마스크 분리.",
          },
        },
        {
          id: "grade",
          backdropColor: "#F59E0B",
          title: "03_Grade_&_Final_Match",
          description: {
            ja: "全体のブラックレベル・コントラスト・色調節。",
            en: "Overall black-level, contrast, and color grading.",
            ko: "전체 블랙 레벨, 콘트라스트 및 최종 색감 매칭.",
          },
        },
      ],
    },
  },
  {
    slug: "2d-matte-painting-station",
    category: "set-extension",
    categories: ["set-extension", "keying"],
    title: {
      ja: "2Dマットペイント - 3Dプロジェクション＆ブルースクリーン・キーイング",
      en: "2D Matte Painting - 3D Projection & Blue Screen Keying",
      ko: "2D 매트 페인팅 - 3D 프로젝션 & 블루스크린 키잉",
    },
    shortSummary: {
      ja: "ノスタルジーとGolden Hourの自然光をキーワードに、Photoshopで背景を構成して3Dプロジェクションを行い、ブルースクリーン人物をキーイング・影合成で統合。",
      en: "Designed a nostalgic Golden Hour train station matte painting with Photoshop and NUKE 3D projection, integrated with a blue-screen traveler via soft-matte keying and projected shadows.",
      ko: "노스텔지어와 Golden Hour 자연광을 키워드로 Photoshop 배경 구성 및 3D 프로젝션을 진행하고, 블루스크린 인물을 키잉·그림자 합성으로 통합했습니다.",
    },
    tools: ["NUKE", "Photoshop"],
    duration: {
      ja: "3週間",
      en: "3 Weeks",
      ko: "3주",
    },
    tags: [
      "2D Matte",
      "3D Projection",
      "Keyer",
      "Rotoscope",
      "Shadow",
    ],
    spec: {
      frames: "24fps (00:13 – 00:30)",
      resolution: "1920 × 1080 (FHD)",
      colorSpace: "Linear / sRGB",
      role: {
        ja: "マット企画・3Dカード配置＆色調節・被写界深度ぼかし・人物キーイング＆影",
        en: "Matte Concept · 3D Card Placement & Grading · Depth Blur · Keying & Shadows",
        ko: "매트 기획 · 3D 카드 배치 및 색보정 · 심도 블러 · 인물 키잉 및 그림자",
      },
    },
    beforeAfter: {
      beforeLabel: "Original",
      afterLabel: "Final",
      beforeSrc: "/videos/work-02-before.mp4",
      afterSrc: "/videos/work-02-after.mp4",
      mediaType: "video",
      demoTheme: "city-extension",
    },
    layers: [
      {
        id: "concept",
        label: { ja: "01. 企画 (Concept)", en: "01. Concept & Prep", ko: "01. 기획 (Concept)" },
        description: {
          ja: "ノスタルジー、ヴィンテージ、柔らかな黄色い自然光、列車を待つ高揚感をキーワードにマットペインティングを企画しました。",
          en: "Planned the matte painting around key themes: nostalgia, vintage aesthetic, soft golden natural light, and the anticipation of waiting for a train.",
          ko: "노스텔지어, 빈티지, 노란빛의 부드러운 자연광, 기차를 기다리는 설렘을 키워드로 매트 페인팅을 기획했습니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-02-layer-1-1.webp?v=3",
            secondaryMediaType: "none",
            sideBySideCompare: true,
            challenge: {
              ja: "",
              en: "",
              ko: "",
            },
            solution: {
              ja: "静かで長閑な村の小さな駅舎の風景を表現するため、メインカラーをイエローとブルーに設定し、==「ヴィンテージ」====「ノスタルジー」====「高揚感」==を核となるキーワードに据えました。まずPhotoshopで背景イメージを配置した上で、企画イメージに合う「期待に満ちた表情」「冒険家」「黄色い自然光」「女性」をキーワードに生成AIを用いてブルースクリーンの人物素材を制作しました。人物の主色調がRed・Yellow系であったため、キーイング分離を優先してブルースクリーンを選定しています。",
              en: "To depict a quiet, peaceful rural train station, the color palette was anchored in yellow and blue around the keywords =='vintage'==, =='nostalgia'==, and =='anticipation'==. After blocking out the background layout in Photoshop, a blue-screen traveler plate was created using generative AI with prompts for 'anticipating expression', 'adventurer', 'golden natural light', and 'woman'. Because the subject's wardrobe leaned heavily toward Red and Yellow tones, a blue screen was deliberately chosen to ensure clean keying separation.",
              ko: "조용하고 한적한 마을의 작은 기차역 풍경을 표현하고자 주 색조를 노란색과 파란색으로 설정\n=='빈티지'==, =='노스텔지어'==, =='설렘'==이 핵심 키워드\n'기대하는 표정', '모험가', '노란빛 자연광' 키워드를 바탕으로 생성형 AI를 이용해 블루스크린 인물 소스 제작\n==키잉(Keying) 분리 효율==을 고려해 블루스크린을 선택",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "plate",
      },
      {
        id: "cards-placement",
        label: {
          ja: "02. 3Dカード配置",
          en: "02. 3D Card Placement",
          ko: "02. 3D 카드 배치",
        },
        description: {
          ja: "Photoshopで必要な画像素材を収集・構成した上で、NUKEにてレイヤーごとの3Dプロジェクションを実施しました。",
          en: "Prepared and layered background elements in Photoshop, then projected each layer onto 3D Cards inside NUKE.",
          ko: "Photoshop으로 필요한 이미지 소스를 구성한 뒤, NUKE에서 레이어별 3D 프로젝션을 진행했습니다.",
        },
        issues: [
          {
            mediaType: "video",
            src: "/videos/work-02-layer-2-1.mp4",
            secondaryMediaType: "none",
            challenge: {
              ja: "オーバースキャン（Overscan）および解像度不足により、最終ショットのカメラの動き（パン・チルト・ズームイン）を考慮せずフレームぴったりに作業したため、NUKEでカメラを動かした際に==画面の端が切れる現象==が発生しました。",
              en: "Insufficient overscan and resolution: because assets were authored tightly to the frame without accounting for final camera moves (pan, tilt, zoom-in), moving the camera in NUKE caused the ==screen edges to clip==.",
              ko: "==오버스캔(Overscan)과 해상도를 충분히 확보하지 않아== 화면 가장자리가 잘리는 현상",
            },
            solution: {
              ja: "最終ショットの画面フレームを少しズームインして==カードを再配置==し、Photoshopで余白（空白）が生じた部分を描き足してからカードを再配置しました。",
              en: "Zoomed the final shot framing in slightly and ==repositioned the cards==, then painted in the newly exposed empty areas in Photoshop before re-placing the cards.",
              ko: "최종 샷의 화면 프레임을 조금 더 줌인하여 여유 영역을 확보한 뒤 ==카드를 재배치==",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "key",
      },
      {
        id: "color-grading",
        label: {
          ja: "03. 色調節",
          en: "03. Color Grading",
          ko: "03. 색보정",
        },
        description: {
          ja: "時間帯を「午後遅く・Golden Hour直前」に設定し、全体の雰囲気とライティングを統一しました。",
          en: "Defined the late-afternoon Golden Hour lighting mood and unified color grading across all cards.",
          ko: "시간대를 늦은 오후로 설정해 전체 분위기와 라이팅 톤을 통일했습니다.",
        },
        issues: [
          {
            subtitle: {
              ja: "ライティング再設定",
              en: "Re-establishing Lighting",
              ko: "라이팅 재설정",
            },
            mediaType: "image",
            src: "/images/work-02-layer-2-2-a.webp?v=2",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-02-layer-2-2-b.webp?v=2",
            compareSlider: true,
            sideBySideCompare: true,
            challenge: {
              ja: "初期配置後、企画段階で狙っていた==自然光ライティングの雰囲気==が十分に感じられませんでした。",
              en: "After initial layout, the intended warm ==natural lighting atmosphere== felt too subtle.",
              ko: "배치 직후에는 기획했던 따뜻한 자연광 ==라이팅 느낌==이 화면에서 보이지 않음",
            },
            solution: {
              ja: "空を少し明るくし、時間帯を==「午後遅く・Golden Hour直前」==と明確に設定。リファレンスを集めてホームの床素材を差し替え、他のCardもGradeで統一調整しました。",
              en: "Brightened the sky and defined the time of day as ==late afternoon just before Golden Hour==. Replaced the platform floor using gathered references and graded the remaining Cards to match.",
              ko: "시간대를 =='늦은 오후, Golden Hour 직전'==으로 명확히 설정해 바닥 소스를 교체하고 ==라이팅 조절==",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "key",
      },
      {
        id: "depth-blur",
        label: {
          ja: "04. 被写界深度ぼかし",
          en: "04. Depth Blur",
          ko: "04. 심도 블러",
        },
        description: {
          ja: "遠景レイヤーに対して距離感と空間の奥行きを付与しました。",
          en: "Added spatial distance and atmospheric depth across the far background layers.",
          ko: "원경 레이어에 거리감과 공간의 깊이감을 부여했습니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-02-layer-3-1-a.webp",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-02-layer-3-1-b.webp",
            compareSlider: true,
            sideBySideCompare: true,
            challenge: {
              ja: "シーン全体のZ深度差が大きくなかったため、==Z-Defocus==ノードを適用しても意図通りのボケ感が==得られませんでした==。",
              en: "Because the scene depth range was relatively shallow, ==Z-Defocus== ==did not produce== convincing optical falloff.",
              ko: "씬의 심도 차이가 아주 깊지 않아 ==Z-Defocus== 적용 불가",
            },
            solution: {
              ja: "各3D Cardごとに==手動でBlur==ノードを配置し、==ロトスコープ==で領域を細かく制御することで自然な距離感を表現しました。",
              en: "==Manually placed Blur== nodes per Card and refined falloff regions with ==rotoscope== masks to establish clear depth.",
              ko: "카드별로 ==Blur 노드==를 배치 후 ==로토스코프(Rotoscope)==로 영역을 설정해 거리감 부여",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "cg",
      },
      {
        id: "keying-shadow",
        label: {
          ja: "05. 人物キーイング＆影",
          en: "05. Keying & Shadows",
          ko: "05. 인물 키잉과 그림자",
        },
        description: {
          ja: "ブルースクリーンの人物をキーイングして駅のプラットフォームへ合成し、床への影を統合しました。",
          en: "Keyed the blue-screen traveler onto the station platform and integrated directional and contact shadows.",
          ko: "블루스크린에 있는 인물을 키잉하여 기차역 플랫폼에 합성하고 그림자를 통합했습니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-02-layer-4-1-a.webp",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-02-layer-4-1-b.webp",
            compareSlider: true,
            sideBySideCompare: true,
            challenge: {
              ja: "風になびく人物の髪の毛のディテールが通常のキーヤだけでは==綺麗に抜けませんでした==。",
              en: "Wind-blown hair strands ==could not be cleanly extracted== using a standard keyer alone.",
              ko: "인물의 흩날리는 머리카락 디테일이 ==단일 키어(Keyer)==만으로는 빠지지 않음",
            },
            solution: {
              ja: "==ダブルマット手法==で一次的な髪の輪郭を抽出した後、==ロトスコープ==で細かい後れ毛を補完。ダブルマットを基準に大きな動きのキーフレームを先に組んだことで作業時間を効率的に短縮できました。",
              en: "Extracted primary hair volume with a ==Double Matte technique==, then refined fine strands via ==rotoscoping==. Using the double matte as a reference to block major motion keyframes kept roto time efficient.",
              ko: "==더블매트 기법==으로 1차 머리카락 형태를 추출한 뒤 ==로토스코프(Rotoscope)==로 잔머리를 보완",
            },
          },
          {
            mediaType: "image",
            src: "/images/work-02-layer-4-2-a.webp",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-02-layer-4-2-b.webp",
            compareSlider: true,
            sideBySideCompare: true,
            challenge: {
              ja: "プラットフォームへ合成した際、==接地感が弱く==人物が浮いて見える違和感がありました。",
              en: "When placed onto the platform, the subject ==lacked grounding== and felt slightly detached from the floor.",
              ko: "인물을 플랫폼에 합성했을 때 바닥과의 ==접지감이 부족==",
            },
            solution: {
              ja: "全体の影は人物キーヤのアルファを==床用Cardへ3Dプロジェクションして==床面と同じ傾きで投影し、接地面（コンタクトシャドー）はロトスコープでさらに濃い影を追加しました。",
              en: "Projected the keyed alpha onto the ==floor Card via 3D projection== to match the platform's perspective slope, and added darker rotoscoped contact shadows at the feet.",
              ko: "인물 알파를 ==바닥 Card에 3D 프로젝션==하여 바닥면과 동일한 기울기로 투영",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "cg",
      },
      {
        id: "final",
        label: { ja: "05. 完成版 (Final)", en: "05. Final Comp", ko: "05. 완성본 (Final)" },
        description: {
          ja: "Golden Hour直前の柔らかな光と3D空間の奥行き、人物キーイング・影が一体となった最終完成カットです。",
          en: "Final composite combining Golden Hour warmth, 3D card depth, blue-screen keying, and grounded shadows.",
          ko: "Golden Hour 직전의 부드러운 자연광과 3D 공간감, 인물 키잉 및 그림자가 자연스럽게 어우러진 최종 완성본입니다.",
        },
        mediaType: "image",
        src: "/images/work-02-after.jpg",
      },
    ],
    challenge: {
      ja: "企画に合う人物素材の選定とブルースクリーン変更、Z深度不足への対応、髪の毛・接地影の自然な統合が課題でした。",
      en: "Challenges included sourcing an on-theme blue-screen plate, overcoming shallow Z-depth, and integrating wind-blown hair and floor shadows.",
      ko: "컨셉에 맞는 블루스크린 인물 소스 재선정, 얕은 Z-깊이 보완, 흩날리는 머리카락 키잉 및 바닥 그림자 접지감 구현이 핵심 과제였습니다.",
    },
    solution: {
      ja: "AI生成によるブルースクリーン素材の活用、カード単位の手動Blurとロト制御、ソフトマット＋ロト、3Dプロジェクション影で解決しました。",
      en: "Solved via AI blue-screen generation, manual per-card blur with roto masks, soft-matte + roto hair refinement, and 3D-projected floor shadows.",
      ko: "AI 블루스크린 인물 생성, 카드별 수동 블러 및 로토 제어, Soft Matte 기반 로토스코핑, 3D 프로젝션 그림자로 해결했습니다.",
    },
    nodeGraph: {
      summary: {
        ja: "3D Card Placement → Blur → Keyer → Shadow → Final Grade の多層プロジェクション構成。",
        en: "Multi-plane 3D Card Placement followed by Depth Blur, Keyer, Shadow, and Final Grade.",
        ko: "3D Card Placement → Blur → Keyer → Shadow → Final Grade 흐름의 다층 프로젝션 구조입니다.",
      },
      groups: [
        {
          id: "cards",
          backdropColor: "#3B82F6",
          title: "01_3D_Card_Placement",
          description: {
            ja: "背景・駅ホーム・時計・標識の3Dカード配置とScanlineRender。",
            en: "3D Card setup for environment layers and ScanlineRender.",
            ko: "배경, 플랫폼, 시계, 표지판의 3D Card 배치 및 ScanlineRender.",
          },
        },
        {
          id: "keyer",
          backdropColor: "#10B981",
          title: "02_Blue_Screen_Keyer",
          description: {
            ja: "ブルーバック人物のキーイングとエッジ調整。",
            en: "Blue-screen extraction and edge color matching.",
            ko: "블루스크린 인물 키잉 및 외곽선 색감 매칭.",
          },
        },
        {
          id: "shadow",
          backdropColor: "#F59E0B",
          title: "03_Blur_Shadow_&_Final",
          description: {
            ja: "被写界深度ぼかし、接地影、最終カラー調整。",
            en: "Depth blur, cast shadow, and warm sunlight grade.",
            ko: "원경 블러, 바닥 그림자, 최종 햇빛 톤 그레이딩.",
          },
        },
      ],
    },
  },
  {
    slug: "keyer-tatami-room",
    category: "keying",
    title: {
      ja: "キーイング (Keyer) - 髪の毛ディテール抽出",
      en: "Keyer - Fine Hair Detail Extraction",
      ko: "키잉 (Keyer) - 머리카락 디테일 추출",
    },
    shortSummary: {
      ja: "部位別のキーイングとソフト／ハードマット合成で髪の毛のディテールを保ち、エッジグレードと3Dプロジェクションで和室背景に自然に統合。",
      en: "Preserved fine hair strands using zone-based soft/hard matte keying, corrected edge despill via rotoscoped grading, and matched camera motion with 3D projection.",
      ko: "부위별 키잉과 소프트/하드 매트 결합으로 머리카락 디테일을 살리고, 엣지 그레이드 및 3D 프로젝션 카메라 트래킹으로 다다미 방 배경에 통합했습니다.",
    },
    tools: ["NUKE"],
    duration: {
      ja: "2週間",
      en: "2 Weeks",
      ko: "2주",
    },
    tags: [
      "Keyer",
      "Camera Tracking",
      "3D Projection",
      "Rotoscope",
    ],
    spec: {
      frames: "24fps (00:31 – 00:49)",
      resolution: "1920 × 1080 (FHD)",
      colorSpace: "Linear / sRGB",
      role: {
        ja: "キーイング・エッジグレード・カメラトラッキング＆3Dプロジェクション",
        en: "Keying · Edge Grade · Camera Tracking & 3D Projection",
        ko: "키잉 · 엣지 그레이드 · 카메라 트래킹 및 3D 프로ジェクション",
      },
    },
    beforeAfter: {
      beforeLabel: "Original",
      afterLabel: "Final",
      beforeSrc: "/videos/work-03-before.mp4?v=2",
      afterSrc: "/videos/work-03-after.mp4?v=2",
      mediaType: "video",
      demoTheme: "neon-keying",
    },
    layers: [
      {
        id: "plate",
        label: { ja: "01. 元素材 (Original)", en: "01. Original Plate", ko: "01. 원본 (Original)" },
        description: {
          ja: "ベージュ系スタジオ背景で髪をかきあげる人物の実写オリジナル素材です。",
          en: "Original studio plate of a woman brushing her hair against a yellow-beige backdrop.",
          ko: "스튜디오 배경 앞에서 머리카락을 넘기는 인물의 원본 실사 플레이트입니다.",
        },
        mediaType: "image",
        src: "/images/work-03-before.jpg",
      },
      {
        id: "nuke-script-plugin",
        label: {
          ja: "02. Nuke Scriptプラグイン実装",
          en: "02. Nuke Script Plugin",
          ko: "02. Nuke Script 플러그인 구현",
        },
        description: {
          ja: "RGB・Luminanceの4チャンネルを1画面で同時比較・反転確認できるキーヤー専用ビューアスクリプトを実装しました。",
          en: "Implemented a custom Nuke Script viewer plugin that splits the viewport to compare R, G, B, and Luminance channels simultaneously with Invert support.",
          ko: "R·G·B·Luminance 4개 채널을 한 화면에서 동시에 비교하고 반전(Invert)까지 확인할 수 있는 키어 전용 Nuke Script 플러그인을 구현했습니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-03-plugin-1.webp?v=2",
            secondaryMediaType: "none",
            sideBySideCompare: true,
            challenge: {
              ja: "キーイング作業のたびに、RGBとLuminance（輝度）チャンネルのうちどのチャンネルが最も綺麗に抜けるかを確認するため、==毎回キーボードショートカット（R・G・B・Y）==を順番に押して比較する==手間==がありました。",
              en: "When keying, repeatedly toggling ==keyboard shortcuts (R, G, B, Y)== to judge which RGB or Luminance channel yields the cleanest separation was ==tedious== and relied on visual afterimages.",
              ko: "키잉 작업 전 최적의 채널을 찾기 위해 눈의 잔상에 의존해 비교해야 하는 ==번거로움과 비효율==",
            },
            solution: {
              ja: "NUKEスクリプトを用いて単一ノードで==ビューアを4分割==し、R・G・B・Luminanceチャンネルを1画面で同時比較できるキーヤー専用ビューアを構築しました。ショートカットを切り替えながら残像に頼って比較する必要がなく、==4チャンネル==の白黒明度コントラストを==即座に見比べ==られるため、背景と人物・髪のシルエットが最も鮮明に分離するチャンネルを一目で特定し、コアマット抽出に最適なチャンネルを素早く正確に見つけ出すことができます。",
              en: "Built a dedicated NUKE keyer viewer script that ==splits the viewport into four quadrants== from a single node to compare R, G, B, and Luminance channels simultaneously. Instead of cycling shortcuts and relying on memory, ==all four== monochrome contrast levels can be ==compared side by side== to spot the cleanest foreground-background separation at a glance—making it easy to identify the optimal channel for Core Matte extraction under any plate condition.",
              ko: "단일 노드로 ==뷰어를 4분할==해 R·G·B·Luminance 채널을 한 화면에서 ==동시에 비교==하는 전용 뷰어를 구현",
            },
            actionLink: {
              toolSlug: "4way-keyer-view",
              label: {
                ja: "プラグイン実装プロセスを見る",
                en: "View Plugin Development Process",
                ko: "플러그인 구현과정 보러가기",
              },
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "key",
      },
      {
        id: "key",
        label: { ja: "03. キーイング (Keyer)", en: "03. Keying (Alpha Matte)", ko: "03. 키잉 (Keyer)" },
        description: {
          ja: "細かいおくれ毛や動く毛先まで欠損なく抽出したアルファマット工程です。",
          en: "Alpha matte extraction preserving fine stray hairs and moving hair tips without detail loss.",
          ko: "잔머리와 움직이는 모발 끝까지 손실 없이 추출한 알파 매트 작업입니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-03-layer-2-1.webp",
            secondaryMediaType: "none",
            sideBySideCompare: true,
            challenge: {
              ja: "ロングヘアの人物であったため、髪の==部位ごとにアルファ==が抽出される==鮮明度が異なっていました==。",
              en: "Because the subject had long hair, ==alpha sharpness and density varied== noticeably ==across different hair regions==.",
              ko: "머리카락이 긴 여성이었기 때문에 ==부위별로 알파==가 추출되는 ==선명도가 일정하지 않음==",
            },
            solution: {
              ja: "==ロトスコープで部位ごとに領域を分割==し、各領域に適したキーイング値を個別に設定してアルファを抽出しました。",
              en: "==Divided hair zones with rotoscope masks== and applied tailored keying values per region for clean alpha extraction.",
              ko: "==로토스코프(Rotoscope)로 부위별 영역을 설정==한 뒤 각 부위에 맞는 키잉 값을 적용하여 알파를 추출",
            },
          },
          {
            mediaType: "image",
            src: "/images/work-03-layer-2-2-a.png",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-03-layer-2-2-b.png",
            tertiaryMediaType: "image",
            tertiarySrc: "/images/work-03-layer-2-2-c.png",
            challenge: {
              ja: "==細かいおくれ毛==など、繊細な毛先のディテールを==損なわずに残すこと==が重要な課題でした。",
              en: "==Preserving delicate stray hairs== and fine tips ==without eroding or clipping== the edges was critical.",
              ko: "==잔머리== 등 세세한 머리카락 끝부분을 ==손실 없이 살리는 것==이 핵심 관건",
            },
            solution: {
              ja: "キーイングのアルファマットを==ダブルマット手法（Double Matte）==でマスク合成し、ソフトマットの内側でハードマットが支えるノード構成にしました。結果として元素材の細かい毛先を損なうことなくアルファを抽出できました。",
              en: "Composited the keying alpha matte using the ==Double Matte technique== so the Hard Matte reinforces the interior of the Soft Matte—preserving fine stray hairs cleanly.",
              ko: "==더블매트 기법(Double Matte)==으로 마스크 합성하여, 소프트 매트 안에서 하드 매트가 보이도록 노드를 구성",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "key",
      },
      {
        id: "edge-grade",
        label: { ja: "04. エッジグレード (Edge Grade)", en: "04. Edge Grade", ko: "04. 엣지 그레이드 (Edge Grade)" },
        description: {
          ja: "元素材で生じたエッジ部分のDespillおよび色の境界を補正しました。",
          en: "Corrected edge despill artifacts and color fringing inherited from the original studio plate.",
          ko: "원본에서 발생한 외곽 Despill 및 경계면 색 번짐을 보정했습니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-03-layer-3-1-a.webp",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-03-layer-3-1-b.webp",
            challenge: {
              ja: "Plateのスタジオ照明と黄色い背景の影響により、合成先の和室背景に馴染まない==外側のDespill==が強く残っていました。",
              en: "Studio lighting and the yellow backdrop caused ==heavy edge despill== that clashed with the tatami room background.",
              ko: "Plate의 스튜디오 조명과 노란 배경으로 인해 ==외곽 Despill== 발생",
            },
            solution: {
              ja: "==ロトスコープ==で外側のエッジ領域を選択し、==Gradeで色味を調整==して元素材本来の髪色に近づけることでDespillの違和感を相殺しました。",
              en: "Isolated the outer hair boundary with ==rotoscoping== and ==graded the edge color== back toward the natural hair tone to neutralize despill.",
              ko: "==로토스코프(Rotoscope)==로 외곽 영역을 선택하고 ==원본의 머리카락 색으로 조절==",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "cg",
      },
      {
        id: "camera-tracking",
        label: { ja: "05. カメラトラッキング", en: "05. Camera Tracking & 3D Projection", ko: "05. 카메라 트래킹" },
        description: {
          ja: "背景と同期したカメラアニメーションおよび窓からの光表現を適用しました。",
          en: "Applied camera-tracked 3D projection to the background and added synchronized window lighting.",
          ko: "배경과 동기화된 카메라 애니메이션 및 창문 빛 효과를 적용했습니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-03-layer-4-1.webp",
            secondaryMediaType: "none",
            sideBySideCompare: true,
            challenge: {
              ja: "合成する新しい和室背景が静止画だったため、人物がカメラに近づく動きに対して==空間の奥行き感が感じられませんでした==。",
              en: "Because the new tatami room background was a still image, ==there was no spatial parallax== as the subject moved closer.",
              ko: "배경이 정지 이미지였기 때문에, 인물이 앞으로 다가올 때 공간감과 ==원근 변화가 없음==",
            },
            solution: {
              ja: "==カメラトラッキング==で背景を==3D Projection==し、元映像と同じカメラの動きを背景にも反映させた上で、Blurを加えて立体感を表現しました。",
              en: "==Tracked the plate camera== and applied ==3D Projection== to the background so it matched the original motion, adding Blur to enhance spatial depth.",
              ko: "==카메라 트래킹==으로 배경을 ==3D Projection==하여 원본과 동일한 움직임을 배경에 부여",
            },
          },
          {
            mediaType: "image",
            src: "/images/work-03-layer-4-2-a.webp",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-03-layer-4-2-b.webp",
            compareSlider: true,
            sideBySideCompare: true,
            challenge: {
              ja: "新しく合成した和室背景と人物の光の向きを合わせ、室内の==自然な光環境==を活かす必要がありました。",
              en: "It was necessary to align the lighting direction between the subject and the newly composited tatami room while preserving a ==natural indoor light atmosphere==.",
              ko: "새로 합성한 다다미 방 실내의 자연스러운 ==광원 분위기 표현==",
            },
            solution: {
              ja: "==カメラトラッキングと連動したロトスコープ==で窓領域を設定し、淡く差し込む室内の光を自然に表現しました。",
              en: "Defined the window region with ==camera-tracked rotoscoping== to create soft, natural indoor light spilling into the room.",
              ko: "==카메라 트래킹과 연동된 로토스코프(Rotoscope)==로 창문 영역을 설정하여 실내 빛을 구현",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "cg",
      },
      {
        id: "final",
        label: { ja: "06. 完成版 (Final)", en: "06. Final Comp", ko: "06. 완성본 (Final)" },
        description: {
          ja: "繊細な髪の毛の抜け感、エッジの色馴染み、和室の空間感と光が自然に統合された最終完成カットです。",
          en: "Final composite combining fine hair retention, neutralized edges, 3D-projected background motion, and window light.",
          ko: "잔머리 디테일과 엣지 색감, 3D 프로젝션 공간감 및 창가 빛이 자연스럽게 통합된 최종 완성본입니다.",
        },
        mediaType: "image",
        src: "/images/work-03-after.jpg",
      },
    ],
    challenge: {
      ja: "長い髪の部位ごとに異なるアルファ抽出精度、スタジオ背景による強い外側のDespill、および静止画背景の空間感不足が課題でした。",
      en: "Key challenges included varying alpha sharpness across long hair, heavy studio-backdrop edge despill, and matching camera motion on a still background.",
      ko: "긴 머리카락의 부위별 알파 선명도 차이, 노란 배경으로 인한 외곽 Despill, 정지 배경의 공간감 부족이 주요 과제였습니다.",
    },
    solution: {
      ja: "部位別ロト＋ソフト/ハードマット合成で細部を残し、外周Edge GradeでDespillを相殺、さらにカメラトラッキング＋3D Projectionで空間感を補完しました。",
      en: "Resolved via zone-based soft/hard matte keying, rotoscoped edge grading, and camera-tracked 3D projection with synchronized window light.",
      ko: "부위별 로토 및 소프트/하드 매트 합성, 외곽 엣지 그레이드, 카메라 트래킹 기반 3D 프로젝션과 창문 빛 연출로 해결했습니다.",
    },
    nodeGraph: {
      summary: {
        ja: "Keyer → Edge Grade → Grade → Camera Animation → Final のシンプルかつ精度重視の構成。",
        en: "Precision-focused tree: Keyer → Edge Grade → Grade → Camera Animation → Final.",
        ko: "Keyer → Edge Grade → Grade → Camera Animation → Final 순서의 정밀 키잉 중심 구조입니다.",
      },
      groups: [
        {
          id: "key",
          backdropColor: "#10B981",
          title: "01_Keyer_&_Alpha_Prep",
          description: {
            ja: "人物および髪の毛ディテールのアルファマット抽出。",
            en: "Alpha extraction preserving fine hair strands.",
            ko: "인물 및 머리카락 디테일 알파 매트 추출.",
          },
        },
        {
          id: "edge",
          backdropColor: "#F59E0B",
          title: "02_Edge_Grade_&_Color_Match",
          description: {
            ja: "エッジの色馴染ませ処理と和室背景との色調節。",
            en: "Edge color grading and interior lighting match.",
            ko: "외곽선 엣지 그레이드 및 실내 배경 색감 매칭.",
          },
        },
        {
          id: "cam",
          backdropColor: "#3B82F6",
          title: "03_Camera_Animation_&_Final",
          description: {
            ja: "カメラワーク付与および最終グレーディング。",
            en: "Subtle camera animation and final color finish.",
            ko: "카메라 애니메이션 적용 및 최종 그레이딩.",
          },
        },
      ],
    },
  },
  {
    slug: "rotoscoping-ballet-studio",
    category: "rotoscoping",
    categories: ["rotoscoping", "keying"],
    title: {
      ja: "ロトスコープ - バレリーナ精密ロト",
      en: "Rotoscope - Ballet Dancer Precision Roto",
      ko: "로토스코프 - 발레리나 정밀 로토",
    },
    shortSummary: {
      ja: "関節別の精密なスプライナーロトに加え、バーの透視整合・ModelBuilderによる3Dプロジェクション安定化、Pinpointとロトによる影合成を実施。",
      en: "Combined joint-by-joint spline rotoscoping, barre perspective matching, ModelBuilder 3D projection stabilization, and pinpoint/contact shadow integration.",
      ko: "관절별 정밀 스플라이너 로토와 함께 발레 바 원근 보정, ModelBuilder 3D 프로젝션 안정화, Pinpoint 및 접지 그림자 합성을 진행했습니다.",
    },
    tools: ["NUKE"],
    duration: {
      ja: "2週間",
      en: "2 Weeks",
      ko: "2주",
    },
    tags: [
      "Rotoscope",
      "Keyer",
      "Camera Tracking",
      "3D Projection",
      "Shadow",
    ],
    spec: {
      frames: "24fps (00:50 – 01:05)",
      resolution: "1920 × 1080 (FHD)",
      colorSpace: "Linear / sRGB",
      role: {
        ja: "スプライナーロト・バー合成・影生成＆色調節",
        en: "Spliner Roto · Barre Integration · Shadow & Color Grading",
        ko: "스플라이너 로토 · 원본 봉 합성 · 그림자 생성 및 색보정",
      },
    },
    beforeAfter: {
      beforeLabel: "Original",
      afterLabel: "Final",
      beforeSrc: "/videos/work-04-before.mp4",
      afterSrc: "/videos/work-04-after.mp4?v=3",
      mediaType: "video",
      demoTheme: "neon-keying",
    },
    layers: [
      {
        id: "plate",
        label: { ja: "01. 元素材 (Original)", en: "01. Original Plate", ko: "01. 원본 (Original)" },
        description: {
          ja: "練習室でバーレッスンを行うバレリーナの実写オリジナル素材です。",
          en: "Original live-action plate of a ballet dancer practicing at a studio barre.",
          ko: "연습실에서 바(Barre) 동작을 수행하는 발레리나의 원본 실사 플레이트입니다.",
        },
        mediaType: "image",
        src: "/images/work-04-before.jpg",
      },
      {
        id: "spliner-roto",
        label: {
          ja: "02. スプライナーロト",
          en: "02. Spliner Roto",
          ko: "02. 스플라이너 로토",
        },
        description: {
          ja: "身体の部位ごとにSplineを分割し、指先や足先まで丁寧に意識してAlphaマットを生成しました。",
          en: "Segmented spline shapes by body part to generate a clean Alpha matte with careful attention to fingertips and toes.",
          ko: "신체 부위별 Spline 분할 작업으로 손끝과 발끝 디테일에 유의하여 Alpha 매트를 생성했습니다.",
        },
        issues: [
          {
            mediaType: "video",
            src: "/videos/work-04-layer-2-1.mp4",
            secondaryMediaType: "none",
            sideBySideCompare: true,
            challenge: {
              ja: "身体の部位ごとに==動作速度が異なる==ため、全体を一度にロトスコープすることが困難でした。",
              en: "Different body parts ==moved at varying speeds==, making single-pass rotoscoping impractical.",
              ko: "동작의 ==속도가 신체 부위별로 달라== 한 번에 로토스코프(Rotoscope)하는 것이 불가능",
            },
            solution: {
              ja: "==関節ごと==にロトを==分割してキーフレーム==を設定。特に素早く動く指先や足先はフェザー（Feather）で一次的な速度感を出し、モーションブラーで二次的な速度感を表現しました。",
              en: "==Split roto shapes by joint== to ==keyframe== each motion cleanly. For fast-moving fingers and toes, applied Feather for primary motion softness and Motion Blur for secondary speed blur.",
              ko: "==관절별==로 로토스코프(Rotoscope)를 ==나누어 키프레임==을 잡고 페더와 모션블러로 속도감 부여",
            },
          },
          {
            mediaType: "image",
            src: "/images/work-04-layer-2-2-a.png",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-04-layer-2-2-b.webp",
            challenge: {
              ja: "髪の毛の輪郭については、==細かな質感==まで元素材からそのまま維持する必要がありました。",
              en: "==Fine hair boundaries== needed to be preserved directly from the original plate without losing detail.",
              ko: "머리카락의 경우 세세한 ==잔머리 부분==까지 원본에서 손실 없이 유지해야함",
            },
            solution: {
              ja: "髪の毛のエッジ部分には==Keyerを使用して別途アルファマットを生成==し、ロトマットと統合しました。",
              en: "==Used a Keyer== specifically on the hair edges to ==generate a dedicated alpha matte== and combined it with the roto.",
              ko: "==키어(Keyer)를 사용해 별도로 알파 매트를 추출==하여 로토스코프(Rotoscope) 매트와 결합.",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "key",
      },
      {
        id: "barre-comp",
        label: {
          ja: "03. 元のバー合成",
          en: "03. Barre Integration",
          ko: "03. 원본의 봉 합성",
        },
        description: {
          ja: "バレリーナが掴んでいるレッスンバーを壁・手との接地に留意しながら合成しました。",
          en: "Integrated the ballet barre held by the dancer while maintaining natural hand grip and spatial contact.",
          ko: "발레리나가 잡고 있는 봉(바)을 손과 공간의 접지에 유의하여 합성했습니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-04-layer-3-1.png",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-04-layer-3-1-b.webp",
            tertiaryMediaType: "image",
            tertiarySrc: "/images/work-04-layer-3-1-c.webp",
            challenge: {
              ja: "新しく合成するスタジオ背景と元素材とでパース（遠近感）がわずかに異なり、==バー==をそのまま合成すると==違和感が生じました==。",
              en: "Slight perspective differences between the new background and original plate caused ==the barre== to ==look unnatural== if composited as-is.",
              ko: "새로 합성할 배경과 원본의 원근이 달라 ==봉을 합성하면 이질감 발생==",
            },
            solution: {
              ja: "人物の指先とバーを別々にロトスコープして==バーを後から合成==し、新背景に合わせてTransformでスケールとSkew（傾き）を調整して==遠近感を一致==させました。",
              en: "Rotoscoped the fingers and barre separately to ==composite the barre afterward==, adjusting scale and Skew via Transform to ==match the new background's perspective==.",
              ko: "==봉을 후합성==하고, 새로운 배경에 맞추어 Skew(기울기)를 조절해 ==원근을 일치==시킴",
            },
          },
          {
            mediaType: "image",
            src: "/images/work-04-layer-3-2.webp",
            secondaryMediaType: "none",
            sideBySideCompare: true,
            challenge: {
              ja: "元素材にわずかなカメラの揺れが含まれており、静止画背景と合成すると==人物とバーが小刻みに震えて見えました==。",
              en: "Subtle camera micro-shake in the original plate caused ==the dancer and barre to jitter slightly== against the new background.",
              ko: "원본에 미세한 카메라 움직임이 있어 합성할 경우 ==인물과 바가 조금씩 떨리는 현상==",
            },
            solution: {
              ja: "カメラトラッキングで元素材の動きを抽出し、==新背景を3D ModelBuilderへプロジェクション==した上で、合成済み映像をもう一度プロジェクションすることで揺れを抑え安定させました。",
              en: "Extracted plate motion via Camera Tracking, ==projected the new background onto 3D ModelBuilder geometry==, and re-projected the composited result to minimize jitter.",
              ko: "카메라 트래킹으로 원본 움직임을 추출한 뒤 새 ==배경을 3D ModelBuilder에 프로젝팅==하여 안정화",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "cg",
      },
      {
        id: "shadow-grade",
        label: {
          ja: "04. 影生成＆色調節",
          en: "04. Shadow & Grading",
          ko: "04. 그림자 생성 및 색조절",
        },
        description: {
          ja: "窓からの光と床の向きに合わせた影の合成および全体の色調調整を行いました。",
          en: "Created directional floor shadows aligned with the window light and matched overall color grading.",
          ko: "창문 광원과 바닥 기울기에 맞춘 그림자 합성 및 색보정을 진행했습니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-04-layer-4-1-a.png",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-04-layer-4-1-b.webp",
            challenge: {
              ja: "背景の窓光が強いにもかかわらず==人物の影が薄く==、床から浮いているような違和感がありました。",
              en: "Despite strong window light in the background, ==the lack of a distinct floor shadow== made the dancer feel detached.",
              ko: "배경의 빛이 강한 것에 비해 ==그림자가 잘 보이지 않아== 공간에서 떠 보이는 이질감이 들었습니다.",
            },
            solution: {
              ja: "==Pinpoint（CornerPin）を用い==て人物のAlphaマットを床の傾斜に合わせて配置し、背景に馴染む影色へ調整。さらに足先と床の接地面にはロトスコープでより濃い==接地影（コンタクトシャドー）を追加==しました。",
              en: "Positioned the dancer's Alpha matte onto the floor slope ==using Pinpoint== and graded it to match ambient shadows. ==Added darker rotoscoped contact shadows== where the toes meet the floor.",
              ko: "==Pinpoint를 이용==해 인물의 Alpha 매트를 바닥 기울기에 맞추어 배치하고 배경과 유사한 색의 그림자로 변경했습니다. 발끝과 바닥이 닿는 접지면에는 로토스코프(Rotoscope)로 더 어두운 ==접지 그림자를 추가==했습니다.",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "cg",
      },
      {
        id: "final",
        label: { ja: "05. 完成版 (Final)", en: "05. Final Comp", ko: "05. 완성본 (Final)" },
        description: {
          ja: "滑らかなロトエッジ、遠近の合ったバー、そして窓光と連動した影が一体となった最終完成カットです。",
          en: "Final composite featuring clean articulated roto, perspective-matched barre, stabilized projection, and grounded floor shadows.",
          ko: "매끄러운 스플라인 로토와 원근이 맞춰진 봉, 창가 빛과 어우러진 그림자가 완성된 최종 결과물입니다.",
        },
        mediaType: "image",
        src: "/images/work-04-after.jpg?v=2",
      },
    ],
    challenge: {
      ja: "部位ごとに速度が異なるダンス動作のロトスコープ、バーの遠近・カメラ揺れ整合、および強い窓光に対応した接地影の表現が課題でした。",
      en: "Key challenges included varying joint speeds in rotoscoping, barre perspective and camera micro-shake alignment, and strong sunlit floor shadows.",
      ko: "부위별 속도가 다른 춤 동작 로토스코핑, 발레 바의 원근 및 미세 떨림 보정, 강한 창문 빛에 맞는 바닥 그림자 표현이 핵심 과제였습니다.",
    },
    solution: {
      ja: "関節別ロト＋毛先Keyer、Transform Skew調整とModelBuilder再プロジェクション、さらにPinpoint影と足元コンタクトシャドーで解決しました。",
      en: "Solved via joint-split roto + hair keyer, Transform Skew + ModelBuilder re-projection, and Pinpoint + rotoscoped contact shadows.",
      ko: "관절별 로토 및 머리카락 키잉, Transform Skew 조절 및 ModelBuilder 재프로젝션, Pinpoint 그림자와 접지 그림자로 해결했습니다.",
    },
    nodeGraph: {
      summary: {
        ja: "Spliner / Alpha → Transform → Shadow / Contact Shadow → Grade → Final の構成。",
        en: "Structured workflow: Spliner / Alpha → Transform → Shadow / Contact Shadow → Grade.",
        ko: "Spliner / Alpha → Transform → Shadow / Contact Shadow → Grade 순서의 로토·합성 구조입니다.",
      },
      groups: [
        {
          id: "roto",
          backdropColor: "#EF4444",
          title: "01_Spliner_&_Alpha_Matte",
          description: {
            ja: "関節・部位別ロトスコープによる高精度アルファ生成。",
            en: "Articulated spline rotoscoping for clean alpha.",
            ko: "관절/부위별 스플라인 로토스코핑을 통한 정밀 알파 생성.",
          },
        },
        {
          id: "shadow",
          backdropColor: "#F59E0B",
          title: "02_Shadow_&_Contact_Shadow",
          description: {
            ja: "窓光の方向を反映した床シャドーと足元接地影の合成。",
            en: "Directional floor shadow and foot contact shadow.",
            ko: "광원 방향에 맞춘 바닥 그림자 및 발끝 콘택트 섀도우.",
          },
        },
        {
          id: "grade",
          backdropColor: "#A855F7",
          title: "03_Background_&_Final_Grade",
          description: {
            ja: "Transform位置合わせおよび全体の色調統合。",
            en: "Transform alignment and final warm sunlight grade.",
            ko: "Transform 위치 정렬 및 전체 햇빛 색감 통합.",
          },
        },
      ],
    },
  },
  {
    slug: "removing-table-cleanup",
    category: "cleanup",
    title: {
      ja: "クリーンアップ (Removing) - テーブル上の不要物除去",
      en: "Removing - Table Prop & Crumb Cleanup",
      ko: "클린업 (Removing) - 테이블 위 불필요 소품 제거",
    },
    shortSummary: {
      ja: "カメラが移動する室内ショットにおいて、テーブル上のスナックの破片や不要物を自然な木目を保ったまま除去。",
      en: "Cleanly removed scattered snack crumbs and unwanted objects from a moving camera shot while preserving natural wood grain.",
      ko: "카메라가 이동하는 실내 샷에서 테이블 위의 과자 부스러기 등 불필요한 소품을 자연스러운 나무 결을 유지한 채 제거했습니다.",
    },
    tools: ["Premiere Pro", "NUKE", "Photoshop"],
    duration: {
      ja: "3日間",
      en: "3 Days",
      ko: "3일",
    },
    tags: ["Removing", "Camera Tracking", "Rotoscope"],
    spec: {
      frames: "24fps (01:06 – 01:13)",
      resolution: "1920 × 1080 (FHD)",
      colorSpace: "Linear / sRGB",
      role: {
        ja: "カメラトラック＆クリーンプレート・ロトスコープクリーンアップ",
        en: "Camera Track & Clean Plate · Rotoscope Cleanup",
        ko: "카메라 트랙 & 클린 플레이트 · 로토스코핑 클린업",
      },
    },
    beforeAfter: {
      beforeLabel: "Original",
      afterLabel: "Final",
      beforeSrc: "/videos/work-05-before.mp4",
      afterSrc: "/videos/work-05-after.mp4",
      mediaType: "video",
      demoTheme: "wire-cleanup",
    },
    layers: [
      {
        id: "plate",
        label: { ja: "01. 元素材 (Original)", en: "01. Original Plate", ko: "01. 원본 (Original)" },
        description: {
          ja: "手前のテーブル上にお菓子の破片が散らばっているカメラ移動ショットです。",
          en: "Original camera-moving shot with snack crumbs scattered across the foreground wooden table.",
          ko: "전경 테이블 위에 과자 부스러기들이 흩어져 있는 카메라 이동 샷입니다.",
        },
        mediaType: "image",
        src: "/images/work-05-before.jpg",
      },
      {
        id: "camera-track",
        label: {
          ja: "01. カメラトラック",
          en: "01. Camera Track",
          ko: "01. 카메라 트랙",
        },
        description: {
          ja: "テーブル表面とオブジェクトをトラッキングし、微小な破片を除去した工程です。",
          en: "Tracked the table surface and objects to clean up fine crumbs.",
          ko: "테이블 표면과 오브제들을 트래킹하여 작은 부스러기를 정리한 공정입니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-05-layer-2-1-a.webp",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-05-layer-2-1.webp",
            challenge: {
              ja: "Transform Matchmoveで==フレームがわずかにズレる現象==が起き、テーブルの木目が小刻みに震える（ジッター）動きが発生してそのまま使用できませんでした。",
              en: "==Slight frame-by-frame drift== in Transform Matchmove caused the table's wood grain to jitter, making the raw track unusable.",
              ko: "Transform Matchmove가 ==프레임마다 조금씩 밀리는 현상==",
            },
            solution: {
              ja: "==小さな破片==については、==元Plateの隣接領域からAlphaを使って==Transformで位置をずらして覆う、ビューティーリタッチと同様の手法でクリーンアップしました。",
              en: "For ==smaller crumbs==, ==sampled clean adjacent pixels using Alpha== and shifted them via Transform—similar to beauty retouching.",
              ko: "==작은 부스러기==의 경우 ==원본 Plate에서 Alpha를 가져와== 위치를 옮겨 덮는 뷰티 작업 방식으로 클린업",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "key",
      },
      {
        id: "clean-plate",
        label: {
          ja: "02. クリーンプレート",
          en: "02. Clean Plate",
          ko: "02. 클린 플레이트",
        },
        description: {
          ja: "テーブルの木目を自然に保つためにClean Plateを別途制作し統合した工程です。",
          en: "Created a dedicated Clean Plate to preserve continuous wood grain across larger removed areas.",
          ko: "테이블의 나무 결을 자연스럽게 살리기 위해 Clean Plate를 별도로 제작해 통합한 공정입니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-05-layer-2-2.webp?v=7",
            secondaryMediaType: "none",
            challenge: {
              ja: "大きめの破片については元映像の周囲をずらして補う方法では==木目が自然に繋がらず==、穴が空いたように不自然に見えてしまいました。",
              en: "For larger crumbs, shifting nearby pixels ==failed to preserve continuous wood grain==, leaving patches that looked like holes.",
              ko: "큰 부스러기들은 원본에서 주변을 옮겨오는 방법만으로는 ==나무 결을 살리기 어려움==",
            },
            solution: {
              ja: "Photoshopで破片を完全に除去した==Clean Plateを別途作成==し、NUKEでそのClean Plateをロトスコープで切り出して必要な領域へ統合しました。",
              en: "==Painted a dedicated Clean Plate== in Photoshop with the crumbs removed, then rotoscoped the clean areas in NUKE for seamless integration.",
              ko: "Photoshop으로 부스러기가 제거된 ==Clean Plate를 별도로 제작==하여 클린업",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "key",
      },
      {
        id: "final",
        label: { ja: "03. 完成版 (Final)", en: "03. Final Clean Comp", ko: "03. 완성본 (Final)" },
        description: {
          ja: "テーブル上の不要な破片やオブジェクトが跡形もなく消え、自然な木目と質感が保たれた最終出力です。",
          en: "Final clean shot with natural wood grain, consistent lighting, and zero temporal artifacts.",
          ko: "테이블 위의 과자 부스러기와 불필요 요소가 흔적 없이 사라지고 자연스러운 나무 결 질감이 유지된 최종 샷입니다.",
        },
        mediaType: "image",
        src: "/images/work-05-after.jpg",
      },
    ],
    challenge: {
      ja: "カメラが移動しながら手前の大きなラグビーボールがテーブルの木目と奥のガラスボウルの一部を隠しているため、パースの変化に追従する自然なテクスチャ復元が必要でした。",
      en: "The moving camera changed perspective across the wooden table grain and glass bowl edge behind the removed football.",
      ko: "카메라가 이동함에 따라 테이블 나무 결의 원근이 변하고, 제거할 공 뒤편의 유리 볼 경계선까지 자연스럽게 복원해야 하는 점이 까다로웠습니다.",
    },
    solution: {
      ja: "テーブル平面をトラッキングしてクリーンプレートを安定投影し、ガラスボウルやスナックの影との境界をソフトにブレンド。仕上げに元映像のグレインを合わせて違和感をなくしました。",
      en: "Tracked the table plane to project a clean patch, carefully blended the edge near the glass bowl, and matched the original plate grain.",
      ko: "테이블 평면 트래킹을 기반으로 클린 패치를 안정적으로 투영하고 유리 볼 주변 경계를 자연스럽게 블렌딩한 뒤, 원본 그레인을 매칭해 완성했습니다.",
    },
    nodeGraph: {
      summary: {
        ja: "Planar Track → Clean Plate Patch → Edge Blend → Regrain の非破壊クリーンアップ構成。",
        en: "Non-destructive Planar Track → Clean Plate Patch → Edge Blend → Regrain setup.",
        ko: "Planar Track → Clean Plate Patch → Edge Blend → Regrain 순서의 비파괴 클린업 구조입니다.",
      },
      groups: [
        {
          id: "track",
          backdropColor: "#3B82F6",
          title: "01_Planar_Track_&_Patch",
          description: {
            ja: "テーブル面の動きに追従するクリーンパッチの投影。",
            en: "Table-plane tracking and clean plate projection.",
            ko: "테이블 표면 움직임에 맞춘 클린 패치 투영.",
          },
        },
        {
          id: "blend",
          backdropColor: "#10B981",
          title: "02_Edge_Blend_&_Regrain",
          description: {
            ja: "周辺オブジェクトとの境界馴染ませとグレイン一致。",
            en: "Soft edge blending and plate grain matching.",
            ko: "주변 오브젝트 경계 블렌딩 및 원본 그레인 복원.",
          },
        },
      ],
    },
  },
  {
    slug: "satellite-compositing",
    category: "cg-integration",
    categories: ["cg-integration", "rotoscoping"],
    title: {
      ja: "ライティング - 発光する人工衛星3Dモデル合成",
      en: "Lighting - Glowing Satellite 3D Model Compositing",
      ko: "라이팅 - 빛나는 인공위성 3D 모델 합성",
    },
    shortSummary: {
      ja: "人物が持つ発光球体の動きに合わせて3D人工衛星オブジェを制作・合成し、温かみのある追加ライティングを加えました。",
      en: "Modeled and composited a 3D satellite asset aligned to a practical glowing sphere held by the subject, enhanced with warm interactive lighting.",
      ko: "인물이 들고 있는 발광 구체의 움직임에 맞추어 3D 인공위성 오브제를 제작 및 합성하고 추가적인 따뜻한 라이팅을 더하였습니다.",
    },
    tools: ["Maya", "NUKE", "Substance 3D Painter"],
    duration: {
      ja: "1ヶ月",
      en: "1 Month",
      ko: "1달",
    },
    tags: [
      "3D Modeling",
      "Texture",
      "Camera Tracking",
      "AOV Pass",
      "Lighting",
      "Rotoscope",
    ],
    spec: {
      frames: "24fps (00:29 – 00:42)",
      resolution: "1920 × 1080 (FHD)",
      colorSpace: "Linear / sRGB",
      role: {
        ja: "カメラトラッキング・3Dモデリング＆テクスチャ・AOVパス合成・ライティング＆ロト",
        en: "Camera Tracking · 3D Modeling & Texturing · AOV Pass Comp · Lighting & Rotoscope",
        ko: "카메라 트래킹 · 3D 모델링 및 텍스처링 · AOV 패스 합성 · 라이팅 및 로토스코핑",
      },
    },
    beforeAfter: {
      beforeLabel: "Original",
      afterLabel: "Final",
      beforeSrc: "/videos/work-06-before.mp4",
      afterSrc: "/videos/work-06-after.mp4?v=2",
      mediaType: "video",
      demoTheme: "mech-cg",
    },
    layers: [
      {
        id: "plate",
        label: { ja: "01. 元素材 (Original)", en: "01. Original Plate", ko: "01. 원본 (Original)" },
        description: {
          ja: "暗闇の中で発光球体を持つ人物の実写オリジナルプレートです。",
          en: "Original live-action plate of a subject holding a glowing sphere in a dark setting.",
          ko: "어두운 공간 속에서 발광 구체를 들고 있는 인물의 원본 실사 플레이트입니다.",
        },
        mediaType: "image",
        src: "/images/work-06-before.jpg?v=2",
      },
      {
        id: "camera-tracking",
        label: {
          ja: "01. カメラトラッキング",
          en: "01. Camera Tracking",
          ko: "01. 카메라 트래킹",
        },
        description: {
          ja: "カメラの動きと手元の動きを分離してトラッキングしました。",
          en: "Isolated camera and hand motion via masked tracking.",
          ko: "카메라와 손의 움직임을 분리 트래킹했습니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-06-layer-2-1-b.webp",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-06-layer-2-2-b.webp",
            challenge: {
              ja: "カメラトラッキング後、Mayaに配置したテスト用球体モデルが==人物の手の動きと大きくズレて==しまいました。",
              en: "After camera tracking, the test sphere in Maya ==drifted noticeably from the subject's hand==.",
              ko: "카메라 트래킹 후 Maya에서 테스트용 구형 모델이 ==인물의 손과 어긋남==",
            },
            solution: {
              ja: "カメラの動きと手元の独立した動きが分離しているためと判断。NUKEの==TrackerノードにMaskを掛けて==背景を隠し、球体自体の==動きを個別にSolve==した上でMayaへ移し二次調整を行いました。",
              en: "Identified that camera and hand motion were independent. ==Masked out the background in NUKE's Tracker== to ==solve the sphere's motion separately==, then refined it in Maya.",
              ko: "구체 자체의 ==움직임을 별도로 Solve==한 뒤 Maya로 옮겨 2차 조정",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "key",
      },
      {
        id: "parallax-alignment",
        label: {
          ja: "02. 視差移動合わせ",
          en: "02. Parallax Alignment",
          ko: "02. 시차 이동 맞추기",
        },
        description: {
          ja: "ポイントクラウドを基準に3D空間上のZ軸距離とスケールを合わせました。",
          en: "Aligned Z-depth and scale in 3D space using the point cloud.",
          ko: "포인트 클라우드를 기준으로 3D 공간상 Z축 거리와 스케일을 맞추었습니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-06-layer-2-2.webp",
            secondaryMediaType: "none",
            challenge: {
              ja: "カメラビュー上で見た目上のサイズだけを合わせても、3D空間上のZ軸距離が実際の位置とズレていると、==カメラ移動時の視差（パララックス）==で手から滑って見えました。",
              en: "Matching apparent size in camera view alone caused ==parallax sliding whenever the camera moved==, due to inaccurate Z-depth placement.",
              ko: "3D 공간상 구체가 실제 손보다 너무 가깝거나 멀리 배치되어 있으면 ==카메라 이동 시 시차(Parallax) 발생==",
            },
            solution: {
              ja: "NUKEから書き出した==ポイントクラウド==のうち人物や手周辺に生成された点群を基準に球体モデルの==Z軸距離を合わせ==、その後カメラビュー上で元の球体サイズと一致するよう==Scaleを再調整==しました。",
              en: "Aligned the sphere's ==Z-depth== to the NUKE ==point cloud== markers around the hand and subject, then ==re-scaled== the model to match the practical sphere in camera view.",
              ko: "==포인트 클라우드(Point Cloud)== 중 인물과 손 주변에 찍힌 점들의 위치를 기준으로 구형 모델의 ==Z축 거리 맞춤==",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "key",
      },
      {
        id: "testing-rotomation",
        label: {
          ja: "03. テスティング",
          en: "03. Testing",
          ko: "03. 테스팅",
        },
        description: {
          ja: "手作業のロトメーションで手元の微細な動きに合わせ込みました。",
          en: "Fine-tuned hand contact through manual rotomation.",
          ko: "수동 로토메이션으로 손의 미세한 움직임까지 정밀하게 맞추었습니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-06-layer-2-3-a.webp",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-06-layer-2-3.webp",
            challenge: {
              ja: "カメラトラッキングを安定させた後も、人物の微細な動きや手のひねりによって==球体が手の中でわずかに滑るように==見えました。",
              en: "Even after stabilizing the camera track, subtle subject movement and wrist rotation ==caused slight sliding==.",
              ko: "인물이 미세하게 움직여 ==구체가 손에서 미끄러짐 발생==",
            },
            solution: {
              ja: "Maya上でイメージプレーンとモデルのレンダービューを確認しながら、球体の位置・回転に直接キーフレームを打ち、==手作業のロトメーション（Rotomation）==で微細な動きを合わせ込みました。",
              en: "Performed ==manual rotomation== in Maya by keyframing position and rotation directly against the image plane in render view.",
              ko: "Maya에서 렌더링 뷰를 보며 구형 모델의 위치에 직접 키프레임을 잡아 ==수동 로토메이션 조정==",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "key",
      },
      {
        id: "model-planning",
        label: {
          ja: "04. モデル企画",
          en: "04. Model Planning",
          ko: "04. 모델 기획",
        },
        description: {
          ja: "元の手元の発光領域に合わせた全方向発光デザインを設計しました。",
          en: "Designed omnidirectional emissive wiring to match hand bounce light.",
          ko: "원본 손가락 발광 영역에 맞춘 전방향 발광 디자인을 기획했습니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-06-layer-3-1-a.webp",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-06-layer-3-1.webp?v=2",
            challenge: {
              ja: "人物がすでに淡く光る球体を握っていたため、==指先の接地部分==の==境界で彩度が高く出ていました==。",
              en: "Because the subject was already gripping a glowing orb, ==finger contact edges== carried ==high saturation==.",
              ko: "==손의 접지 부분==이 원본 구체의 빛 영향을 받아 ==경계의 채도가 높은 상태==",
            },
            solution: {
              ja: "この元の指先の光を生かすため、モデリング企画段階から==全方向に光る構造==を考案。発光する配線が人物の指先の明るい領域と一致するよう、本数やカバー範囲をレンダービューで確認しながら調整してモデリングしました。",
              en: "Designed an ==omnidirectional glowing core== so the practical finger spill felt motivated, adjusting emissive wire count and coverage against render view to align with the lit hand areas.",
              ko: "원본의 미세한 빛을 살리기 위해 모델링 기획 단계에서 ==발광하는 전선 개수와 인물 손 영역 계산==하여 모델링",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "key",
      },
      {
        id: "modeling",
        label: {
          ja: "05. モデリング",
          en: "05. Modeling",
          ko: "05. 모델링",
        },
        description: {
          ja: "制作した人工衛星3Dモデル（GLB）をインタラクティブに確認できます。",
          en: "Inspect the final satellite 3D model (GLB) in the interactive viewer.",
          ko: "제작한 인공위성 3D 모델(GLB)을 인터랙티브 뷰어로 확인할 수 있습니다.",
        },
        issues: [],
        mediaType: "demo",
        demoVariant: "cg",
        modelSrc: "/models/satelite_v02_opt.glb",
      },
      {
        id: "texturing",
        label: {
          ja: "06. テクスチャ",
          en: "06. Texturing",
          ko: "06. 텍스쳐",
        },
        description: {
          ja: "Substance 3D Painterによるリアルな金属エイジング表現を行いました。",
          en: "Layered weathered metal roughness and edge wear in Substance 3D Painter.",
          ko: "Substance 3D Painter 기반의 노후화된 금속 텍스처링을 진행했습니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-06-layer-3-2.webp",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-06-layer-3-2-a.webp",
            challenge: {
              ja: "Substance 3D Painterでの初期テクスチャリング後、実写と合成すると==ゲームアセットやおもちゃのような違和感==がありました。",
              en: "Early Substance 3D Painter texturing looked like a ==clean game asset or toy== when composited into the live-action plate.",
              ko: "초반 Adobe Substance 3D Painter로 텍스처링 후 실사 영상과 합성하니 ==장난감 같은 이질감==",
            },
            solution: {
              ja: "金属マテリアルのRoughnessのばらつき不足が原因と判断し、Roughnessを上げて表面に==Grungeを何層も重ね==、さらにEdge Wearもジェネレーターの初期値に頼らず複数の==値を重ねて==年季の入った質感を追求しました。",
              en: "Identified insufficient roughness variation on metal surfaces; raised base roughness, ==layered multiple grunge maps==, and ==stacked varied edge-wear values== beyond generator defaults for a weathered, photoreal look.",
              ko: "==Grunge, Edge Wear 레이어에 다양한 값을 중첩==해 노후화된 텍스처링 구현에 집중",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "key",
      },
      {
        id: "aov-passes",
        label: {
          ja: "07. AOV",
          en: "07. AOV",
          ko: "07. AOV",
        },
        description: {
          ja: "Mayaから出力した各種AOVパス構成です。",
          en: "Individual AOV passes rendered from Maya.",
          ko: "Maya에서 추출한 각 AOV 패스 구성입니다.",
        },
        issues: [],
        mediaType: "demo",
        demoVariant: "cg",
        aovPasses: [
          { id: "beauty", label: "Beauty", src: "/images/aov/work-06/beauty.jpg" },
          { id: "diffuse", label: "Diffuse", src: "/images/aov/work-06/diffuse.jpg" },
          { id: "specular", label: "Specular", src: "/images/aov/work-06/specular.jpg" },
          { id: "transmission", label: "Transmission", src: "/images/aov/work-06/transmission.jpg" },
          { id: "ambient", label: "Ambient", src: "/images/aov/work-06/ambient.jpg" },
          { id: "normal", label: "Normal", src: "/images/aov/work-06/normal.jpg" },
          { id: "position", label: "Position", src: "/images/aov/work-06/position.jpg" },
          { id: "crypto_object", label: "Crypto Object", src: "/images/aov/work-06/crypto_object.jpg" },
          { id: "crypto_material", label: "Crypto Material", src: "/images/aov/work-06/crypto_material.jpg" },
          { id: "crypto_asset", label: "Crypto Asset", src: "/images/aov/work-06/crypto_asset.jpg" },
        ],
      },
      {
        id: "aov-comp",
        label: {
          ja: "08. パス合成",
          en: "08. Pass Compositing",
          ko: "08. 패스합성",
        },
        description: {
          ja: "CryptomatteとAOVパスを用いて素材別の輝度を制御し、マージ間のTransformで微細な揺れを完全に抑えました。",
          en: "Controlled glass brightness via Specular & Cryptomatte passes and stabilized micro-jitter between Merge nodes.",
          ko: "Specular·Cryptomatte 패스로 유리 재질 명도를 제어하고 Merge 사이 Transform으로 미세 흔들림을 안정화했습니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-06-layer-4-1-a.webp?v=2",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-06-layer-4-1-b.webp?v=2",
            compareSlider: true,
            sideBySideCompare: true,
            challenge: {
              ja: "人工衛星のガラス質感部分が、ライティングを加えた際に想定以上に==白飛びして明るくなりすぎてしまいました==。",
              en: "Glass-textured areas on the satellite ==blew out far brighter than intended== once interactive lighting was added.",
              ko: "인공위성의 유리가 라이팅을 추가할 시 ==과도하게 밝아지는 현상==",
            },
            solution: {
              ja: "==SpecularパスとCryptomatteを用い==てガラスマテリアル部分のみを抽出し、明度をしっかり抑えた上でライティング工程へ進みました。",
              en: "Isolated the glass material ==using Specular and Cryptomatte passes== to lower its luminance before moving into the lighting pass.",
              ko: "==Specular 패스의 값과 Cryptomatte를 이용==해 유리 Material이 들어간 부분만 명도를 낮춤",
            },
          },
          {
            mediaType: "image",
            src: "/images/work-06-layer-4-2-a.webp?v=2",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-06-layer-4-2-b.webp?v=2",
            compareSlider: true,
            sideBySideCompare: true,
            challenge: {
              ja: "AOVパス合成を行った後もわずかな揺れが残り、==手にぴったり吸い付かない箇所==がありました。",
              en: "Minor micro-jitter persisted after AOV pass assembly, ==preventing the asset from locking tightly to the hand==.",
              ko: "패스 합성 뒤에도 여전히 미세하게 ==인공위성이 흔들림==",
            },
            solution: {
              ja: "パス合成のMerge間に==Transformノードを挟み==、最も動きの大きいフレームを中心にX・Y座標を==手動キーフレーム==で微調整して安定化しました。",
              en: "==Inserted Transform nodes== between AOV Merge stages and ==manually keyframed== X/Y offsets at peak motion frames to lock the satellite cleanly.",
              ko: "가장 크게 움직이는 부분에서 X, Y 위치값을 ==수동 애니메이션 키==로 한 번 더 잡아 안정화",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "cg",
      },
      {
        id: "body-lighting",
        label: {
          ja: "09. 本体ライティング",
          en: "09. Body Lighting",
          ko: "09. 본체 라이팅",
        },
        description: {
          ja: "本体表面ライティングで発生したShimmeringノイズを除去しました。",
          en: "Eliminated Divide-mode shimmering noise on the satellite body lighting.",
          ko: "인공위성 본체 표면 라이팅에서 발생한 Shimmering 노이즈를 제거했습니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-06-layer-5-1-a.webp?v=2",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-06-layer-5-1-b.webp?v=2",
            compareSlider: true,
            sideBySideCompare: true,
            challenge: {
              ja: "最初の表面ライティング結果で、人工衛星中央部の境界線にジリジリとした==Shimmeringノイズ==が発生しました。",
              en: "The first surface lighting pass produced ==shimmering noise== along the central boundary of the satellite.",
              ko: "인공위성 중앙부 경계선이 지지직거리는 ==Shimmering 노이즈 발생==",
            },
            solution: {
              ja: "暗い元プレートに合わせた低輝度レンダリングに対しDivideモードでライティングを重ねた強いコントラストが原因でした。Diffuseパスで==Gainを上げてContrastを下げてノイズを抑え==、さらに後半に==Denoiseノードを入れて==緩和しました。",
              en: "Caused by high contrast from merging Divide-mode lighting over a dark render. ==Raised Gain and lowered Contrast== in the Diffuse pass, then ==added a downstream Denoise node==.",
              ko: "Diffuse 패스에서 ==Gain 밝기를 높이고 Contrast 값을 낮춰 노이즈를 제거==",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "cg",
      },
      {
        id: "additional-lighting",
        label: {
          ja: "10. 追加ライティング",
          en: "10. Additional Lighting",
          ko: "10. 추가 라이팅",
        },
        description: {
          ja: "オレンジ光の環境照り返しと指先エッジの接地ライトを段階的に構築しました。",
          en: "Added warm orange facial bounce and crafted eroded finger contact glow.",
          ko: "인물 얼굴·목의 주황빛 반사광과 손가락 접지 라이트를 구축했습니다.",
        },
        issues: [
          {
            mediaType: "image",
            src: "/images/work-06-layer-5-2-a.webp?v=2",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-06-layer-5-2-b.webp?v=2",
            compareSlider: true,
            sideBySideCompare: true,
            challenge: {
              ja: "人工衛星の発光によって生じる==周囲への照り返し（追加ライティング）が必要==でした。",
              en: "The satellite's strong orange emission ==required additional bounce lighting== on the subject.",
              ko: "인공위성에서 뿜어져 나오는 빛에 맞춰 ==주변부 추가 라이팅이 필요==",
            },
            solution: {
              ja: "==Glowノードとロト==を使って衛星全体の光を強化。特に元の球体は白光だったのに対し合成衛星はオレンジ光であるため、人物の==顎や首にもオレンジの照り返しを加えて==Grade調整しました。",
              en: "Enhanced overall glow via ==Glow and roto==. Because the practical orb was cool white while the satellite emitted warm amber, ==added orange bounce onto the chin and neck== via Grade.",
              ko: "인공위성 자체에서 나오는 빛과 인물의 ==턱과 목에도 주황빛을 추가==",
            },
          },
          {
            mediaType: "image",
            src: "/images/work-06-layer-5-3-a.webp?v=2",
            secondaryMediaType: "image",
            secondarySrc: "/images/work-06-layer-5-3-b.webp?v=2",
            compareSlider: true,
            sideBySideCompare: true,
            challenge: {
              ja: "==指先==が人工衛星に触れる瞬間の==接地感が弱く==、切り貼りしたような不自然さが残っていました。",
              en: "==Finger-to-satellite contact lacked wrap light==, leaving a slightly cut-out look.",
              ko: "==손가락==이 인공위성에 닿는 순간 ==접지감 부족==",
            },
            solution: {
              ja: "元の球体より光量が強いため接地部の光の面積がより広い方が自然であるとリファレンスから判断。指先==ロトとErode・Glowで接地光を追加==し、丸みのある指が光を受けて明から暗へ落ちる元の陰影階調を壊さないよう慎重に数値を調整しました。",
              en: "Referenced stronger light wrap for bright cores, using finger ==roto, Erode, and Glow to widen contact spill== while carefully preserving the original cylindrical falloff across curved fingers.",
              ko: "==손가락 접지부의 라이트 면적을 확대==",
            },
          },
        ],
        mediaType: "demo",
        demoVariant: "cg",
      },
      {
        id: "final",
        label: { ja: "06. 完成版 (Final)", en: "06. Final Comp", ko: "06. 완성본 (Final)" },
        description: {
          ja: "精密な3Dトラッキング、エイジング質感、そして人物と自然に溶け合うライティングが統合された最終完成カットです。",
          en: "Final composite uniting precision rotomation, weathered metal shading, and seamless interactive lighting.",
          ko: "정밀한 트래킹·로토메이션, 노후화된 금속 질감, 인물과 자연스럽게 어우러진 라이팅이 완성된 최종 결과물입니다.",
        },
        mediaType: "image",
        src: "/images/work-06-after.jpg?v=3",
      },
    ],
    challenge: {
      ja: "手とカメラの独立した動きへの3D追従、実写に馴染む金属質感の構築、そして強力な発光に伴うノイズ除去と指先の接地ライティング表現が課題でした。",
      en: "Key challenges included tracking independent hand/camera motion, realistic metal weathering, removing Divide-mode shimmering, and natural finger contact light.",
      ko: "카메라와 손의 독립적 움직임 정합, 실사에 어우러지는 금속 텍스처링, Divide 라이팅 노이즈 제거 및 손가락 접지 라이팅 구현이 핵심 과제였습니다.",
    },
    solution: {
      ja: "Mask分離トラッキング＋Point Cloud基準調整＋手作業ロト메이션、多重Roughness・Grunge、Cryptomatte制御、さらにErode・Glowを用いた階調維持の接地光で解決しました。",
      en: "Solved via masked tracking, point-cloud Z alignment, manual rotomation, layered roughness/grunge, Cryptomatte grading, and eroded contact glow.",
      ko: "마스크 분리 트래킹·포인트 클라우드 Z축 정렬·수동 로토메이션, 다층 Roughness/Grunge, Cryptomatte 제어, 명암 계조를 유지한 Erode+Glow 접지 라이팅으로 해결했습니다.",
    },
    nodeGraph: {
      summary: {
        ja: "Tracking/Rotomation → AOV & Cryptomatte Grade → Diffuse Denoise & Glow Lighting → Final Comp の流れで構成しています。",
        en: "Structured from Tracking/Rotomation through AOV & Cryptomatte Grade and Diffuse Denoise/Glow Lighting to Final Comp.",
        ko: "트래킹/로토메이션 → AOV & Cryptomatte 제어 → Diffuse 디노이즈 & Glow 라이팅 → 최종 합성 순서로 구성된 노드 트리입니다.",
      },
      groups: [
        {
          id: "track",
          backdropColor: "#3B82F6",
          title: "01_Mask_Track_&_PointCloud",
          description: {
            ja: "背景Maskによる球体単独トラッキングとPoint Cloud基準のZ距離整合。",
            en: "Background-masked sphere tracking and Point Cloud Z-depth alignment.",
            ko: "배경 마스크 분리 트래킹 및 포인트 클라우드 기준 Z축 거리 정렬.",
          },
        },
        {
          id: "aov",
          backdropColor: "#10B981",
          title: "02_AOV_Cryptomatte_&_Transform",
          description: {
            ja: "Cryptomatteによるガラス明度制御およびMerge間Transform微調整。",
            en: "Cryptomatte glass luminance control and Transform micro-stabilization.",
            ko: "Cryptomatte 유리 재질 명도 제어 및 Merge 사이 Transform 미세 보정.",
          },
        },
        {
          id: "light",
          backdropColor: "#F59E0B",
          title: "03_Diffuse_Denoise_&_Contact_Glow",
          description: {
            ja: "Shimmeringノイズ除去、顎・首の照り返し、Erode+Glow指先接地ライト。",
            en: "Shimmering denoise, warm jaw/neck bounce, and eroded finger contact glow.",
            ko: "Shimmering 노이즈 제거, 턱·목 주황빛 반사광, Erode+Glow 손가락 접지 라이팅.",
          },
        },
      ],
    },
  },
];
