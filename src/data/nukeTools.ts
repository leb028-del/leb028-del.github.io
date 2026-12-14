import { LocalizedText } from "@/types/portfolio";

export interface NukeToolIssue {
  subtitle?: LocalizedText;
  fullWidth?: boolean;
  stacked?: boolean;
  mediaType?: "image" | "video";
  imageSrc?: string;
  videoSrc?: string;
  challenge: LocalizedText;
  solution: LocalizedText;
  solutionTitleOverride?: LocalizedText;
  solutionBullets?: LocalizedText[];
}

export interface NukeToolStep {
  id: string;
  label: LocalizedText;
  items: NukeToolIssue[];
}

export interface NukeToolItem {
  slug: string;
  badge: LocalizedText;
  cardTitle: string;
  thumbImages?: string[];
  title: LocalizedText;
  summary: LocalizedText;
  hideSpecBoxes?: boolean;
  hostApp: string;
  techStack: string;
  featureSummary: LocalizedText;
  shortcut?: string;
  envTags?: string[];
  efficiency?: LocalizedText;
  efficiencyBullets?: LocalizedText[];
  relatedWorkSlug?: string;
  relatedWorkLabel?: LocalizedText;
  steps: NukeToolStep[];
}

export const nukeToolsData: NukeToolItem[] = [
  {
    slug: "4way-keyer-view",
    badge: {
      ja: "NUKE PYTHON / GIZMO",
      en: "NUKE PYTHON / GIZMO",
      ko: "NUKE PYTHON / GIZMO",
    },
    cardTitle: "Keyer 4-Way Contrast Viewer",
    thumbImages: [
      "/images/plugins/thumbs/4way-1.webp",
      "/images/plugins/thumbs/4way-2.webp",
      "/images/plugins/thumbs/4way-3.webp",
    ],
    title: {
      ja: "Keyer 4-Way Contrast Viewer",
      en: "Keyer 4-Way Contrast Viewer",
      ko: "Keyer 4-Way Contrast Viewer",
    },
    summary: {
      ja: "R・G・B・Luminanceチャンネルを1画面で同時比較し、Invert・LUT制御・単一チャンネル最大化まで即時切り替えられるNUKEキーイング専用ツールです。",
      en: "A custom NUKE keying viewer that splits R, G, B, and Luminance into four quadrants with isolated Invert, LUT-calibrated labels, and one-click fullscreen switching.",
      ko: "R·G·B·Luminance 4개 채널의 명도 대비와 Invert를 한 화면에서 비교하고, 각 채널 풀스크린 전환까지 단축키(Alt+1)로 실행하는 NUKE 키잉 전용 플러그인입니다.",
    },
    hostApp: "Foundry NUKE",
    techStack: "NUKE Gizmo · Python (menu.py) · Switch / ContactSheet",
    shortcut: "Alt + 1",
    envTags: ["Foundry NUKE", "NUKE Gizmo", "Python (menu.py)", "Keying"],
    efficiency: {
      ja: "==ショートカット（Alt+1）1回==で4チャンネルのコントラストとInvert状態を同時に比較し即座にフルスクリーン検証できるため、==キーイング初期のチャンネル探索時間と誤選択による手戻りを大幅に削減==しました。",
      en: "Comparing all four channels and Invert states in one view with ==Alt+1== and switching straight to fullscreen ==drastically cut initial channel hunting and rework from mispicked channels==.",
      ko: "==단축키(Alt+1) 한 번==으로 4개 채널의 대비와 Invert 상태를 동시에 비교하고 즉시 풀스크린으로 검증할 수 있어, ==키잉 초기 채널 탐색 시간과 잘못된 채널 선택으로 인한 재작업을 크게 줄였습니다==.",
    },
    efficiencyBullets: [
      {
        ja: "1回で4チャンネル（R・G・B・Lum）の対比とInvert同時比較",
        en: "Compare 4 channels (R·G·B·Lum) & Invert simultaneously",
        ko: "한 번에 4개 채널(R·G·B·Lum) 대비와 Invert 동시 비교",
      },
      {
        ja: "ワンクリックで単一チャンネルをフルスクリーン検証",
        en: "Instant fullscreen verification per channel",
        ko: "원클릭으로 단일 채널 즉시 풀스크린 검증",
      },
      {
        ja: "キーイング初期探索時間・誤選択による手戻りを大幅削減",
        en: "Drastically cut channel hunting time & rework",
        ko: "키잉 초기 채널 탐색 시간 및 오선택 재작업 대폭 단축",
      },
    ],
    featureSummary: {
      ja: "Alt+1 4分割チャンネル比較 · 反転保護ラベル · ワンクリック単一チャンネル拡大",
      en: "Alt+1 4-way split viewer · invert-safe labels · 5-button fullscreen switch",
      ko: "Alt+1 4분할 채널 비교 · 라벨 색반전 방지 · 5버튼 단일 채널 풀스크린 전환",
    },
    relatedWorkSlug: "keyer-tatami-room",
    relatedWorkLabel: {
      ja: "このツールを使用したキーイング作品を見る",
      en: "View Keying Breakdown Using This Tool",
      ko: "이 플러그인이 적용된 키잉 작업물 보기",
    },
    steps: [
      {
        id: "problem-discovery",
        label: {
          ja: "01. 問題発見",
          en: "01. Problem Discovery",
          ko: "01. 문제 발견",
        },
        items: [
          {
            mediaType: "video",
            videoSrc: "/videos/plugins/4way-step1.mp4",
            challenge: {
              ja: "クロマキー/キーイング作業前、R・G・B・Luminanceのうちどのチャンネルで被写体と背景の明度対比が最も綺麗に分離するかを把握する際、ビューアで==チャンネルショートカット（R・G・B・Y）==を毎回交互に押しながら==目の残像に頼って比較==しなければならない非効率がありました。",
              en: "Before keying, judging which of R, G, B, or Luminance yielded the cleanest foreground-background contrast required ==toggling shortcuts (R, G, B, Y)== repeatedly and ==relying on visual afterimages==.",
              ko: "R·G·B·Luminance 비교 시 ==채널 단축키(R, G, B, Y)==를 일일이 번갈아 누르며 ==눈의 잔상에 의존해 비교==해야 했습니다.",
            },
            solution: { ja: "", en: "", ko: "" },
          },
        ],
      },
      {
        id: "error-resolution",
        label: {
          ja: "02. エラー解決",
          en: "02. Error Resolution",
          ko: "02. 에러 해결",
        },
        items: [
          {
            imageSrc: "/images/plugins/4way-step2-1.webp",
            challenge: {
              ja: "ContactSheetの後ろにInvertノードを配置したため、映像だけでなく==チャンネルラベルの色まで一緒に反転==して視認性が損なわれていました。",
              en: "Placing the Invert node after ContactSheet caused ==channel label colors to invert== along with the plate.",
              ko: "ContactSheet 뒤단에 Invert를 배치해 영상과 ==라벨 색상까지 함께 반전==되는 문제가 발생했습니다.",
            },
            solution: {
              ja: "==InvertノードをContactSheetの後ろではなく各チャンネルのGradeとText2（ラベル）の間に配置==し、映像の明度対比のみが反転してラベルは維持されるよう修正しました。",
              en: "Moved the ==Invert node between each channel's Grade and Text2 (label)== before ContactSheet so only the plate contrast inverts while labels stay intact.",
              ko: "==Invert 노드를 각 채널의 Grade와 Text2(라벨) 사이로 이동==해 영상 대비만 반전되도록 수정했습니다.",
            },
          },
          {
            imageSrc: "/images/plugins/4way-step2-2.webp?v=2",
            challenge: {
              ja: "4分割時の縮小とNukeビューアのsRGBガンマLUTにより、==ラベルが小さく読みづらく背景ボックスが白飛び==して目立ちすぎる問題がありました。",
              en: "Inside the 4-way split under Nuke's sRGB viewer LUT, ==labels appeared too small while background boxes looked overly bright==.",
              ko: "4분할 및 sRGB 감마 LUT 환경에서 ==라벨 글씨가 작고 배경 박스가 과도하게 밝아 보이는== 문제가 있었습니다.",
            },
            solution: {
              ja: "==Textのglobal_font_scaleを3倍（2.55）==に拡大し、NukeビューアLUT（sRGBガンマ）適用後も落ち着いたダークトーンに見えるよう==Linear RGB値を0.01〜0.15台に下げて==調整しました。",
              en: "Scaled ==Text global_font_scale by 3x (2.55)== and lowered ==Linear RGB values to 0.01–0.15== so labels render in a calm dark tone under the sRGB viewer LUT.",
              ko: "==Text 스케일을 3배(2.55)==로 키우고 ==Linear RGB 값을 0.01~0.15==로 낮춰 차분한 다크 톤을 구현했습니다.",
            },
          },
        ],
      },
      {
        id: "convenience-features",
        label: {
          ja: "03. ビューア切り替えボタン追加",
          en: "03. Viewer Switch Buttons",
          ko: "03. 뷰어 전환 버튼 추가",
        },
        items: [
          {
            imageSrc: "/images/plugins/4way-step2-3.png",
            challenge: {
              ja: "ビューア画面上の直接クリック判定は、==ズームやパン操作時に座標誤作動==を起こすリスクがありました。",
              en: "Direct viewport click detection carried ==coordinate mismatch risks when zooming or panning==.",
              ko: "뷰어 화면을 직접 클릭해 전환하는 방식은 ==줌·패닝 시 좌표 오작동 위험==이 있었습니다.",
            },
            solution: {
              ja: "Output1直前に==Switchノードとパネル上部の横並びボタン5つ（[4-Way Split] [RED] [GREEN] [BLUE] [LUM]）を配置==し、安定した拡大・復帰を実現しました。",
              en: "Placed a ==Switch node right before Output1 paired with 5 panel buttons ([4-Way Split] [RED] [GREEN] [BLUE] [LUM])== for reliable fullscreen switching.",
              ko: "Output1 직전에 ==Switch 노드와 가로 버튼 5개([4-Way Split] [RED] [GREEN] [BLUE] [LUM])를 배치==해 안정적으로 전환합니다.",
            },
          },
        ],
      },
      {
        id: "demo",
        label: {
          ja: "04. デモ",
          en: "04. Demo",
          ko: "04. 시연",
        },
        items: [
          {
            stacked: true,
            mediaType: "video",
            videoSrc: "/videos/plugins/4way-demo-1.mp4",
            challenge: { ja: "", en: "", ko: "" },
            solutionTitleOverride: {
              ja: "Step 1 - プレート準備と従来のR・G・B・Y比較",
              en: "Step 1 - Plate Setup & Legacy R·G·B·Y Comparison",
              ko: "Step 1 - 플레이트 준비 및 기존 R·G·B·Y 비교",
            },
            solution: {
              ja: "キーイングを行う実写プレートを準備します。従来の方法ではキーボードのR・G・B・Yを個別に切り替えながら各チャンネルの抜け具合を比較していました。",
              en: "Prepare the live-action plate for keying. Previously, artists had to press R, G, B, and Y individually to compare separation across channels.",
              ko: "키어 작업을 진행할 실사 플레이트를 준비합니다. 기존 방식에서는 키보드의 R·G·B·Y 단축키를 일일이 번갈아 누르며 채널별 분리 상태를 비교했습니다.",
            },
          },
          {
            stacked: true,
            mediaType: "video",
            videoSrc: "/videos/plugins/4way-demo-2.mp4",
            challenge: { ja: "", en: "", ko: "" },
            solutionTitleOverride: {
              ja: "Step 2 - Alt+1及びKeyer_4way_Contrast起動",
              en: "Step 2 - Launch via Alt+1 or Keyer_4way_Contrast",
              ko: "Step 2 - 단축키(Alt+1) 및 Keyer_4way_Contrast 실행",
            },
            solution: {
              ja: "ショートカットAlt+1を押すか、メニューに登録されたKeyer_4way_Contrastをクリックすると専用ビューアノードが即座に生成されます。Dキーでノードを無効化すれば元のビューへ簡単に戻れます。",
              en: "Pressing Alt+1 or clicking Keyer_4way_Contrast in the menu spawns the viewer node immediately. Pressing D disables the node to return to the original view.",
              ko: "단축키 Alt+1을 누르거나 메뉴에 등록된 Keyer_4way_Contrast를 클릭하면 뷰어 전용 노드가 즉시 생성됩니다. D 키로 노드를 비활성화하면 언제든 원본 화면으로 돌아갑니다.",
            },
          },
          {
            stacked: true,
            mediaType: "video",
            videoSrc: "/videos/plugins/4way-demo-3.mp4",
            challenge: { ja: "", en: "", ko: "" },
            solutionTitleOverride: {
              ja: "Step 3 - Invert・スライダーによるコントラスト確認",
              en: "Step 3 - Inspect Contrast via Invert & Tone Sliders",
              ko: "Step 3 - Invert 및 톤 슬라이더로 대비 확인",
            },
            solution: {
              ja: "Invertチェックボックスで反転状態を確認しながら、下部のWhitepoint・Blackpoint・Gammaスライダーを調整して最もコントラストの強いチャンネルを素早く見極められます。",
              en: "Toggle the Invert checkbox and fine-tune Whitepoint, Blackpoint, and Gamma sliders below to pinpoint the channel with the strongest contrast.",
              ko: "속성창의 Invert 체크박스를 켜면 반전된 화면을 즉시 확인할 수 있으며, 하단 명부(Whitepoint)·암부(Blackpoint)·중간톤(Gamma) 슬라이더를 조절해 가장 대비가 선명한 키를 찾아낼 수 있습니다.",
            },
          },
          {
            stacked: true,
            mediaType: "video",
            videoSrc: "/videos/plugins/4way-demo-4.mp4",
            challenge: { ja: "", en: "", ko: "" },
            solutionTitleOverride: {
              ja: "Step 4 - 単一チャンネル拡大と4分割復帰",
              en: "Step 4 - Fullscreen Channel Switch & 4-Way Return",
              ko: "Step 4 - 단일 채널 풀스크린 전환 및 4분할 복귀",
            },
            solution: {
              ja: "上部の各チャンネルボタンを押すと該当キーをメインビューアで拡大確認でき、4-Way Splitボタンを押せばいつでも4分割比較画面へ戻れます。",
              en: "Click any channel button at the top to inspect that key fullscreen in the main viewer, and press 4-Way Split to return to the quadrant view.",
              ko: "상단 채널 버튼을 클릭하면 각 키를 메인 뷰어 풀스크린으로 확대해 확인할 수 있으며, 4-Way Split 버튼을 누르면 다시 4분할 화면으로 돌아옵니다.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "auto-reference-view",
    thumbImages: [
      "/images/plugins/thumbs/ref-1.webp",
      "/images/plugins/thumbs/ref-2.webp",
      "/images/plugins/thumbs/ref-3.webp",
    ],
    badge: {
      ja: "NUKE PYTHON / GIZMO",
      en: "NUKE PYTHON / GIZMO",
      ko: "NUKE PYTHON / GIZMO",
    },
    cardTitle: "Auto Reference Setup",
    title: {
      ja: "Auto Reference Setup",
      en: "Auto Reference Setup",
      ko: "Auto Reference Setup",
    },
    summary: {
      ja: "外部リファレンスと作業ショットの解像度を強制同期し、Wipe・並列比較およびColor Scopes（Waveform/Histogram/Vector）をワンクリックでセッティングするNUKEプラグインです。",
      en: "A NUKE plugin that force-syncs external reference resolution with the working shot and sets up Wipe, Side-by-Side, and Color Scopes (Waveform/Histogram/Vector) in one click.",
      ko: "외부 레퍼런스와 작업 샷의 해상도를 강제 동기화하고, Wipe·병렬 비교와 Color Scopes(Waveform/Histogram/Vector)를 한 번에 세팅해 주는 NUKE 플러그인입니다.",
    },
    hideSpecBoxes: true,
    hostApp: "Foundry NUKE",
    techStack: "NUKE Python · PySide6 · Reformat (to box)",
    shortcut: "Alt + 2",
    envTags: ["Foundry NUKE", "Python", "PySide6", "Color Scopes"],
    efficiency: {
      ja: "ショットごとに繰り返していたReformat・Wipe・Side-by-Side構成とScope探索を==ワンクリックで代替==し、特にWipe状態で==Waveformの左(REF)・右(COMP)波形を1:1比較==できるため、感覚ではなく==客観的データに基づくカラーマッチング==が可能になりました。",
      en: "Replaced manual Reformat, Wipe, Side-by-Side, and Scope lookups with a ==single click==. In Wipe mode, ==comparing Left (REF) vs. Right (COMP) Waveform traces 1:1== enables ==objective, data-driven color matching==.",
      ko: "매 샷마다 반복하던 Reformat·Wipe·Side-by-Side 노드 트리 구성과 Scope 창 탐색 과정을 ==원클릭으로 대체==했으며, 특히 Wipe 상태에서 ==Waveform의 좌(REF)·우(COMP) 파형을 1:1로 비교==할 수 있어 감이 아닌 ==객관적 데이터 기반의 컬러 매칭==이 가능해졌습니다.",
    },
    efficiencyBullets: [
      {
        ja: "Reformat・Wipe・並列比較・Scopeセットアップをワンクリック代替",
        en: "One-click Reformat, Wipe, Side-by-Side & Scope setup",
        ko: "Reformat·Wipe·병렬 비교·Scope 창 세팅 원클릭 대체",
      },
      {
        ja: "COMP解像度への自動同期と左右独立した不透明度制御",
        en: "Auto COMP format sync & independent left/right opacity",
        ko: "COMP 해상도 강제 동기화 및 좌우 독립 불투명도 제어",
      },
      {
        ja: "Wipe状態でWaveform波形(REF/COMP)の1:1データ比較",
        en: "1:1 Waveform data comparison (REF vs. COMP) in Wipe mode",
        ko: "Wipe 상태에서 Waveform 좌(REF)·우(COMP) 1:1 데이터 비교",
      },
    ],
    featureSummary: {
      ja: "COMP解像度強制同期 · Wipe/並列比較 · PySide6 Color Scopes即時起動",
      en: "Forced COMP format sync · Wipe/Side-by-Side · PySide6 Color Scopes",
      ko: "COMP 해상도 강제 동기화 · Wipe/병렬 비교 · Color Scopes 즉시 실행",
    },
    steps: [
      {
        id: "problem-discovery",
        label: { ja: "01. 問題発見", en: "01. Problem Discovery", ko: "01. 문제 발견" },
        items: [
          {
            imageSrc: "/images/plugins/autoref-step1.webp?v=3",
            challenge: {
              ja: "外部リファレンスや他ショットを読み込んで色・明度を合わせる際、==解像度比率の不一致==により画面が歪んだり余白が生じ、毎回==Reformat・ContactSheet・WipeノードやWaveform/Histogram/Vectorウィンドウを手動でセッティング==する反復作業が発生していました。",
              en: "When loading external stills or other shots for color matching, ==aspect ratio mismatches== stretched frames or added borders, forcing repetitive ==manual setup of Reformat, ContactSheet, Wipe, and Waveform/Histogram/Vector scopes==.",
              ko: "레퍼런스 비교 시 ==해상도 불일치==로 화면이 찌그러지고, 매번 ==Reformat·ContactSheet·Wipe 및 Scope 창을 수동 세팅==해야 했습니다.",
            },
            solution: { ja: "", en: "", ko: "" },
          },
        ],
      },
      {
        id: "error-resolution",
        label: { ja: "02. エラー解決", en: "02. Error Resolution", ko: "02. 에러 해결" },
        items: [
          {
            imageSrc: "/images/plugins/autoref-step2-1.png?v=2",
            challenge: {
              ja: "メニュー登録文字列にスラッシュ(/)を含めたため、==意図しない多段階サブフォルダ構造に分割==されてワンクリック実行ができませんでした。",
              en: "Including a slash (/) in the menu name caused Nuke to ==split it into nested submenu folders== instead of running directly.",
              ko: "메뉴 이름의 슬래시(/)로 인해 ==다단계 서브메뉴로 쪼개져== 바로 실행되지 않았습니다.",
            },
            solution: {
              ja: "Nukeメニュー文字列規則上、==/が下位フォルダ区切りとして認識されるためカンマ(,)へ変更==し、1クリックで即時実行できるよう修正しました。",
              en: "Because Nuke parses ==/ as a submenu separator==, replaced it with a ==comma (,)== so the tool executes immediately in 1 click.",
              ko: "Nuke 문자열 규칙상 ==/가 하위 폴더 구분자==이므로 ==(,)로 변경==해 1클릭 즉시 실행되도록 했습니다.",
            },
          },
          {
            imageSrc: "/images/plugins/autoref-step2-2.png?v=2",
            challenge: {
              ja: "異なる解像度のリファレンスを接続すると、Project Settings基準で==Cropピクセルが引き伸ばされたり画面サイズがズレたり==する問題がありました。",
              en: "Connecting references with differing formats caused ==Crop pixel stretching and framing mismatches== against Project Settings.",
              ko: "해상도가 다른 레퍼런스를 연결하면 ==Crop 픽셀이 늘어나거나 화면 비율이 어긋나는== 현상이 발생했습니다.",
            },
            solution: {
              ja: "Reformatを==type=\"to box\"に設定してCOMP入力解像度へ強制同期==しました。",
              en: "Configured Reformat with ==type=\"to box\" to force-sync to the COMP input resolution==.",
              ko: "Reformat을 ==type=\"to box\"로 설정해 COMP 인풋 해상도에 강제 동기화==했습니다.",
            },
          },
        ],
      },
      {
        id: "scope-feature",
        label: { ja: "03. Scope機能追加", en: "03. Scope Feature", ko: "03. Scope 기능 추가" },
        items: [
          {
            imageSrc: "/images/plugins/autoref-step2-3.png?v=2",
            challenge: {
              ja: "ノード実行時に目視確認だけでなく、==色域とRGB・明度分布を一括で確認できる仕組み==が必要でした。",
              en: "Beyond visual side-by-side checks, a way to inspect ==gamut, RGB balance, and luminance distribution== together was needed.",
              ko: "단순 육안 비교 외에 ==색영역과 RGB·명도 분포를 한 번에 확인==할 필요가 있었습니다.",
            },
            solution: {
              ja: "プロパティパネルに==Waveform、Histogram、VectorなどのColor Scopesボタンを追加==し、目視だけでなく==グラフを通じて正確に色域を確認==できるようにしました。",
              en: "==Added Color Scopes buttons (Waveform, Histogram, Vector)== directly to the node panel for ==accurate graph-based color inspection==.",
              ko: "속성창에 ==Color Scopes 버튼(Waveform·Histogram·Vector)을 추가==해 그래프로 정확한 색영역을 확인합니다.",
            },
          },
          {
            imageSrc: "/images/plugins/autoref-step2-4.png?v=2",
            challenge: {
              ja: "nuke.menu(\"Pane\")が空で動作せず、Qt探索時には==ノード生成ツールバーの同名Histogramノードが先にヒットしてHistogram1が誤生成==される問題がありました。",
              en: "nuke.menu(\"Pane\") returned empty and Qt search ==matched the node toolbar's Histogram action first==, spawning Histogram1 instead of the Scope pane.",
              ko: "nuke.menu(\"Pane\")이 비어 있고 Qt 탐색 시 ==툴바의 동명 Histogram 노드가 먼저 걸려 오생성==되었습니다.",
            },
            solution: {
              ja: "==PySide6で親メニューがNew Scopeであるリーフアクション（Waveform, Histogram, Vector）のみをフィルタリングし、破棄済みQMenu（RuntimeError）を例外処理==することで解決しました。",
              en: "Solved by ==filtering PySide6 leaf actions whose parent menu is New Scope (Waveform, Histogram, Vector) and catching deleted QMenu RuntimeErrors==.",
              ko: "==PySide6에서 New Scope 하위 리프 액션만 필터링하고 삭제된 QMenu 예외를 처리==해 해결했습니다.",
            },
          },
        ],
      },
      {
        id: "import-simplification",
        label: { ja: "04. Import単純化", en: "04. Import Simplification", ko: "04. Import 단순화" },
        items: [
          {
            imageSrc: "/images/plugins/autoref-step2-5.png?v=4",
            challenge: {
              ja: "実行ごとにファイル選択ダイアログが開くと、既存ノードグラフ内の==他ショットや読み込み済み素材を素早く繋ぎ直す作業==が煩雑でした。",
              en: "Opening a file browser on launch slowed down wiring ==existing Read nodes or comp branches== already in the script.",
              ko: "실행 시 ==파일 탐색기 창이 먼저 뜨는 흐름==이 번거로웠습니다.",
            },
            solution: {
              ja: "実行時はファイルダイアログを出さず==即座にノードを生成し、ユーザーがCOMP/REFを接続する==シンプルな運用へ簡略化しました。",
              en: "Skipped the file dialog on execution and ==spawned the node immediately so users wire COMP/REF directly==.",
              ko: "파일 선택 창을 생략하고 ==즉시 노드를 생성해 COMP/REF만 연결==하도록 단순화했습니다.",
            },
          },
        ],
      },
      {
        id: "opacity-feature",
        label: { ja: "05. 不透明度機能追加", en: "05. Opacity Feature", ko: "05. 불투명도 기능 추가" },
        items: [
          {
            imageSrc: "/images/plugins/autoref-step2-6.png",
            challenge: {
              ja: "従来の単一Keymix構成では左側領域の不透明度しか調整できず、==右側領域の不透明度を個別に制御==することが困難でした。また2つのKeymixを単純に直列接続すると反対側のマスク領域が上書きされ、==左右の不透明度が互いに干渉==する問題が発生しました。",
              en: "With a single Keymix setup, only the left region's opacity could be adjusted, making it difficult to ==control the right region's opacity separately==. Simply chaining two Keymix nodes caused opposing mask regions to overwrite each other, creating ==mutual opacity interference==.",
              ko: "단일 Keymix는 ==우측 불투명도 개별 제어==가 어렵고, 직렬 연결 시 마스크가 덮어씌워져 ==좌우가 서로 간섭==했습니다.",
            },
            solution: {
              ja: "==左側マスクと反転した右側マスクをそれぞれ生成==して左右領域の不透明度を独立演算するよう分離し、その後==左側マスクを基準に両結果を最終統合==することで、干渉なく左右の不透明度を自由に調整できるよう実装しました。",
              en: "==Generated separate left and inverted right masks== to compute left and right opacities independently, then ==merged both outputs using the left mask as the base== so both sides adjust freely without interference.",
              ko: "==좌측·반전 우측 마스크를 분리 연산==한 뒤 ==좌측 마스크 기준으로 병합==해 간섭 없이 좌우 불투명도를 조절합니다.",
            },
          },
        ],
      },
      {
        id: "demo",
        label: { ja: "06. デモ", en: "06. Demo", ko: "06. 시연" },
        items: [
          {
            stacked: true,
            mediaType: "video",
            videoSrc: "/videos/plugins/autoref-demo-1.mp4?v=3",
            challenge: { ja: "", en: "", ko: "" },
            solutionTitleOverride: {
              ja: "Step 1 - リファレンス＆COMP準備・Auto Reference起動 (Alt+2)",
              en: "Step 1 - Wire REF & COMP via Auto Reference (Alt+2)",
              ko: "Step 1 - 레퍼런스와 COMP 준비 후 Auto Reference 실행 (Alt+2)",
            },
            solution: {
              ja: "色味を合わせたいリファレンスとCOMPを用意し、Studio Viewer Toolメニューの==Auto Reference Setup==をクリックするかショートカット==Alt+2==を押してノードを生成します。あとはノードの2つの入力へ==リファレンスとCOMPを接続==するだけで比較準備が完了します。",
              en: "Prepare the reference plate and COMP shot, then click ==Auto Reference Setup== under Studio Viewer Tool or press ==Alt+2== to spawn the node. Wire ==REF and COMP into the two inputs== to begin comparing immediately.",
              ko: "색을 맞출 레퍼런스와 COMP 샷을 준비한 뒤, Studio Viewer Tool 메뉴에서 ==Auto Reference Setup==을 클릭하거나 단축키 ==Alt+2==를 누르면 노드가 즉시 생성됩니다. 이후 노드의 두 인풋에 ==레퍼런스와 COMP를 연결==해 바로 비교를 시작합니다.",
            },
          },
          {
            stacked: true,
            mediaType: "video",
            videoSrc: "/videos/plugins/autoref-demo-2.mp4?v=3",
            challenge: { ja: "", en: "", ko: "" },
            solutionTitleOverride: {
              ja: "Step 2 - Compare Modeによる比較ビュー切り替え",
              en: "Step 2 - Switch Viewing Modes via Compare Mode",
              ko: "Step 2 - Compare Mode로 뷰어 비교 방식 전환",
            },
            solution: {
              ja: "ノードのプロパティパネルにある==Compare Modeドロップダウンまたは下部のクイックボタン==を使い、==Wipe・Side by Side・REF Only・COMP Only==など状況に応じた比較ビューへワンクリックで切り替えられます。",
              en: "Use the ==Compare Mode dropdown or quick buttons== in the node panel to switch effortlessly between ==Wipe, Side by Side, REF Only, and COMP Only== viewing modes.",
              ko: "노드 속성창의 ==Compare Mode 드롭다운 또는 하단 버튼==을 통해 ==Wipe, Side by Side, REF Only, COMP Only== 등 작업 상황에 맞는 뷰어 비교 화면으로 즉시 전환할 수 있습니다.",
            },
          },
          {
            stacked: true,
            mediaType: "video",
            videoSrc: "/videos/plugins/autoref-demo-3.mp4?v=3",
            challenge: { ja: "", en: "", ko: "" },
            solutionTitleOverride: {
              ja: "Step 3 - Wipe Position・Opacityスライダー調整",
              en: "Step 3 - Adjust Wipe Position & Opacity Sliders",
              ko: "Step 3 - Wipe Position 및 Opacity 슬라이더 조절",
            },
            solution: {
              ja: "下部の==Wipe Positionスライダーで比較境界の位置を細かく調整==し、==Opacityスライダーで左右の不透明度==を自在にコントロールしながら色・明度の違いを精密に確認できます。",
              en: "Use the ==Wipe Position slider== below to position the split boundary precisely, and adjust the ==Opacity sliders== to compare color and luminance differences smoothly.",
              ko: "하단의 ==Wipe Position 슬라이더로 분할 경계 영역==을 세밀하게 이동하고, ==Opacity 슬라이더로 불투명도==를 조절하며 색감과 명암 차이를 정밀하게 확인할 수 있습니다.",
            },
          },
          {
            stacked: true,
            mediaType: "video",
            videoSrc: "/videos/plugins/autoref-demo-4.mp4?v=3",
            challenge: { ja: "", en: "", ko: "" },
            solutionTitleOverride: {
              ja: "Step 4 - Color Scopeボタンによるスコープ即時起動",
              en: "Step 4 - Open Color Scopes in One Click",
              ko: "Step 4 - Color Scope 버튼으로 그래프 창 즉시 실행",
            },
            solution: {
              ja: "プロパティ内に配置された==Color Scopeボタン==をクリックするだけで、よく使用する==Waveform・Histogram・Vectorスコープウィンドウ==を即座に呼び出せます。",
              en: "Click any integrated ==Color Scope button== inside the properties panel to open ==Waveform, Histogram, or Vector== scopes immediately.",
              ko: "속성창에 자주 사용하는 ==Color Scope 버튼==을 통합해 두어, 클릭 한 번으로 ==Waveform·Histogram·Vector 창을 즉시 실행==할 수 있습니다.",
            },
          },
          {
            stacked: true,
            mediaType: "video",
            videoSrc: "/videos/plugins/autoref-demo-5.mp4?v=3",
            challenge: { ja: "", en: "", ko: "" },
            solutionTitleOverride: {
              ja: "Step 5 - Scope連動状態でのCompare Mode比較",
              en: "Step 5 - Compare Gamut & Luminance With Live Scopes",
              ko: "Step 5 - Scope 연동 상태에서 Compare Mode 비교",
            },
            solution: {
              ja: "Scopeウィンドウを開いたまま上部の==Compare Modeボタン==を切り替えることで、==単一ノード内で色域と明度分布をリアルタイムに比較・検証==できます。",
              en: "With the Scope panel open, toggle the ==Compare Mode buttons== above to ==compare gamut and luminance distributions in real time within a single node==.",
              ko: "Scope 창을 열어 둔 상태에서 상단 ==Compare Mode 버튼==을 전환하며, ==단일 노드 안에서 색영역과 명도 분포를 실시간으로 비교·검증==할 수 있습니다.",
            },
          },
        ],
      },
    ],
  },
  {
    slug: "self-qc-tool",
    thumbImages: [
      "/images/plugins/thumbs/qc-1.webp",
      "/images/plugins/thumbs/qc-2.webp",
      "/images/plugins/thumbs/qc-3.webp",
    ],
    badge: {
      ja: "NUKE PYTHON / GIZMO",
      en: "NUKE PYTHON / GIZMO",
      ko: "NUKE PYTHON / GIZMO",
    },
    cardTitle: "Self-QC Viewer",
    title: {
      ja: "Self-QC Viewer",
      en: "Self-QC Viewer",
      ko: "Self-QC Viewer",
    },
    summary: {
      ja: "ワイヤー消し・ロトペイント後の静止画確認で見落としがちなマスク外ピクセルの変質、フレーム抜け、BBox膨張をDiff(x20)再生で即時検出するNUKEセルフQCツールです。",
      en: "A NUKE self-QC viewer that detects outer-mask pixel corruption, missed paint frames, and unnecessary BBox expansion via Diff (x20) playback and Safe Keymix.",
      ko: "와이어 리무빙·로토 페인트 작업 후 마스크 바깥 원본 변질, 프레임 누락, BBox 팽창을 재생 검수로 적발하는 NUKE 셀프 QC 뷰어입니다.",
    },
    hostApp: "Foundry NUKE",
    techStack: "NUKE Python · Diff (x20) · Safe Keymix",
    shortcut: "Alt + 3",
    envTags: ["Foundry NUKE", "Python", "Diff (x20)", "Removing"],
    efficiency: {
      ja: "==Diff (x20) 再生検収==を通じて以下を提出前に自ら即時発見でき、リテイク率を下げる実質的な安全装置として機能します。",
      en: "Through ==Diff (x20) playback inspection==, artists can catch these issues themselves before submission, reducing studio kickbacks:",
      ko: "==Diff (x20) 재생 검수==를 통해 제출 전 스스로 아래 항목들을 즉시 적발할 수 있어 리젝률을 낮추는 실질적인 안전장치 역할을 합니다.",
    },
    efficiencyBullets: [
      {
        ja: "マスク外側1ピクセル単位の元映像破損",
        en: "1-pixel original-plate corruption outside the mask",
        ko: "마스크 바깥 1픽셀 단위의 원본 훼손 적발",
      },
      {
        ja: "抜けフレーム（未処理箇所）の即時確認",
        en: "Instant detection of missed / uncleaned frames",
        ko: "누락된 프레임(미제거 구간) 즉시 확인",
      },
      {
        ja: "不要に膨張したBBox（提出前に新人自身で即時摘発可能）",
        en: "Unnecessarily expanded BBox caught immediately before delivery",
        ko: "불필요하게 팽창된 BBox 사전 방지 및 리젝률 감소",
      },
    ],
    featureSummary: {
      ja: "柔軟な入力構造(Mask自動検知) · Diff(x20)赤オーバーレイ · Diff Target切替",
      en: "Flexible input (auto Mask) · Diff (x20) red overlay · Diff Target toggle",
      ko: "유연한 인풋(Mask 자동 감지) · Diff(x20) 붉은 오버레이 · Diff Target 전환",
    },
    steps: [
      {
        id: "problem-discovery",
        label: { ja: "01. 問題発見", en: "01. Problem Discovery", ko: "01. 문제 발견" },
        items: [
          {
            imageSrc: "/images/plugins/selfqc-step1.webp?v=2",
            challenge: {
              ja: "ワイヤーリムービングやロトペイント作業後に静止画だけを見てショットを提出してしまい、==マスク外側の元ピクセルが微細に変質==したり==特定フレームでワイヤー消しが抜けてしまうミス==が頻繁に発生していました。",
              en: "Signing off wire-removal or roto-paint shots from static frames alone led to frequent mistakes where ==original pixels outside the mask shifted subtly== or ==wires were missed on specific frames==.",
              ko: "정지 화면 검수만으로는 ==마스크 바깥 원본 변질==이나 ==특정 프레임 제거 누락==을 놓치는 실수가 잦았습니다.",
            },
            solution: { ja: "", en: "", ko: "" },
          },
        ],
      },
      {
        id: "error-resolution",
        label: { ja: "02. エラー解決", en: "02. Error Resolution", ko: "02. 에러 해결" },
        items: [
          {
            imageSrc: "/images/plugins/selfqc-step2-3.png?v=2",
            challenge: {
              ja: "Safe Keymixがマスク外側のミスを自動で覆い隠してしまうため、==Clean自体に誤って残ったペイントミスが見えなくなる==課題がありました。",
              en: "Because Safe Keymix masks out outer mistakes automatically, ==accidental paint specks inside Clean itself could go unseen== in Diff mode.",
              ko: "Safe Keymix가 마스크 바깥 실수를 덮어주다 보니 ==Clean 자체에 찍힌 실수 점이 가려지는== 문제가 있었습니다.",
            },
            solution: {
              ja: "==Diff Targetオプションを追加==し、作業物（Clean）単体のミスと最終保護結果（Safe Keymix）をそれぞれ個別に検証できるようにしました。",
              en: "==Added a Diff Target option== allowing artists to inspect raw Clean mistakes and final Safe Keymix protection separately.",
              ko: "==Diff Target 옵션을 추가==해 Raw Clean 실수와 Safe Keymix 보호 결과를 각각 검증할 수 있습니다.",
            },
          },
        ],
      },
      {
        id: "input-overlay-features",
        label: {
          ja: "03. 入力改善＆オーバーレイ追加",
          en: "03. Input & Overlay Features",
          ko: "03. 인풋 수정과 오버레이 기능 추가",
        },
        items: [
          {
            imageSrc: "/images/plugins/selfqc-step2-1.png?v=2",
            challenge: {
              ja: "クリーンアップ手法ごとに作業方式が異なり、==Mask(Roto)がある場合とない場合の双方を受け入れられる入力設計==が必要でした。",
              en: "Because different cleanup workflows vary, an input architecture was needed to ==accommodate both Masked (Roto) and unmasked setups==.",
              ko: "작업 방식마다 달라 ==Mask(Roto) 유무에 관계없이 수용 가능한 인풋 설계==가 필요했습니다.",
            },
            solution: {
              ja: "==柔軟な入力構造==: Plate（元映像）・Clean（修正版）・Mask（Roto・任意）を受け取り、Maskがない場合でも==Diff (x20)が動作==するよう設計しました。さらに==Mask接続を自動検知してSafe Keymix（元映像保護）が有効化==されるようにしました。",
              en: "==Flexible Input Structure==: Accepts Plate, Clean, and optional Mask (Roto) so ==Diff (x20) operates== even without Mask, while ==auto-detecting Mask connections to activate Safe Keymix (original protection)==.",
              ko: "Mask 없이도 ==Diff (x20)가 작동==하며, ==Mask 연결 시 Safe Keymix가 자동 활성화==되는 유연한 인풋을 설계했습니다.",
            },
          },
          {
            imageSrc: "/images/plugins/selfqc-step2-overlay.png?v=2",
            challenge: {
              ja: "Diff (x20) モードだけでなく、==元Plateと重ね合わせながら変更箇所を直感的に把握できる検出機能==の必要性を感じました。",
              en: "Beyond Diff (x20), there was a need for a ==detection view that inspects modified regions directly alongside the original Plate==.",
              ko: "Diff (x20) 외에도 ==원본 Plate 위에서 수정 영역을 직관적으로 함께 확인==할 기능이 필요했습니다.",
            },
            solution: {
              ja: "既存Nukeビューアのオーバーレイ表示と同様に、==PlateとCleanの変化領域を自動検出して半透明の赤色で強調表示するMask Overlay (Red)ボタン==を追加しました。",
              en: "Similar to Nuke's native viewer overlay mode, added a ==Mask Overlay (Red) button that automatically detects changed regions and highlights them in translucent red==.",
              ko: "==변경 영역을 자동 감지해 붉은색으로 표시하는 Mask Overlay (Red) 버튼==을 추가했습니다.",
            },
          },
        ],
      },
      {
        id: "demo",
        label: { ja: "04. デモ", en: "04. Demo", ko: "04. 시연" },
        items: [
          {
            stacked: true,
            mediaType: "video",
            videoSrc: "/videos/plugins/selfqc-demo-1.mp4",
            challenge: { ja: "", en: "", ko: "" },
            solutionTitleOverride: {
              ja: "Step 1. デモ用プレート＆テストソース準備",
              en: "Step 1. Prepare Demo Plate & Test Sources",
              ko: "Step 1. 시연용 플레이트 및 테스트 소스 준비",
            },
            solution: {
              ja: "元映像の==Plateノード==と不要物を除去した修正版を用意します。検収効果を確認するため、==RotoPaintの隅に意図的に小さなミス（X字型）を1つ残し==、不要物領域のみを囲んだ==Rotoマスク==もあわせて準備します。",
              en: "Prepare the original ==Plate node== and cleaned plate. To verify QC detection, leave a ==small intentional X-shaped paint mistake in the corner of RotoPaint== alongside a ==Roto mask== covering only the cleanup area.",
              ko: "원본과 불순물을 지운 수정본을 준비합니다. 이때 검수 효과를 확인하기 위해 ==RotoPaint 구석에 의도적으로 작은 실수를(X모양) 찍어두고==, 불순물 영역만 감싼 ==Roto 마스크==도 함께 준비합니다.",
            },
          },
          {
            stacked: true,
            mediaType: "video",
            videoSrc: "/videos/plugins/selfqc-demo-2.mp4",
            challenge: { ja: "", en: "", ko: "" },
            solutionTitleOverride: {
              ja: "Step 2. Self-QC Viewer 起動＆入力接続 (Alt+3)",
              en: "Step 2. Launch Self-QC Viewer & Wire Inputs (Alt+3)",
              ko: "Step 2. Self-QC Viewer 실행 및 인풋 연결 (Alt+3)",
            },
            solution: {
              ja: "Plate・Clean・Maskノードを選択した状態で==Studio Viewer Tools > 3. Self-QC Viewer==をクリックするか、ショートカット==Alt+3==を押します。==STUDIO_SELF_QC_VIEWER==ノードが生成され、Maskを空にしたままPlateとCleanだけを繋いでも即座に動作します。",
              en: "Select Plate, Clean, and Mask, then click ==Studio Viewer Tools > 3. Self-QC Viewer== or press ==Alt+3==. ==STUDIO_SELF_QC_VIEWER== spawns and works immediately even with only Plate and Clean connected.",
              ko: "준비된 Plate, Clean, Mask 노드를 선택한 뒤 ==Studio Viewer Tools > 3. Self-QC Viewer== 메뉴를 클릭하거나 단축키 ==Alt+3==을 누릅니다. ==STUDIO_SELF_QC_VIEWER== 노드가 생성되며 Mask를 비워둔 채 Plate와 Clean만 연결해도 즉시 동작합니다.",
            },
          },
          {
            stacked: true,
            mediaType: "video",
            videoSrc: "/videos/plugins/selfqc-demo-3.mp4",
            challenge: { ja: "", en: "", ko: "" },
            solutionTitleOverride: {
              ja: "Step 3. Diff (x20) ＆ Raw Clean でミス・抜けを摘出",
              en: "Step 3. Catch Mistakes & Missed Frames via Diff (x20) & Raw Clean",
              ko: "Step 3. Diff (x20) & Raw Clean으로 실수·누락 적출",
            },
            solution: {
              ja: "==Diff (x20)モードでDiff TargetをRaw Cleanに設定==すると、元映像と修正版のピクセル差が==20倍に増幅==表示されます。不要物以外の背景が完全な黒であれば正常であり、隅のミス点や==シーケンス再生中に特定フレームで消し忘れた不要物を即座に発見==できます。",
              en: "In ==Diff (x20) mode with Diff Target set to Raw Clean==, pixel differences are ==amplified 20x==. Everything outside the target should read pure black, immediately exposing ==corner specks or missed frames during sequence playback==.",
              ko: "==Diff (x20) 모드에서 Diff Target을 Raw Clean으로 설정==하면 원본과 수정본의 픽셀 차이가 기본 ==20배만큼 증폭==되어 표시됩니다. 불순물 이외의 배경은 완전한 검은색이어야 정상이며, 구석에 찍힌 실수 점이나 ==시퀀스 재생 중 특정 프레임에서 지우기를 누락한 불순물을 즉시 발견==할 수 있습니다.",
            },
          },
          {
            stacked: true,
            mediaType: "video",
            videoSrc: "/videos/plugins/selfqc-demo-4.mp4",
            challenge: { ja: "", en: "", ko: "" },
            solutionTitleOverride: {
              ja: "Step 4. Mask Overlay (Red) でカバー範囲確認",
              en: "Step 4. Verify Coverage with Mask Overlay (Red)",
              ko: "Step 4. Mask Overlay (Red)로 커버 범위 확인",
            },
            solution: {
              ja: "==Mask Overlay (Red)ボタン==を押すと接続されたRotoマスクが==赤色の半透明==で表示され、不要物の揺れや影まで十分に覆っているか一目で確認できます。Mask未接続時は==PlateとCleanの変化ピクセル領域を自動検知し赤色でハイライト==します。",
              en: "Clicking ==Mask Overlay (Red)== renders the wired Roto mask as a ==translucent red overlay== to verify coverage over motion or shadows. When Mask is disconnected, it ==auto-detects changed pixels between Plate and Clean and highlights them in red==.",
              ko: "==Mask Overlay (Red) 버튼==을 누르면 연결된 Roto 마스크가 ==붉은색 반투명==으로 표시되어 불순물의 흔들림이나 그림자까지 충분히 감싸고 있는지 한눈에 확인할 수 있습니다. 만약 Mask를 연결하지 않은 상태라면, ==Plate와 Clean이 달라진 픽셀 영역을 자동으로 감지해 붉은색으로 하이라이트==해 줍니다.",
            },
          },
          {
            stacked: true,
            mediaType: "video",
            videoSrc: "/videos/plugins/selfqc-demo-5.mp4",
            challenge: { ja: "", en: "", ko: "" },
            solutionTitleOverride: {
              ja: "Step 5. Safe Keymix ＆ Safe Final で元映像保護を検証",
              en: "Step 5. Verify Protection with Safe Keymix & Safe Final",
              ko: "Step 5. Safe Keymix & Safe Final로 원본 보호 검증",
            },
            solution: {
              ja: "==Enable Safe Keymix==を有効にした状態で==Diff TargetをSafe Finalへ切り替え==ると、マスク外側にあったミス点が元Plateで完全に覆い隠され遮断されたことを確認できます。必要に応じて==Mask ExpandとMask Featherスライダー==で境界を非破壊で滑らかに調整できます。",
              en: "With ==Enable Safe Keymix== active, switch ==Diff Target to Safe Final== to confirm outer-mask specks are blocked by the original Plate. Use ==Mask Expand and Mask Feather sliders== to refine mask edges non-destructively.",
              ko: "==Enable Safe Keymix==를 켠 상태에서 ==Diff Target을 Safe Final로 전환==하면, 마스크 바깥에 찍혀 있던 실수 점이 원본 Plate로 덮여 완벽히 차단된 것을 확인할 수 있습니다. 필요할 경우 ==Mask Expand와 Mask Feather 슬라이더==를 조절해 마스크 경계를 비파괴 방식으로 부드럽게 다듬을 수 있습니다.",
            },
          },
          {
            stacked: true,
            mediaType: "video",
            videoSrc: "/videos/plugins/selfqc-demo-6.mp4",
            challenge: { ja: "", en: "", ko: "" },
            solutionTitleOverride: {
              ja: "Step 6. Final (Safe) モードで最終結果確認",
              en: "Step 6. Confirm Final Output in Final (Safe) Mode",
              ko: "Step 6. Final (Safe) 모드로 최종 결과 확인",
            },
            solution: {
              ja: "最後に==Final (Safe)ボタン==をクリックし、==マスク外側の元ピクセルが100%保持された最終出力画面==を確認します。全検収ステップを通過したクリーンな状態を確認した上で、安心して次工程へショットを引き渡します。",
              en: "Finally, click ==Final (Safe)== to inspect the final output where ==100% of original pixels outside the mask are preserved==, confirming a clean shot ready for handoff.",
              ko: "마지막으로 ==Final (Safe) 버튼==을 클릭해 ==마스크 바깥의 원본 픽셀이 100% 보존된 최종 출력 화면==을 확인합니다. 모든 검수 단계를 통과한 깨끗한 상태임을 확인한 뒤 샷을 안전하게 다음 단계로 넘깁니다.",
            },
          },
        ],
      },
    ],
  },
];
