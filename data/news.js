// 뉴스 전용 규칙은 NEWS.md를 따릅니다. 최신 항목이 위에 오도록 발행일순 렌더링됩니다.
let designNews = [
  {
    kind: "새 기능", title: "FigmaMCP 0.1.46 — 에이전트가 읽은 뒤 사람이 편집한 속성 보호", category: "UI·UX 뉴스", source: "FigmaMCP 개발팀", publishedAt: "2026-12-31", collectedAt: "2027-01-02",
    url: "https://github.com/MrCoder/figmamcp-releases/releases/tag/v0.1.46", thumbnail: "https://figmamcp.dev/assets/figmamcp-agent-editing.webp",
    summary: "서드파티 로컬 플러그인 FigmaMCP가 에이전트의 마지막 읽기 이후 사람이 바꾼 프로토타입 연결, 채우기, 획, 효과, 스타일, 텍스트를 덮어쓰지 않도록 업데이트했습니다. 충돌한 편집은 거부될 수 있으며, 에이전트가 최신 상태를 다시 읽을 수 있습니다.",
    impact: "업데이트 후 Figma 플러그인 패널과 Claude Code 또는 Codex를 다시 열고, 테스트 프레임에서 수정할 레이어와 속성을 지정합니다. 편집이 거부되면 최신 상태를 읽어 변경 범위를 좁힙니다. 디자이너는 함께 편집한 화면의 프로토타입 분기와 텍스트 강조가 보존됐는지 확인합니다.",
    tags: ["#FigmaMCP", "#동시편집", "#프로토타이핑", "#ClaudeCode"]
  },
  {
    kind: "새 기능", title: "Wonderblok 0.7.0 — 에이전트 디자인 규칙과 변경 내역을 캔버스에서 검토", category: "UI·UX 뉴스", source: "Wonderblok · Reka", publishedAt: "2026-12-30", collectedAt: "2027-01-02",
    url: "https://github.com/Reka-ID/wonderblok-releases/releases/tag/v0.7.0", thumbnail: "https://www.wonderblok.app/marketing/home/hero-light.webp",
    summary: "Wonderblok이 디자인 규칙을 개별로 켜고 끄거나 강도를 지정해 컴포넌트에 연결할 수 있게 했습니다. 채팅에서 에이전트의 변경 내역을 확인할 수 있으며, 웹사이트의 색상·글꼴·간격·모서리 값에서 토큰을 추출할 수 있습니다. 라이트·다크 화면을 갖춘 Pilar 스타터 키트도 추가했습니다.",
    impact: "기존 사이트의 토큰 후보를 가져와 팀이 승인한 역할 이름과 값에 매핑한 뒤, 컴포넌트 하나에 적용 규칙을 연결합니다. 화면을 수정한 후에는 변경 내역과 인스턴스를 대조하고 라이트·다크에서 대비와 상태를 검수합니다. 여러 사람이 같은 규칙을 수정하면 마지막 변경이 적용되므로 리뷰에서 규칙 차이도 확인합니다.",
    tags: ["#Wonderblok", "#디자인토큰", "#디자인시스템", "#에이전트검수"]
  },
  {
    kind: "실무 사례", title: "코카콜라 중앙아시아 — 한 가지 니트 질감으로 두 시장의 새해 영상 9편 제작", category: "디자인 일반", source: "Higgsfield · Coca-Cola Creators Hub", publishedAt: "2026-12-28", collectedAt: "2027-01-02",
    url: "https://higgsfield.ai/creator-hub/case-studies/coca-cola-new-year-films-higgsfield", thumbnail: "https://cdn.sanity.io/images/s479xw3z/production/febb04a364173b4d8f42638a04e13960fbb6a96d-1920x1080.jpg",
    summary: "코카콜라 마케팅팀이 카자흐스탄용 5편과 우즈베키스탄용 4편을 Higgsfield로 24일 동안 제작했습니다. 인물마다 앞·옆·뒤 참조 시트를 만들고, 니트 질감을 의상과 배경 소품에 공통 적용한 뒤 장면별로 여러 테이크를 비교했습니다.",
    impact: "지역별 캠페인은 공통 캐릭터 시트와 재질 기준을 먼저 승인하고, 장소·소품·행동은 현지 이야기별로 정리합니다. 편집 전 각 시장의 검수자가 생활 묘사와 브랜드 노출을 확인하고, 아트 디렉터는 선택한 테이크 사이에서 얼굴과 질감이 이어지는지 점검합니다.",
    tags: ["#코카콜라", "#캠페인현지화", "#캐릭터일관성", "#AI영상"]
  },
  {
    kind: "리서치·업계 동향", title: "GIFGen-Bench — 프레임 화질과 움직임·루프 품질을 따로 평가", category: "AI 디자인 뉴스", source: "GIFGen-Bench 저자 · arXiv", publishedAt: "2026-12-28", collectedAt: "2027-01-02",
    url: "https://arxiv.org/abs/2612.44940", thumbnail: "https://arxiv.org/html/2612.44940v1/agent_workflow_simple.png",
    summary: "사전 공개 논문이 텍스트·정지 이미지·기존 GIF를 입력으로 쓰는 205개 과제로 이미지 모델 16종을 평가했습니다. 장면 간 일관성이 높아도 루프 연결이 매끄럽지 않은 경우가 많았고, 프레임 계획과 컷 분할·검수를 추가한 방식은 적용한 10개 모델에서 평균 8.1점 높았습니다.",
    impact: "스티커나 짧은 반복 모션은 필요한 프레임 수와 동작의 시작·끝을 먼저 정합니다. 디자이너는 움직임이 요청한 박자에 맞는지, 고정 카메라가 흔들리는지, 마지막 프레임에서 첫 프레임으로 넘어갈 때 튀는지를 실제 재생 속도로 따로 검수합니다.",
    tags: ["#GIF", "#모션디자인", "#루프", "#벤치마크"]
  },
  {
    kind: "실무 사례", title: "GRID Content × Britânia — 연령별 인물 시트와 제품 사진으로 시대가 다른 샷 연결", category: "디자인 일반", source: "Higgsfield · GRID Content", publishedAt: "2026-12-26", collectedAt: "2027-01-02",
    url: "https://higgsfield.ai/creator-hub/case-studies/grid-content-britania-family-story", thumbnail: "https://cdn.sanity.io/images/s479xw3z/production/d210b02cfb1056d27557c3b88799c77034abf6ce-1600x900.png",
    summary: "GRID Content가 1970년부터 2026년까지 이어지는 Britânia 광고를 17일 만에 완성했습니다. 연령별 인물 시트를 따로 만들고 브랜드 사진과 카탈로그를 바탕으로 옛 가전과 소품을 재현했습니다. 약 60개의 재사용 참조를 조합해 97초 영상을 제작했습니다.",
    impact: "시대가 바뀌는 영상은 인물의 눈·코처럼 유지할 특징과 연령별로 달라지는 특징을 시트에 구분합니다. 브랜드 담당자가 제품 형태·모델명·로고가 반영된 스틸을 승인한 뒤 영상을 만들고, 편집자는 컷 사이에서 얼굴과 소품이 달라지거나 손이 로고를 가리는지 확인합니다.",
    tags: ["#브랜드영상", "#참조시트", "#제품재현", "#아트디렉션"]
  },
  {
    kind: "제품 소식", title: "Source by Webflow 비공개 베타 — 브랜드 컴포넌트와 CMS로 사이트 제작", category: "UI·UX 뉴스", source: "Webflow", publishedAt: "2026-12-21", collectedAt: "2027-01-02",
    url: "https://webflow.com/blog/source-notes-now-in-beta", thumbnail: "https://cdn.prod.website-files.com/687e8d1b96312cc631cafec7/6b1c50b945ab6c99925c793b_source-beta_blog-thumbnail.jpg",
    summary: "Webflow가 Source 비공개 베타를 기존 연구 프리뷰 참여자에게 제공하고 1월부터 대상을 매주 확대한다고 발표했습니다. 기존 코드베이스 없이 프롬프트로 사이트를 시작하고, 브랜드 컴포넌트와 헤드리스 CMS를 사용해 페이지를 생성한 뒤 시각 편집할 수 있습니다.",
    impact: "콘텐츠 중심 사이트는 먼저 CMS 필드와 승인 컴포넌트를 정하고, 샘플 데이터로 목록과 상세 페이지를 생성해 봅니다. 게시 전 디자이너는 누락 필드와 긴 제목에서 레이아웃이 무너지지 않는지 확인하고, 운영자는 에이전트가 연결 도구에서 읽거나 수정할 수 있는 범위를 점검합니다.",
    tags: ["#WebflowSource", "#헤드리스CMS", "#디자인시스템", "#웹제작"]
  },
  {
    kind: "실무 사례", title: "Tonami Komuro — Figma 텍스처를 WebGL 장면으로 옮겨 전환을 조율", category: "UI·UX 뉴스", source: "Tonami Komuro · Codrops", publishedAt: "2026-12-30", collectedAt: "2027-01-01",
    url: "https://tympanus.net/codrops/2026/12/30/tonami-komuro-portfolio/", thumbnail: "https://tympanus.net/codrops/wp-content/uploads/2026/12/02-collection-before-after-1200x507.png",
    summary: "Tonami Komuro가 포트폴리오 Ergo [ ]의 초기안과 최종 화면을 공개했습니다. Figma에서 배경과 실루엣의 기본 텍스처를 만들고, AI가 구현한 셰이더의 조절값을 브라우저에서 직접 다듬었습니다. Collection은 평평한 벽에서 여러 개구부가 있는 3D 공간으로 바꿨습니다.",
    impact: "몰입형 웹에서 먼저 입력 방식과 장면 전환을 정하고, Figma 텍스처를 구현에 넘길 때 왜곡·빛·속도를 따로 조절할 수 있게 요청합니다. 디자이너는 스크롤 중 가독성과 탐색 단서가 유지되는지 보고, 저사양 기기와 모션 감소 환경의 전환도 확인합니다.",
    tags: ["#Figma", "#WebGL", "#셰이더", "#스크롤인터랙션"]
  },
  {
    kind: "리서치·업계 동향", title: "Deshi Ad Studio — 생성형 광고 초안을 현지 구매자와 장면별로 검수", category: "UI·UX 뉴스", source: "Deshi Ad Studio 저자 · arXiv", publishedAt: "2026-12-28", collectedAt: "2027-01-01",
    url: "https://arxiv.org/abs/2612.44419", thumbnail: "https://arxiv.org/html/2612.44419v1/images/new_frames_labeled_zoom.png",
    summary: "방글라데시 참여자 34명과의 인터뷰에서 판매자의 광고 의도와 구매자의 해석이 어긋나는 사례를 확인했습니다. 연구진은 구매자가 장면별로 문제를 표시하고 판매자가 초안을 수정할 수 있는 도구를 만들었으며, 26명의 참여자로 평가했습니다.",
    impact: "지역 캠페인은 장면별 의도를 먼저 기록하고, 제작팀 외 현지 검수자에게 초안을 보여 줘 어색한 생활상과 신뢰를 떨어뜨리는 표현을 장면에 표시하게 합니다. 아트 디렉터는 어떤 의견을 반영했는지 기록하고 수정본에서 의도와 해석이 가까워졌는지 다시 확인합니다.",
    tags: ["#생성형광고", "#현지화", "#사용자리서치", "#콘텐츠검수"]
  },
  {
    kind: "새 기능", title: "Ideogram Canvas — 캠페인 제작 단계를 노드로 연결하고 일괄 실행", category: "AI 디자인 뉴스", source: "Ideogram", publishedAt: "2026-12-23", collectedAt: "2027-01-01",
    url: "https://ideogram.ai/tools/canvas/", thumbnail: "https://storage.googleapis.com/ideogram-static/website/images/d0692f7d129f139c.webp",
    summary: "Ideogram이 프롬프트, 참조 이미지와 이미지·영상·3D 도구를 노드로 연결하는 Canvas를 공개했습니다. 중간 단계만 다시 실행하거나 이미지·프롬프트 조합을 일괄 처리할 수 있습니다.",
    impact: "캠페인 변형을 만들 때는 승인된 상품 이미지와 편집 지시를 입력으로 분리하고, 대표 언어와 비율에서 중간 결과를 먼저 검수합니다. 전체 조합 실행 뒤에는 상품 형태와 로고가 유지됐는지, 번역 문구가 각 비율의 안전 영역에 들어가는지 확인합니다.",
    tags: ["#Ideogram", "#노드워크플로", "#일괄제작", "#캠페인현지화"]
  },
  {
    kind: "제품 소식", title: "Elyx — 캔버스 디자인과 구현 코드를 같은 Git 저장소에서 검토", category: "UI·UX 뉴스", source: "Elyx", publishedAt: "2026-12-17", collectedAt: "2027-01-01",
    url: "https://elyx.design/updates/launch", thumbnail: "https://elyx.design/_next/static/immutable/media/launch.0owvhg91mkj8l.jpg",
    summary: "Elyx가 평문 .elyx 파일을 사용하는 데스크톱 디자인 편집기와 CLI를 출시했습니다. 캔버스에서 컴포넌트와 토큰을 편집하고, Claude Code·Codex 플러그인이나 CLI에서 같은 파일을 읽고 수정할 수 있습니다.",
    impact: "프로토타입 한 화면을 별도 Git 브랜치에서 시작해 토큰·컴포넌트 변경과 구현 변경을 함께 검토합니다. 디자이너는 파일 차이와 렌더를 대조하고, 개발 전달 전 반응형 크기와 포커스·비활성 상태가 의도대로 표시되는지 확인합니다.",
    tags: ["#Elyx", "#디자인시스템", "#Git", "#디자인핸드오프"]
  },
  {
    kind: "실무 사례", title: "Plyed Mittel Grotesk — 기준 글자와 토큰으로 가변 브랜드 서체 제작", category: "디자인 일반", source: "Federico Valla · Codrops", publishedAt: "2026-12-17", collectedAt: "2027-01-01",
    url: "https://tympanus.net/codrops/2026/12/17/mittel-grotesk-variable-font/", thumbnail: "https://tympanus.net/codrops/wp-content/uploads/2026/11/mittel-grotesk-09-font-in-use.jpg",
    summary: "Plyed가 Paper에 서체의 세로 메트릭을 토큰으로 정하고 H·O·n·o를 손으로 그렸습니다. Claude는 Paper MCP로 기본 라틴 글자와 변형을 확장했고, 제작팀이 윤곽을 수정한 뒤 굵기·폭·라운드 축을 갖춘 가변 서체를 내보냈습니다.",
    impact: "브랜드 서체는 기준 글자, 이름을 붙인 아트보드, 높이·획 두께 토큰을 먼저 확정한 뒤 에이전트에 글자군 확장을 맡깁니다. 디자이너는 축 양끝과 중간값에서 곡선·자간·획 연결을 확인하고, 실제 헤드라인과 작은 화면에서도 읽히는지 검수합니다.",
    tags: ["#Claude", "#PaperMCP", "#가변서체", "#브랜드타이포그래피"]
  },
  {
    kind: "새 기능", title: "Paper 컴포넌트 — 에이전트로 코드와 캔버스의 상태·변형 연결", category: "UI·UX 뉴스", source: "Paper", publishedAt: "2026-12-15", collectedAt: "2027-01-01",
    url: "https://paper.design/blog/components", thumbnail: "https://paper.design/_next/static/immutable/media/components-hero-mobile.2vaja7me7hx_8.webp",
    summary: "Paper가 props·슬롯·오버라이드를 지원하는 JSX 기반 컴포넌트를 공개했습니다. 에이전트가 기존 코드에서 컴포넌트를 가져오며 원본 위치를 기록할 수 있고, 초기 버전의 기본 컴포넌트 편집은 주로 에이전트를 통해 이뤄집니다.",
    impact: "버튼처럼 상태가 분명한 컴포넌트 하나를 코드에서 가져와 캔버스에서 기본·호버·포커스·비활성을 펼쳐 봅니다. 디자이너와 개발자는 이름과 토큰, 슬롯 동작을 대조하고 키보드 포커스가 실제 구현에서도 드러나는지 확인한 뒤 적용 범위를 넓힙니다.",
    tags: ["#Paper", "#컴포넌트", "#디자인시스템", "#접근성"]
  },
  {
    kind: "새 기능", title: "Coforge CXNova — 접근성 감사부터 Figma 프로토타입까지 단계별 에이전트", category: "UI·UX 뉴스", source: "Coforge", publishedAt: "2026-12-30", collectedAt: "2026-12-31",
    url: "https://news.coforge.com/newsroom/press-release/coforge-expands-cxnova-with-hyperspecialized-ai-agents-to-accelerate-digital-experience-design", thumbnail: "https://news.coforge.com/hs-fs/hubfs/AI-Generated%20Media/Images/Ai%20Agents%20With%20Central%20Mobile%20Screen.png?width=1344&height=576&name=Ai%20Agents%20With%20Central%20Mobile%20Screen.png",
    summary: "Coforge가 기업용 CXNova에 20개 이상의 전문 에이전트를 추가한다고 발표했습니다. 에이전트는 조직의 리서치와 브랜드 가이드를 참조해 기존 경험을 감사하고, Figma로 내보낼 수 있는 인터랙티브 프로토타입을 생성하며, 사용성과 브랜드 준수 여부를 평가합니다.",
    impact: "기존 서비스 진단에서는 에이전트가 제안한 문제를 실제 사용자 근거와 대조한 뒤 시안을 만들고, Figma에서 팀 라이브러리에 연결된 컴포넌트와 상태를 확인합니다. 출시 전 키보드 조작과 스크린리더 흐름은 담당자가 직접 검수합니다.",
    tags: ["#CXNova", "#UX감사", "#Figma", "#접근성"]
  },
  {
    kind: "리서치·업계 동향", title: "Tangram Arena — 조형 규칙 준수와 실루엣 전달력을 따로 평가", category: "디자인 일반", source: "Tangram Arena 저자 · arXiv", publishedAt: "2026-12-26", collectedAt: "2026-12-31",
    url: "https://arxiv.org/abs/2612.42529", thumbnail: "https://arxiv.org/html/2612.42529v1/fig1.png",
    summary: "사전 공개 논문이 에이전트 12종에 탱그램 주제 300개를 주고, 일곱 조각의 배치 규칙과 실루엣의 인식 가능성을 따로 평가했습니다. 에이전트별 평균 디자인 점수는 탐색한 배치 수보다 렌더를 확인한 횟수와 더 강하게 연관됐습니다.",
    impact: "아이콘이나 픽토그램 자동 제작을 평가할 때는 그리드와 겹침을 규칙으로 검사한 뒤 후보를 여러 크기로 렌더링합니다. 디자이너는 라벨을 가린 상태에서도 의도한 의미가 전달되는지 확인하고 비슷한 아이콘 사이의 오인 가능성을 기록합니다.",
    tags: ["#시각디자인", "#실루엣", "#벤치마크", "#픽토그램"]
  },
  {
    kind: "실무 사례", title: "Reallusion × 555 Studios — 스턴트 모션캡처를 AI 단편의 샷 가이드로", category: "AI 디자인 뉴스", source: "Reallusion Magazine", publishedAt: "2026-12-24", collectedAt: "2026-12-31",
    url: "https://magazine.reallusion.com/2026/12/24/2026-virtual-production-summit-reallusion-555-studios-pioneer-3d-guided-ai-in-brazil/amp/", thumbnail: "https://magazine.reallusion.com/wp-content/uploads/2026/12/3D-Guided-AI-Workflow-1024x572.jpg",
    summary: "Reallusion과 555 Studios가 단편의 스턴트 장면 세 개를 제작한 과정을 공개했습니다. Vicon으로 실제 연기를 캡처하고 iClone 8에서 동선과 카메라를 잡은 뒤, 3D 가이드와 인물 참조 이미지, 상파울루 거리 영상을 AI Studio의 입력으로 사용했습니다.",
    impact: "캐릭터가 복잡하게 움직이는 장면은 스토리보드에서 동작의 시작과 끝을 정하고, 모션캡처와 3D 블로킹으로 샷 기준을 만듭니다. 연출자는 초안에서 인물의 외형과 의상, 발의 접지, 카메라 방향을 검수한 컷만 고해상도로 제작합니다.",
    tags: ["#모션캡처", "#프리비주얼", "#iClone", "#캐릭터일관성"]
  },
  {
    kind: "제품 소식", title: "Claude Opus·Sonnet 5.6 — UI 시안 탐색과 구현 화면 검수", category: "AI 디자인 뉴스", source: "Anthropic", publishedAt: "2026-12-21", collectedAt: "2026-12-31",
    url: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6", thumbnail: "https://assets.claude.com/a39e96880e09f416deea71dc0fb832b6be3aab3a.jpg",
    summary: "Anthropic이 Claude Opus 5.6과 Sonnet 5.6을 출시했습니다. 공식 데모에서 Opus는 웹 시안 다섯 가지를 만들었고 Sonnet은 디자인과 구현 화면을 비교해 불일치 11건 중 10건을 수정했습니다. 두 모델은 유료 Claude 앱과 API에 제공되며 Sonnet은 무료 플랜 기본 모델입니다.",
    impact: "승인된 디자인 시스템과 흐름을 Opus에 주고 시안을 비교한 뒤, 구현 화면과 기준 디자인을 Sonnet에 넘겨 차이 목록을 받습니다. 디자이너는 반응형 레이아웃과 키보드 동작, 토큰·컴포넌트 사용을 확인하고 수정 범위를 승인한 다음 개발에 전달합니다.",
    tags: ["#ClaudeOpus", "#ClaudeSonnet", "#UI검수", "#디자인핸드오프"]
  },
  {
    kind: "새 기능", title: "Google Flow 에이전트 — 한 대화에서 60초 멀티샷 영상과 부분 수정", category: "AI 디자인 뉴스", source: "Google Labs", publishedAt: "2026-12-15", collectedAt: "2026-12-31",
    url: "https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-agent-preview/", thumbnail: "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/GoogleFlowAgent_BlogHero_FINAL_2784x1566.width-1300.png",
    summary: "Google이 Flow의 개편된 에이전트를 데스크톱 웹의 대상 AI Ultra 구독자에게 먼저 공개했습니다. 한 대화에서 최대 60초 분량의 샷 목록과 모션 그래픽을 구성하고, 완성된 영상에서 타이틀이나 개별 샷을 바꿀 수 있습니다.",
    impact: "캠페인 영상은 샷 목록과 승인된 로고를 먼저 확정하고, 검수 의견을 컷 단위 수정 요청으로 남깁니다. 편집자는 교체한 샷의 앞뒤 연결과 자막 타이밍을 확인하고, 16:9·9:16·1:1 결과에서 로고와 타이틀이 잘리지 않는지 검수합니다.",
    tags: ["#GoogleFlow", "#멀티샷", "#모션그래픽", "#부분편집"]
  },
  {
    kind: "실무 사례", title: "Publicis Cozy Wishes — XR 스튜디오 실사와 생성형 VFX를 한 편으로", category: "디자인 일반", source: "Publicis Groupe", publishedAt: "2026-12-09", collectedAt: "2026-12-31",
    url: "https://www.publicisgroupe.com/en/news/press-releases/publicis-presents-the-cozy-wishes", thumbnail: "https://i.ytimg.com/vi/eiZim27vyF8/maxresdefault.jpg",
    summary: "Publicis Groupe가 LeTruc과 Prodigious가 제작한 연말 영상 Cozy Wishes를 공개했습니다. 파리 XR 스튜디오에서 촬영한 두 출연자의 연기를 바탕으로, VFX·AI와 합성 작업을 거쳐 자동차 추격전과 우주 등 여러 배경으로 장면을 전환했습니다.",
    impact: "실사 인물이 여러 생성 배경을 오가는 브랜드 영상은 배우의 시선과 카메라 높이를 촬영 단계에서 기록하고, 배경 후보는 컷 연결을 보며 고릅니다. 합성 검수에서는 인물 경계, 앞뒤 조명 방향, 얼굴과 의상 연속성을 확인합니다.",
    tags: ["#버추얼프로덕션", "#생성형VFX", "#브랜드영상", "#합성"]
  },
  {
    kind: "새 기능", title: "Codex Cloud — 대화 옆에서 iPhone·iPad 앱을 조작하며 미리보기", category: "UI·UX 뉴스", source: "OpenAI Developers", publishedAt: "2026-12-28", collectedAt: "2026-12-30",
    url: "https://community.openai.com/t/build-and-preview-iphone-apps-from-your-iphone/1450446", thumbnail: "https://pbs.twimg.com/media/Hapa11KawAA3nPI.jpg",
    summary: "OpenAI가 Codex Cloud에 조작 가능한 iPhone·iPad 앱 미리보기를 추가했습니다. ChatGPT Plus·Pro·Business 사용자는 데스크톱이나 모바일에서 클라우드 작업을 열어 앱을 만들고, 미리보기에서 조작한 뒤 대화로 수정을 요청할 수 있습니다.",
    impact: "모바일 UX 시안은 클라우드 미리보기에서 핵심 흐름을 직접 조작하고, 막히는 지점마다 변경을 요청해 비교합니다. 디자이너는 검수용 미리보기에서 살핀 상태 전이와 화면 구조를 기록하고, 설치용 빌드를 받은 뒤 실제 기기의 VoiceOver·키보드·안전 영역을 다시 확인합니다.",
    tags: ["#CodexCloud", "#iOS프로토타입", "#인터랙션", "#접근성"]
  },
  {
    kind: "제품 소식", title: "MAGI-2.5 — 이미지·영상·오디오 참조로 1080p 샷 생성·편집", category: "AI 디자인 뉴스", source: "Higgsfield", publishedAt: "2026-12-28", collectedAt: "2026-12-30",
    url: "https://higgsfield.ai/blog/magi-2-5-on-higgsfield", thumbnail: "https://cdn.sanity.io/images/s479xw3z/production/515ca542cd75d5faf4b2061012d7f48bdf729184-3302x1857.png",
    summary: "Sand AI의 MAGI-2.5가 Higgsfield에 출시됐습니다. 참조 모드에서는 이미지 50장, 영상 10개, 오디오 10개까지 넣어 4~30초 분량의 1080p 영상을 만들 수 있습니다. 기존 영상의 배경이나 색을 바꾸거나 시작점과 끝점에 새 장면을 이어 붙일 수 있습니다.",
    impact: "브랜드 영상은 인물 외형, 카메라 움직임, 오디오의 역할을 참조별로 지정하고 짧은 샷에서 검증한 뒤 길이를 늘립니다. 편집자는 앞뒤로 연장한 경계에서 카메라 진행 방향, 제품 라벨, 소리의 연결이 맞는지 확인합니다.",
    tags: ["#MAGI", "#멀티레퍼런스", "#장면연장", "#브랜드영상"]
  },
  {
    kind: "새 기능", title: "Higgsfield Genkai — 실사 클립을 새 앵글과 임팩트 프레임으로 애니메이션화", category: "AI 디자인 뉴스", source: "Higgsfield", publishedAt: "2026-12-27", collectedAt: "2026-12-30",
    url: "https://higgsfield.ai/blog/higgsfield-genkai-live-to-anime", thumbnail: "https://higgsfield.ai/cdn-cgi/image/fit=scale-down,format=jpeg,onerror=redirect,width=1200,quality=85/https://cdn.sanity.io/images/s479xw3z/production/5c42929a5e482aba456f11ac482095adc25f95ec-5760x3240.jpg",
    summary: "Higgsfield가 3~44초 실사 영상을 애니메이션으로 재구성하는 Genkai를 공개했습니다. 인물·장소 참조 이미지 최대 10장을 추가할 수 있고, 앵글과 컷을 새로 구성한 결과를 480p 또는 1080p로 출력합니다.",
    impact: "촬영한 동작을 소셜 캠페인용 애니메이션으로 바꿀 때는 실루엣이 분명한 짧은 클립에 승인된 인물과 배경 참조를 넣어 시험합니다. 모션 디자이너는 새 앵글이 동작의 방향과 인과관계를 유지하는지, 강조 프레임이 핵심 동작이나 제품을 가리지 않는지 확인합니다.",
    tags: ["#Genkai", "#영상스타일변환", "#애니메이션", "#컷편집"]
  },
  {
    kind: "실무 사례", title: "Jack Watson — Claude로 반복 사용 가능한 브랜드 그래픽 도구 제작", category: "디자인 일반", source: "Jack Watson · Nonstop", publishedAt: "2026-12-24", collectedAt: "2026-12-30",
    url: "https://www.youtube.com/watch?v=AXlJp2kyJKo", thumbnail: "https://i.ytimg.com/vi/AXlJp2kyJKo/maxresdefault.jpg",
    summary: "브랜드 디자이너 Jack Watson이 Claude Opus 5.6으로 줄무늬 유리 뒤 조명, 손그림의 3D 변환, 블록으로 만든 회전 꽃을 다루는 그래픽 도구 세 가지를 제작했습니다. 영상에서 입력과 초기 실패, 포스터·패스·웹에 적용한 결과를 보여줍니다.",
    impact: "반복 제작할 브랜드 효과 하나를 골라 입력 이미지와 조절할 값, 적용 매체를 정하고 도구를 만든 뒤 같은 소스로 포스터와 작은 디지털 화면을 시험합니다. 디자이너는 효과를 바꿔도 승인한 색과 실루엣이 유지되는지, 작은 화면에서 텍스트와 그래픽이 서로 가리지 않는지 확인합니다.",
    tags: ["#ClaudeOpus", "#브랜드시스템", "#그래픽도구", "#프로토타이핑"]
  },
  {
    kind: "리서치·업계 동향", title: "VideoGEAR — 영상 모델이 연속 편집 지시를 지키는지 검증", category: "AI 디자인 뉴스", source: "VideoGEAR 저자 · arXiv", publishedAt: "2026-12-24", collectedAt: "2026-12-30",
    url: "https://arxiv.org/abs/2612.41416", thumbnail: "https://arxiv.org/html/2612.41416v1/fig1_overview.png",
    summary: "VideoGEAR 사전 공개 논문은 영상 생성·편집 모델이 반복·되돌리기·순서 변경 등 여섯 종류의 지시 관계를 지키는지 평가했습니다. 공개 모델 10종을 조사했으며, 사람이 채점한 가중 표본에서 지시 관계를 충족한 비율은 10.8%였습니다.",
    impact: "영상 편집 모델을 도입할 때는 배경 교체와 색상 변경처럼 실제 작업에서 이어지는 지시를 같은 원본으로 시험합니다. 편집자는 단계마다 결과를 저장하고, 순서를 바꾼 버전에서 이전 수정과 보존 대상이 유지되는지 프레임별로 대조합니다.",
    tags: ["#영상편집", "#벤치마크", "#지시이행", "#편집검수"]
  },
  {
    kind: "실무 사례", title: "Tokyo Night — 채팅에서 연출하고 Houdini와 Unreal로 12개 샷 제작", category: "AI 디자인 뉴스", source: "Higgsfield · VANSY", publishedAt: "2026-12-22", collectedAt: "2026-12-30",
    url: "https://higgsfield.ai/guides/tokyo-night", thumbnail: "https://static.higgsfield.ai/mcp/guides/20261222/case-study-covers-v5/tokyo-night.webp",
    summary: "VANSY가 기존 차량·거리 에셋으로 22초짜리 CGI 추격 장면을 만들었습니다. Codex의 GPT-Ada가 Houdini에서 차량과 충돌 효과를 움직였고, 제작팀은 Unreal Engine에서 4K·24fps로 렌더링했습니다. 공식 제작기는 12개 샷 중 3개의 제작 과정과 최종본·클레이 렌더 비교를 공개했습니다.",
    impact: "CG 프리비주얼은 샷마다 카메라 경로와 피사체 동작을 지정하고 중립 재질 렌더로 먼저 검수한 뒤 재질·조명·합성을 마무리합니다. 감독은 차량이 지면에 닿는지와 컷 간 이동 방향을 확인하고, 수정된 샷만 다시 렌더링해 연결부를 검수합니다.",
    tags: ["#Codex", "#Houdini", "#UnrealEngine", "#프리비주얼"]
  },
  {
    kind: "실무 사례", title: "CEMI Media — 51개 샷의 시작 프레임을 승인해 단편 제작", category: "AI 디자인 뉴스", source: "CEMI Media", publishedAt: "2026-12-23", collectedAt: "2026-12-29",
    url: "https://cemi.media/natividad-2026/", thumbnail: "https://site-media.cemi.media/portfolio/natividad-2026/nat-l02b-tierra-hilada.e29f6245f8.webp",
    summary: "CEMI Media가 Carlos Miranda Levy의 감독 아래 만든 단편 What Counts를 공개했습니다. 제작 기록에는 스토리보드, 시작 프레임 확정, 샷별 생성과 편집 단계가 담겨 있으며, 가로본 51개 샷 가운데 24개의 제작 클립을 공개했습니다.",
    impact: "캐릭터가 반복 등장하는 브랜드 단편은 장면별 스토리보드를 만든 뒤 각 샷의 첫 프레임을 승인하고 영상 제작으로 넘어갈 수 있습니다. 아트 디렉터는 인물 비례·의상·광원 방향이 컷 사이에서 이어지는지 확인하고, 편집자는 임시 편집본에서 시선과 동작이 자연스럽게 연결되는지 검수합니다.",
    tags: ["#스토리보드", "#캐릭터연속성", "#샷설계", "#생성영상"]
  },
  {
    kind: "리서치·업계 동향", title: "FrontierCutBench — 영상 편집 에이전트 13종을 제작 과제 225개로 비교", category: "AI 디자인 뉴스", source: "Einsia AI · Navers Lab", publishedAt: "2026-12-22", collectedAt: "2026-12-29",
    url: "https://www.prnewswire.com/news-releases/einsia-ai-unveils-frontiercutbench-revealing-the-capabilities-and-limitations-of-ai-agents-in-professional-video-editing-and-creation-302974146.html", thumbnail: "https://mmx.prnewswire.com/media/MS2057774/20261222085003EST_image_2.jpg?id=OA3142090&p=facebook",
    summary: "Einsia AI 연구진이 모션 그래픽 재현, 인터뷰 편집, 인물 분리 등을 포함한 9개 분야에서 에이전트 13종을 평가했습니다. 연구진의 종합 점수는 최고 56.82점이었고, 머리카락 같은 경계와 영상·오디오의 시간 정렬에서 오류가 보고됐습니다.",
    impact: "도입을 평가할 때는 기존 모션 그래픽을 재현하는 과제와 장시간 인터뷰를 편집하는 과제를 각각 시험합니다. 편집자는 결과 영상의 컷 전후 맥락과 입 모양·음성 동기를 대조하고, 전달된 프로젝트를 다시 열어 컷과 그래픽을 수정할 수 있는지 확인합니다.",
    tags: ["#영상편집", "#벤치마크", "#모션그래픽", "#편집핸드오프"]
  },
  {
    kind: "새 기능", title: "Meta Muse — 키프레임을 골라 영상 편집과 장면 연장", category: "AI 디자인 뉴스", source: "Meta", publishedAt: "2026-12-16", collectedAt: "2026-12-29",
    url: "https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/", thumbnail: "https://about.fb.com/wp-content/uploads/2026/12/Muse_Image2_Social-Share.png?w=1200",
    summary: "Meta가 Muse 앱에서 영상의 키프레임을 골라 자연어로 변경을 요청하고, 움직임·조명·오디오를 이어 클립을 연장하는 기능을 공개했습니다. Muse Video 2는 개별 클립을 최대 30초로 생성하며, 다음 장면에 이미지나 영상을 참조로 넣을 수 있습니다.",
    impact: "제품 영상의 조명을 수정할 때는 제품 윤곽과 라벨이 보이는 프레임을 고르고 조명 변경을 지시한 뒤, 수정본의 마지막 동작을 다음 컷으로 연장합니다. 편집자는 수정 지점 양쪽의 반사와 브랜드 색, 클립 연결부의 동작과 음향이 끊기지 않는지 확인합니다.",
    tags: ["#MetaMuse", "#키프레임", "#영상편집", "#장면연장"]
  },
  {
    kind: "제품 소식", title: "PixVerse V7 — 0.1초 단위로 컷과 동작을 지정하는 영상 모델", category: "AI 디자인 뉴스", source: "PixVerse", publishedAt: "2026-12-15", collectedAt: "2026-12-29",
    url: "https://pixverse.ai/en/blog/pixverse-unveils-v7", thumbnail: "https://media.pixverse.ai/asset/blog/pixverse-v7-press-cover.png?x-oss-process=style/cover-webp-large",
    summary: "PixVerse가 프롬프트에서 0.1초 단위 타임스탬프로 동작과 컷을 지정하는 V7을 웹·모바일 앱과 API에 출시했습니다. 이미지·영상·오디오를 함께 참조할 수 있고, 베타 모드에서 오디오가 포함된 연속 영상을 최대 60초까지 생성합니다.",
    impact: "광고 콘티에서 제품 공개와 마지막 문구가 등장할 시점을 표시하고, 승인된 패키지 이미지를 참조로 넣어 짧은 샷부터 시험합니다. 편집자는 실제 프레임에서 동작과 컷이 의도한 타이밍에 맞는지 확인하고, 아트 디렉터는 샷마다 라벨과 패키지 비례를 원본과 대조합니다.",
    tags: ["#PixVerse", "#타임스탬프", "#멀티레퍼런스", "#광고영상"]
  },
  {
    kind: "실무 사례", title: "Haiku × Wilco — 대본과 샷 설계로 72초 광고 제작", category: "AI 디자인 뉴스", source: "Haiku", publishedAt: "2026-12-11", collectedAt: "2026-12-29",
    url: "https://haikucontent.com/work/wilco/", thumbnail: "https://haikucontent.com/assets/img/obras/wilco-poster.jpg?v=20261215a",
    summary: "Haiku가 Wilco의 의뢰로 제작한 72초 광고를 공개했습니다. Adrián Vicén 감독은 제작 전 대본과 무드보드를 바탕으로 샷을 설계했습니다. 제작사 포트폴리오에서 완성 광고를 볼 수 있습니다.",
    impact: "긴 광고를 생성 영상으로 만들 때는 대본을 샷 목록으로 나누고 각 컷의 구도와 등장 요소를 정한 다음, 핵심 키프레임을 승인해 움직임 제작에 넘길 수 있습니다. 감독과 편집자는 초벌 편집에서 배경과 피사체가 컷 사이에 이어지는지, 각 샷이 대본에서 맡은 정보를 전달하는지 점검합니다.",
    tags: ["#브랜드필름", "#샷설계", "#무드보드", "#생성영상"]
  },
  {
    kind: "새 기능", title: "Meshy T3 Preview — 사각 면과 목표 면 수를 정해 3D 메시 생성", category: "AI 디자인 뉴스", source: "Meshy", publishedAt: "2026-12-09", collectedAt: "2026-12-29",
    url: "https://www.meshy.ai/blog/meshy-t3-preview", thumbnail: "https://cdn.meshy.ai/ti_w:3840,q:75/landing-assets/blog/meshy-t3-preview/t3-preview-bust-topology-v2.webp",
    summary: "Meshy가 Smart Topology에 T3 Preview를 추가했습니다. 이미지 한 장에서 사각 면 최대 1만 5천 개 또는 삼각 면 최대 3만 개를 목표로 메시를 생성합니다. 사각 면은 FBX로 내보낼 수 있으며 GLB가 필요하면 삼각 면을 선택합니다.",
    impact: "실시간 캐릭터 시안은 정면 레퍼런스와 면 수 예산을 정한 뒤 사각 메시를 생성해 FBX로 넘길 수 있습니다. 3D 담당자는 리깅 전에 얼굴과 관절의 에지 흐름을 확인하고, 어깨와 무릎을 굽혀 실루엣이 뭉개지거나 표면이 접히는 구간을 수정합니다.",
    tags: ["#Meshy", "#쿼드토폴로지", "#리깅", "#실시간3D"]
  },
  {
    kind: "실무 사례", title: "Meshy × Claude Code — 콘셉트 이미지에서 조립용 STL 6개로", category: "AI 디자인 뉴스", source: "Meshy", publishedAt: "2026-12-25", collectedAt: "2026-12-28",
    url: "https://www.meshy.ai/tutorials/3d-printed-book-nook", thumbnail: "https://cdn.meshy.ai/tutorials/3d-printed-book-nook/3d-printed-book-nook-parts-sizes.webp",
    summary: "Meshy 팀은 미니어처 골목의 콘셉트 이미지에서 벽 세 면의 3D 모델을 생성하고, Claude Code의 Opus 5.6으로 Blender에서 벽을 잘라 상자에 맞췄습니다. 팀은 조립용 STL 6개와 슬라이서 설정을 공개했으며 완성 모습은 렌더로 제시했습니다.",
    impact: "전시 모형을 만들 때는 바깥 치수와 조립 간격을 정하고, 정면 이미지에서 벽별 메시를 만든 뒤 Blender에서 접합부를 맞춥니다. 제작 담당자는 슬라이서에서 벽 두께와 지지대를 확인하고, 부품 한 개를 먼저 출력해 끼워 맞춘 뒤 전체 출력을 승인합니다.",
    tags: ["#ClaudeCode", "#Meshy", "#Blender", "#3D프린팅"]
  },
  {
    kind: "제품 소식", title: "Beeble Agent 베타 — 타임라인과 노드 합성을 한 프로젝트에서", category: "AI 디자인 뉴스", source: "Beeble", publishedAt: "2026-12-24", collectedAt: "2026-12-28",
    url: "https://www.youtube.com/watch?v=xMzacNAdguw", thumbnail: "https://i.ytimg.com/vi/xMzacNAdguw/hqdefault.jpg",
    summary: "Beeble이 촬영 소스로 작업하는 영상 제작용 Agent 베타를 소개했습니다. 에이전트가 타임라인을 편집하고 노드 기반 합성을 구성하며, 작업자는 생성된 합성을 직접 열어 조정할 수 있습니다.",
    impact: "브랜드 영상의 배경 교체나 조명 수정은 대표 숏 하나에 적용한 뒤 합성 노드와 타임라인을 열어 수정 가능 여부를 확인합니다. 편집자는 인접 숏과의 광원 방향, 피부 톤, 피사체 경계를 대조하고 원래 편집 환경에서 넘겨받은 결과를 검수합니다.",
    tags: ["#Beeble", "#영상편집", "#노드합성", "#후반제작"]
  },
  {
    kind: "새 기능", title: "Ideogram 4.6 Layerize — 완성 이미지에서 수정 가능한 텍스트와 오브젝트 분리", category: "AI 디자인 뉴스", source: "Ideogram", publishedAt: "2026-12-22", collectedAt: "2026-12-28",
    url: "https://ideogram.ai/models/ideogram-4.6-layerize/", thumbnail: "https://storage.googleapis.com/ideogram-static/website/images/ba16d402d8d0b906.jpeg",
    summary: "Ideogram이 앱과 API에 평면 이미지를 오브젝트·배경·텍스트 레이어로 나누는 Layerize를 추가했습니다. 가려진 배경을 추정해 채우고, API는 레이어 위치와 쌓임 순서를 반환합니다. 편집 가능한 텍스트는 옵션으로 요청할 수 있습니다.",
    impact: "편집 원본이 없는 광고를 현지화할 때는 제품과 라벨을 한 레이어로 묶고 헤드라인을 분리해 번역과 가격 수정에 씁니다. 디자이너가 원본과 재조합 결과를 겹쳐 글꼴·자간·로고와 배경 복원 경계를 확인한 뒤 채널별 크기로 확장합니다.",
    tags: ["#Ideogram", "#레이어분리", "#광고디자인", "#현지화"]
  },
  {
    kind: "새 기능", title: "Runway CLI — 같은 브리프로 모델별 영상 초안 비교", category: "AI 디자인 뉴스", source: "Runway", publishedAt: "2026-12-21", collectedAt: "2026-12-28",
    url: "https://dev.runway.com/cli", thumbnail: "https://d3phaj0sisr2ct.cloudfront.net/devportal/playground-examples/landing-cli-hero-lantern-poster.jpeg",
    summary: "Runway가 기존 Dev API에 연결하는 터미널용 CLI를 Apache 2.0으로 공개했습니다. v0.1.0과 v0.1.1이 같은 날 공개됐습니다. 텍스트와 로컬 미디어를 입력으로 이미지·영상 등을 생성하고 결과 파일을 저장할 수 있으며, 생성에는 Dev 계정 크레딧이 듭니다.",
    impact: "Node.js 20 이상에서 npm으로 @runwayml/cli를 설치하고 runway models list로 가격과 지원 옵션을 확인합니다. 같은 텍스트 브리프로 runway generate text-to-video를 실행해 모델별 짧은 클립을 만든 뒤, 담당자가 제품 형태·카메라 동선·초당 비용을 비교해 본 제작에 쓸 모델을 고릅니다.",
    tags: ["#Runway", "#CLI", "#프리비주얼", "#모델비교"]
  },
  {
    kind: "리서치·업계 동향", title: "World Labs Martel — 이미지 한 장을 탐색 가능한 3D 환경으로", category: "AI 디자인 뉴스", source: "World Labs", publishedAt: "2026-12-21", collectedAt: "2026-12-28",
    url: "https://worldlabs.ai/blog/martel", thumbnail: "https://wlt-ai-cdn.art/martel/assets/worlds/261215/previews-261220/01-castle.jpg",
    summary: "World Labs가 이미지 한 장에서 공간의 형상을 만든 뒤 외관을 입히는 Martel 연구를 공개했습니다. 결과는 3D 가우시안 스플랫 또는 텍스처 메시로 표현되며, 발표는 10m 블록과 평면도에서 장면을 수정하는 데모를 보여 줍니다.",
    impact: "게임과 전시의 공간 시안을 평가할 때는 입구에서 목표 지점까지 시점을 옮기며 원본에 가려진 면이 어떻게 생성됐는지 확인합니다. 아트 디렉터는 공간 스케일과 동선을, 3D 담당자는 메시 경계와 접합부를 검토해 후속 모델링 범위를 정할 수 있습니다.",
    tags: ["#WorldLabs", "#Martel", "#3D환경", "#공간디자인"]
  },
  {
    kind: "실무 사례", title: "Cream Productions × Krea — 실사 배우와 생성 배경으로 시대극 제작", category: "AI 디자인 뉴스", source: "Krea", publishedAt: "2026-12-01", collectedAt: "2026-12-28",
    url: "https://www.krea.ai/blog/cream-productions-mayflower", thumbnail: "https://s.krea.ai/case-studies/cream-mayflower-cover-2.webp",
    summary: "Cream Productions와 Dark Half는 다큐드라마 Mayflower에서 실제 배우를 촬영하고 바다·선박·계절 배경을 생성해 합성했습니다. Krea는 생성 VFX 적용 분량을 46분으로 소개했으며, 제작진은 선박의 3D 모델로 카메라 각도와 배경을 설계했습니다.",
    impact: "제품 필름이나 시대물에서 실사와 생성 배경을 합칠 때는 간단한 3D 모형으로 카메라와 광원을 먼저 고정하고, 배우 동선이 포함된 대표 숏으로 합성을 검증합니다. 감독과 합성 담당자는 컷마다 조명 방향과 접촉 그림자, 장소나 시대를 설명하는 소품의 정확성을 확인합니다.",
    tags: ["#Krea", "#생성VFX", "#실사합성", "#아트디렉션"]
  },
  {
    kind: "새 기능", title: "Krea MCP — 클라우드 Blender에서 편집 가능한 3D 장면 렌더링", category: "AI 디자인 뉴스", source: "Krea", publishedAt: "2026-12-24", collectedAt: "2026-12-27",
    url: "https://www.krea.ai/features/gpus", thumbnail: "https://www.krea.ai/_app/ccbe3ba9dd701f81/immutable/assets/hero-city.1ZBDZNq-.webp",
    summary: "Krea MCP가 Claude와 ChatGPT에서 Blender가 설치된 클라우드 GPU를 사용할 수 있게 했습니다. 에이전트는 장면 설명을 받아 정지 이미지나 루프를 렌더링하고 Blender 프로젝트와 스크립트를 저장할 수 있습니다. GPU 사용량은 Krea의 컴퓨트 단위로 과금됩니다.",
    impact: "제품 CGI나 모션 시안은 치수·재질·카메라를 지정하고 GPU 비용 상한을 승인한 뒤 저해상도 초안을 비교합니다. 디자이너가 실제 제품 비례와 반사, 루프 접합부를 검수한 뒤 최종 렌더링을 요청하고, 전달받은 Blender 파일을 열어 조명과 카메라를 수정할 수 있는지 확인합니다.",
    tags: ["#Krea", "#Claude", "#Blender", "#3D렌더링"]
  },
  {
    kind: "리서치·업계 동향", title: "OpenAI Animating worlds — 카메라와 조명을 다시 편집할 수 있는 3D 애니메이션", category: "AI 디자인 뉴스", source: "OpenAI", publishedAt: "2026-12-23", collectedAt: "2026-12-27",
    url: "https://openai.com/index/animating-worlds/", thumbnail: "https://images.ctfassets.net/kftzwdyauwt9/4fkgI8MlzFFryqVQCCAc1A/af99f0ac925586101e0e5c5b899cbf85/animating-worlds-social.jpg?w=1600&h=900&fit=fill",
    summary: "OpenAI가 GPT-Ada로 캐릭터·환경·카메라를 구성한 편집형 3D 애니메이션 연구를 공개했습니다. 갤러리에서 렌더와 메시를 비교할 수 있으며, 모델 조기 접근은 Voyager 프로그램의 일부 기업과 연구 조직에 제공됩니다.",
    impact: "프리비주얼 도구를 비교할 때 승인된 장면에서 조명이나 표정 타이밍 하나만 수정해 보고 다른 자산과 카메라가 유지되는지 확인할 수 있습니다. 제작 담당자는 메시의 편집 가능성, 샷 간 캐릭터 일관성, 기존 3D 제작 환경에서 장면을 다시 열고 렌더링할 수 있는지 검수합니다.",
    tags: ["#OpenAI", "#Voyager", "#3D애니메이션", "#프리비주얼"]
  },
  {
    kind: "실무 사례", title: "Snig × Ventoxx — 기존 제품 사진을 재가공해 B2B 제품 페이지에 적용", category: "UI·UX 뉴스", source: "Snig", publishedAt: "2026-12-22", collectedAt: "2026-12-27",
    url: "https://www.snig.digital/projects/ventoxx", thumbnail: "https://cdn.prod.website-files.com/678ac91180cc75d55ee6d213/6b26ca27b480f642f61e3473_6b26c9ad157f4dcbb55b7943_ventoxx-home-cover.webp",
    summary: "Snig가 환기 장비 업체 Ventoxx의 기존 제품 사진을 AI로 재가공해 B2B 사이트에 적용했습니다. 고객은 최종 문구가 담긴 코드 프로토타입에서 전체 페이지를 검토했고, 제작팀은 UI 키트와 호버·모션 명세를 준비한 뒤 WordPress 구현을 디자인과 대조했습니다.",
    impact: "촬영 없이 제품 페이지를 리뉴얼할 때는 실제 사진과 사양서를 기준으로 재가공 범위를 정하고, 제품 카드와 상세 화면에서 같은 모델로 인식되는지 확인합니다. 담당자가 원본과 흡배기구·조작부·색상을 대조하고, 배포 전 문서 팝업과 파트너 문의 동작을 모바일과 키보드로 점검합니다.",
    tags: ["#제품사진", "#B2B웹디자인", "#프로토타입", "#개발핸드오프"]
  },
  {
    kind: "제품 소식", title: "Luma Build 베타 — 제작 보드에서 프리비주얼 도구를 만들고 공유", category: "AI 디자인 뉴스", source: "Luma", publishedAt: "2026-12-21", collectedAt: "2026-12-27",
    url: "https://lumalabs.ai/news/introducing-luma-build", thumbnail: "https://static.cdn-luma.com/files/sanity/09525937-0074-435b-a9c7-b4503b1bf0b8.jpg",
    summary: "Luma가 제작 캔버스 안에서 도구를 찾아 쓰거나 복제·수정하고, 자연어로 새 도구를 만들어 공유하는 Luma Build를 순차 공개했습니다. 초기 도구에는 Dream Lab의 3D 프리비주얼 편집기 Blockout Buddy와 Motion Studio가 포함되며 앱 생성과 실행에는 Luma 크레딧이 듭니다.",
    impact: "캠페인 프리비주얼에서는 기존 도구로 카메라와 배우 배치를 한 샷에 시험한 뒤, 반복에 필요한 조작만 남긴 버전을 만들어 팀과 공유할 수 있습니다. 담당자는 입력 에셋과 결과물의 보드 복귀, 수정본의 재현성, 팀별 접근 권한과 크레딧 소모를 확인합니다.",
    tags: ["#LumaBuild", "#프리비주얼", "#노코드", "#영상제작"]
  },
  {
    kind: "실무 사례", title: "Glassy Films × TotalEnergies — 브랜드 캐릭터 비례를 정하고 4K 광고로 제작", category: "AI 디자인 뉴스", source: "Glassy Films", publishedAt: "2026-12-04", collectedAt: "2026-12-27",
    url: "https://glassyfilms.com/projects/totalenergies-navidad-2026/", thumbnail: "https://glassyfilms.com/web/wp-content/uploads/2026/12/totalenergies-navidad-sonia-ramirez-15-1920x1080.webp",
    summary: "Glassy Films가 TotalEnergies의 크리스마스 광고를 손으로 그린 스토리보드에서 시작해 생성형 AI로 제작했습니다. 브랜드 가이드 기반 캐릭터 시트와 배역별 크기 비교표를 만든 뒤 저해상도 초안을 검토하고, 선택한 샷을 4K로 제작했습니다. 공식 사례는 스토리보드에서 최종 프레임까지의 비교를 공개합니다.",
    impact: "브랜드 캐릭터 영상은 스토리보드 승인, 캐릭터 시트와 크기 비교표 확정, 저해상도 샷 검토, 최종 렌더링 순으로 진행할 수 있습니다. 아트디렉터는 컷마다 털 색과 몸 비례가 브랜드 가이드에 맞는지, 세로·4:5 버전에서도 인물 관계와 소품이 읽히는지 검수합니다.",
    tags: ["#브랜드캐릭터", "#스토리보드", "#캠페인영상", "#생성형AI"]
  },
  {
    kind: "새 기능", title: "Photoroom Video Ad Maker — 제품 사진과 템플릿으로 Muse 2 광고 제작", category: "AI 디자인 뉴스", source: "Photoroom", publishedAt: "2026-12-22", collectedAt: "2026-12-25",
    url: "https://www.photoroom.com/inside-photoroom/muse-2-video-ad-maker", thumbnail: "https://storyblok-cdn.photoroom.com/f/191576/1200x630/d45bc3cf75/muse2-share-1200x630.jpg/m/1200x0/filters:format(jpeg):quality(80):no_upscale()",
    summary: "Photoroom이 Video Ad Maker에 Meta의 Muse 2를 추가했습니다. 제품 사진이나 광고 템플릿을 바탕으로 영상과 음성을 함께 생성하며, 입력창에서 형식·길이·인물·오디오·언어를 설정할 수 있습니다. 12월 22일부터 웹에 순차 적용되며 모바일 앱 지원은 추후 예정입니다.",
    impact: "숏폼 광고는 승인된 제품 사진과 제품 사용 장면을 정한 뒤, 채널별 길이와 언어로 시안을 뽑아 비교할 수 있습니다. 게시 전 담당자가 첫 프레임과 클로즈업의 라벨·색·비례를 원본과 대조하고, 손의 제품 사용 동작과 음성·자막의 광고 문구를 검수합니다.",
    tags: ["#Photoroom", "#Muse2", "#숏폼광고", "#제품사진"]
  },
  {
    kind: "제품 소식", title: "Higgsfield Anime Studio — 대본과 캐릭터 설정을 장면 제작에 연결", category: "AI 디자인 뉴스", source: "Higgsfield", publishedAt: "2026-12-19", collectedAt: "2026-12-25",
    url: "https://higgsfield.ai/blog/meet-higgsfield-anime-studio", thumbnail: "https://higgsfield.ai/cdn-cgi/image/fit=scale-down,format=jpeg,onerror=redirect,width=1200,quality=85/https://cdn.sanity.io/images/s479xw3z/production/6183ee2a1d4c987704ca1d12a94e2708184f7396-5760x3240.jpg",
    summary: "Higgsfield가 대본·만화·아이디어로 3~45초 애니메이션 장면을 만드는 Anime Studio를 출시했습니다. 프로젝트에서 대본을 에피소드와 장면으로 나누고 캐릭터·장소·소품을 저장해 재사용할 수 있습니다. 소리가 포함된 480p 또는 1080p 영상을 출력하며 유료 요금제에서 제공합니다.",
    impact: "캐릭터 캠페인은 대본을 장면별로 나누고 캐릭터의 기본 외형과 의상 변형을 먼저 승인한 뒤, 자산을 재사용해 480p 시안에서 컷 연결을 검토하고 확정 장면을 1080p로 제작할 수 있습니다. 아트 디렉터가 장면 사이의 실루엣·색·소품 일관성과 참조 이미지 권리를 확인하고, 편집자가 대사 타이밍과 자막을 검수합니다.",
    tags: ["#Higgsfield", "#AnimeStudio", "#캐릭터디자인", "#스토리보드"]
  },
  {
    kind: "새 기능", title: "ChatGPT Voice — GPT-Live-1.2로 카메라와 공유 화면을 실시간 대화에 연결", category: "UI·UX 뉴스", source: "OpenAI", publishedAt: "2026-12-18", collectedAt: "2026-12-25",
    url: "https://openai.com/index/introducing-gpt-live-1-2/", thumbnail: "https://images.ctfassets.net/kftzwdyauwt9/6ovMGFKAgBbIuf1Mm3ScD0/1df26d1f3c8dad304b3451ec3dee6e3f/chatgpt-voice-cup-social.png?w=1600&h=900&fit=fill",
    summary: "OpenAI가 GPT-Live-1.2에 실시간 양방향 영상을 추가했습니다. ChatGPT의 Plus·Pro·Business·Enterprise 사용자는 iOS·Android 음성 대화에서 카메라 영상이나 공유 화면을 보여주고 즉시 안내받을 수 있습니다. API에서는 응답을 시작하는 적극성을 조정할 수 있습니다.",
    impact: "음성 온보딩은 카메라·화면 공유 권한 요청부터 현재 화면 안내, 사용자의 끼어들기, 공유 종료까지를 한 흐름으로 프로토타이핑할 수 있습니다. 디자인 검수에서는 화면 전환 뒤 오래된 안내가 이어지는지, 사용자가 발화를 취소하고 공유를 종료할 수 있는지, 공유 상태를 보조 기술로도 확인할 수 있는지 점검합니다.",
    tags: ["#OpenAI", "#GPTLive", "#음성UX", "#화면공유"]
  },
  {
    kind: "실무 사례", title: "Framestore — 생성형 AI로 기초 형상을 만들고 캐릭터 연기는 수작업으로", category: "AI 디자인 뉴스", source: "Framestore", publishedAt: "2026-12-15", collectedAt: "2026-12-25",
    url: "https://www.framestore.com/work/spare-thought-santa", thumbnail: "https://www.framestore.com/sites/default/files/styles/full_width_688_x_variable_height/public/2026-12/Santa_sitting_2026_Youtube_thumbnail.jpg?itok=xFKuVAPU",
    summary: "Framestore 디자인 스튜디오는 단편 Spare a Thought for Santa에서 생성형 AI로 산타의 기초 지오메트리와 배경을 만들었습니다. 아티스트가 캐릭터 형상을 다듬고 직접 리깅과 애니메이션을 맡았으며, 배경은 콘셉트 드로잉을 바탕으로 생성해 최종 합성했습니다. 제작 페이지에 완성본과 비하인드가 공개돼 있습니다.",
    impact: "캐릭터 영상은 콘셉트 드로잉 승인 후 기초 형상과 배경 생성을 병렬로 진행하고, 캐릭터는 리깅과 연기 테스트를 거쳐 합성팀에 넘길 수 있습니다. 모델러는 관절과 얼굴의 변형을 확인하고, 아트 디렉터는 장면마다 실루엣·광원 방향·배경 원근이 이어지는지 검수합니다.",
    tags: ["#Framestore", "#캐릭터애니메이션", "#합성", "#VFX"]
  },
  {
    kind: "실무 사례", title: "Brand Atelier × Designplus — 생성형 캠페인 영상에서 상품 탐색까지", category: "UI·UX 뉴스", source: "Brand Atelier", publishedAt: "2026-12-12", collectedAt: "2026-12-25",
    url: "https://www.brandatelier.studio/portfolio/designplus-christmas-immersive-campaign", thumbnail: "https://www.brandatelier.studio/projects/designplus-christmas/web-experience/wardrobe-portal-still-800.webp",
    summary: "Brand Atelier가 가구 브랜드 Designplus를 위해 생성형 AI로 만든 70초 세로 영상, 데스크톱·모바일 랜딩 페이지, 일별 캠페인 소재를 제작했습니다. 랜딩 페이지는 영상 속 옷장 장면에서 시작해 스크롤에 따라 가구 7종의 이름·규격·구매 링크를 보여줍니다. 사례 원문에 실제 화면과 흐름이 공개돼 있습니다.",
    impact: "브랜드 캠페인은 대표 장면에 등장할 상품을 먼저 확정하고, 영상과 첫 화면에서 같은 시각 요소를 써서 상품 탐색으로 연결할 수 있습니다. 디자이너는 생성 장면의 가구 비례와 마감이 실제 상품과 일치하는지 확인하고, 모바일 스크롤·동작 줄이기 설정에서도 규격과 구매 링크에 접근할 수 있는지 검수합니다.",
    tags: ["#BrandAtelier", "#브랜드캠페인", "#스크롤인터랙션", "#이커머스UX"]
  },
  {
    kind: "리서치·업계 동향", title: "Photoroom 이미지 평가 — 상품 사진의 디테일 보존을 모델별로 비교", category: "AI 디자인 뉴스", source: "Photoroom", publishedAt: "2026-12-01", collectedAt: "2026-12-25",
    url: "https://www.photoroom.com/blog/which-ai-image-model-makes-the-least-ai-slop", thumbnail: "https://storyblok-cdn.photoroom.com/f/191576/1440x957/430206b866/01_fig_human_models.png",
    summary: "Photoroom은 6개 공급사의 이미지 모델 15종을 비교하고 복잡한 상품의 원본 디테일 보존을 평가했습니다. 자체 평가기에서 Seedream 5.0 Pro (fast)의 보존 통과율은 42.9%, GPT-Image-2.5 Sunburst는 38.8%였습니다. 별도 검수 표본에서 평가기와 사람의 이미지별 판정은 59% 일치했습니다.",
    impact: "이커머스 이미지 제작에서는 로고·버클·단추·인쇄 문구처럼 구매에 영향을 주는 항목을 검수표로 정하고, 모델별 결과를 같은 원본과 대조합니다. 통과율은 공급사가 고른 난도 높은 표본과 자체 평가기에 따른 수치이므로, 운영 기준은 자사 상품군으로 재검증하고 담당자가 최종 이미지를 승인합니다.",
    tags: ["#Photoroom", "#제품이미지", "#AI평가", "#이커머스"]
  },
  {
    kind: "제품 소식", title: "Claude 3D Builds 베타 — 대화에서 편집 가능한 물체 모델과 제작 파일까지", category: "AI 디자인 뉴스", source: "Anthropic", publishedAt: "2026-12-21", collectedAt: "2026-12-24",
    url: "https://claude.com/resources/articles/claude-3d-builds", thumbnail: "https://assets.claude.com/5f8e43799282d455ccef48b076d757967e30734d.png",
    summary: "Anthropic이 Claude Pro·Max·Ultra에 새 아티팩트 유형인 3D Builds를 베타로 공개했습니다. 텍스트·사진·스케치·CAD 파일로 물체를 설계하고, 캔버스에서 치수와 사양을 수정하며, 동작·응력을 시뮬레이션한 뒤 3D 프린팅이나 추가 CAD 편집용 파일을 내보낼 수 있습니다.", impact: "제품 디자인에서는 사용 환경·실측 치수·제작 방식 입력 → 분해도에서 부품 간섭 확인 → 시뮬레이션으로 수정 후보 선별 → CAD에서 치수·공차 확인 → 실물 시제품 시험 순으로 적용할 수 있습니다. 디자이너와 제작 담당자는 조립 순서, 소재와 가공 공차를 확인하고 하중이 걸리는 부분은 실물에서 검증합니다.", tags: ["#Claude", "#3DBuilds", "#제품디자인", "#프로토타이핑"]
  },
  {
    kind: "새 기능", title: "Tripo H3.5 — 텍스트·다중 이미지에서 지오메트리 밀도를 선택해 3D 메시 생성", category: "AI 디자인 뉴스", source: "Tripo Developers", publishedAt: "2026-12-21", collectedAt: "2026-12-24",
    url: "https://developers.tripo3d.ai/en/blog/h35-official-release", thumbnail: "https://developers.tripo3d.ai/assets/images/developer/notices/h35-official-release/cover-en.webp",
    summary: "Tripo가 H3.5를 정식 공개했습니다. Tripo API에서 텍스트·단일 이미지·다중 시점 이미지로 3D 메시를 만들고 지오메트리 옵션에 따라 삼각형 면 수를 표준 최대 200만, 상세 최대 500만까지 설정할 수 있습니다. Runway Dev에도 같은 날 추가됐습니다.", impact: "브랜드용 제품 목업은 정면·측면·후면 레퍼런스 정리 → 표준 메시로 실루엣 검토 → 디테일이 필요한 모델만 상세 옵션 적용 → 납품 환경에 맞춰 리토폴로지 순으로 작업할 수 있습니다. 아티스트는 실제 제품과 비례·모서리·이음부를 대조하고, 가려진 면의 추정 형상과 메시 경량화 뒤의 외형 변화를 검수합니다.", tags: ["#Tripo", "#RunwayDev", "#3D메시", "#제품목업"]
  },
  {
    kind: "실무 사례", title: "CRITTERZ — 영화의 콘셉트 아트와 모션을 Unreal Engine 게임으로 확장", category: "AI 디자인 뉴스", source: "OpenAI", publishedAt: "2026-12-21", collectedAt: "2026-12-24",
    url: "https://openai.com/index/next-generation-game-development/", thumbnail: "https://images.ctfassets.net/kftzwdyauwt9/1ywJwFJ3cXyiyMXx7CQX0P/1fc493e973a231e095bcb7a2d81a6107/96420aeeab47b267ac7b63c22605582c.jpg?fm=webp&q=50&w=3840",
    summary: "OpenAI와 Native Foreign·Amersia가 영화 영상과 2D 콘셉트 아트를 GPT-Ada에 제공해 CRITTERZ의 캐릭터·섬·애니메이션을 Unreal Engine 게임으로 재구성했습니다. Codex로 만든 Character Studio에서 아티스트가 눈썹·눈꺼풀·입을 따로 조정했으며, 실행 가능한 게임을 연구 프리뷰로 공개했습니다.", impact: "영상 IP를 인터랙티브 콘텐츠로 확장할 때는 승인된 콘셉트 아트와 동작 표본 정리 → 캐릭터·환경 초안 제작 → 조작 가능한 짧은 구간에서 이동·표정 시험 → 아트 디렉션 검수 순으로 진행할 수 있습니다. 아티스트와 개발자는 원작 실루엣과 동작 타이밍, 새 시점에서 본 재질과 충돌, 대상 기기 프레임률을 확인합니다.", tags: ["#OpenAI", "#UnrealEngine", "#게임프로토타입", "#캐릭터애니메이션"]
  },
  {
    kind: "리서치·업계 동향", title: "Canva Devloop Evals — 생성 디자인·영상의 변경 효과를 사람 평가와 비교", category: "AI 디자인 뉴스", source: "Canva Research", publishedAt: "2026-12-21", collectedAt: "2026-12-24",
    url: "https://www.canva.com/newsroom/news/automatic-ai-evaluation-devloop-evals/", thumbnail: "https://content-management-files.canva.com/744d3f6c-3957-40f8-a72c-2166a4091c67/9.png",
    summary: "Canva Research가 디자인 생성에서 출발해 30개 이상 팀과 11종의 입력·출력 유형을 지원하는 사내 평가 라이브러리 Devloop Evals를 소개했습니다. 이미지→영상 실험에서 자동 채점은 사람이 선호한 영상에 대체로 더 높은 점수를 줬지만, 절대 점수와 평가 항목별 일치도에는 차이가 있었습니다.", impact: "생성 디자인 모델을 바꿀 때는 같은 입력 세트에서 한 번에 하나의 변경을 비교하고, 색 대비·브랜드 색 유지·영상 움직임처럼 검수 항목을 따로 채점할 수 있습니다. 디자이너는 자동 평가와 사람 판단이 갈리는 사례를 직접 보고, 평가 기준·채점 프롬프트·모델 설정의 버전을 함께 고정한 뒤 배포 여부를 판단합니다.", tags: ["#CanvaResearch", "#생성디자인", "#품질평가", "#디자이너검수"]
  },
  {
    kind: "새 기능", title: "Webflow MCP — 접근성·SEO 감사와 백업, 게시 권한 분리", category: "UI·UX 뉴스", source: "Webflow", publishedAt: "2026-12-17", collectedAt: "2026-12-24",
    url: "https://webflow.com/updates/mcp-backup-restore-audits", thumbnail: "https://cdn.prod.website-files.com/687e8d1b96312cc631cafec7/6b2286a12297d0ef8c0dda42_MCP%202.4_1200px.png",
    summary: "Webflow가 MCP 서버에서 사이트 백업·복구, Audit 패널의 접근성·SEO 검사, 컴포넌트 슬롯의 기본 콘텐츠 관리를 지원합니다. 게시와 복구는 각각 별도 도구로 제어하며, 읽기 전용 클라이언트도 사이트·페이지·폼 정보를 조회할 수 있습니다.", impact: "웹 릴리스에서는 읽기 권한으로 대체 텍스트·제목 위계·메타데이터 감사 → 승인된 변경 전 백업 → 스테이징에서 수정 전후 비교 → 담당자 승인 후 게시 순서로 운영할 수 있습니다. 디자이너는 키보드 흐름, 스크린리더 읽기 순서, 대체 텍스트의 의미를 실제 페이지에서 확인합니다.", tags: ["#Webflow", "#MCP", "#접근성감사", "#웹게시"]
  },
  {
    kind: "실무 사례", title: "Lexus × AKQA — CG로 차량 형상을 제어한 4K 겨울 캠페인", category: "디자인 일반", source: "AKQA", publishedAt: "2026-12-15", collectedAt: "2026-12-24",
    url: "https://www.akqa.com/news/lexus-launches-4k-ai-winter-film-space-to-see-created-with-akqas-virtual-studio/", thumbnail: "https://images.ctfassets.net/feazk3r7m969/6VnQP3pkVXOeXyjOLurQWe/870e7b20fdddc7687418ade73257353b/20261202_Virtual_Studio_Lexus_TZ_Winter_01_16-9.webp?fm=webp&q=70&w=3840",
    summary: "AKQA Virtual Studio가 CG와 ControlNet을 결합해 Lexus TZ의 겨울 캠페인 Space to See를 4K로 제작했습니다. 공식 원문에 캠페인 장면과 스토리보드·차량 3D 검수·생성·리터칭·편집 과정이 공개됐고, 유럽 TV·디지털·전시장 화면을 대상으로 제작했습니다.", impact: "브랜드 영상은 스토리보드에서 차량 식별 각도를 고정 → 승인된 3D 형상을 참조로 컷 생성 → 리터칭·색보정 → 매체별 프레이밍 확인 순으로 제작할 수 있습니다. 아트 디렉터와 브랜드 담당자는 프레임마다 차체 비례·램프·실내 배치, 컷 사이 조명 연속성, TV와 전시장 화면의 안전 영역을 검수합니다.", tags: ["#AKQA", "#Lexus", "#AI영상", "#브랜드캠페인"]
  },
  {
    kind: "새 기능", title: "ChatGPT Intelligent UI — 질문마다 네이티브 인터페이스를 생성하는 응답 시스템", category: "UI·UX 뉴스", source: "OpenAI", publishedAt: "2026-12-18", collectedAt: "2026-12-23",
    url: "https://openai.com/index/how-we-built-intelligent-ui/", thumbnail: "https://cdn.openai.com/gpt-6/intelligent-ui/watch-sunset-0d4ab09c35b5/36.jpg",
    summary: "OpenAI가 ChatGPT 답변을 Markdown·JavaScript·JSX 기반 프로그램으로 컴파일해 비교·다이어그램·퀴즈·슬라이더 등 질문에 맞는 상호작용 UI로 렌더링하는 Intelligent UI를 공개했습니다. 서버 컴파일러·클라이언트 런타임·플랫폼별 네이티브 렌더러를 분리하고 모델 작성 코드는 샌드박스에서 실행합니다.", impact: "생성형 UI는 사용자 의도·핵심 행동 정의→텍스트·비교·조정·시각화 중 최소 형식 선택→디자인 시스템 기본값 적용→스트리밍 중 상태 보존→실제 기기 검수 순으로 설계할 수 있습니다. 사람은 정보 위계·읽기 순서·키보드·명도 대비·오류 복구·로딩 상태, 플랫폼별 네이티브 동작과 모델 작성 코드의 외부 전송·권한 경계를 승인해야 합니다.", tags: ["#ChatGPT", "#IntelligentUI", "#생성형UI", "#HumanAI"]
  },
  {
    kind: "실무 사례", title: "Imagine Documentaries — 아카이브 복원·프리비주얼을 진실성 검수와 함께", category: "AI 디자인 뉴스", source: "Runway", publishedAt: "2026-12-18", collectedAt: "2026-12-23",
    url: "https://runway.com/news/customers/imagine-documentaries", thumbnail: "https://d3phaj0sisr2ct.cloudfront.net/site/images/sanity/2026/12/imagine-docu-case-study-1920x1080-9a7a905e-c5a7-48dd-92d0-6abdedb48e5d.png",
    summary: "Imagine Documentaries가 실제 촬영 전 Seedance로 스타일·무드·카메라 커버리지를 프리비주얼하고, Runway로 저해상도 아카이브의 해상도·화면비·노이즈·슬로모션을 보정하는 작업을 공개했습니다. 교회 출입 다큐멘터리에서 사진 애니메이션을 실험했지만 최종 편집에는 쓰지 않았고, 최종본에 생성 도구를 쓸 때는 화면에 공개한다고 밝혔습니다.", impact: "다큐멘터리·브랜드 영상은 아카이브 권리·사실 범위 확인→고해상도 스캔 우선→AI 복원·프리비주얼 보조→원본과 프레임 단위 비교→감독·편집·법무 승인→최종 사용 공개 순으로 운영해야 합니다. 사람은 복원이 인물·장소·시점의 기록을 신설하지 않는지, 4:3 확장·느린 화면·로고 제거의 권리와 맥락, 생성 장면의 표시·출처·원본 보존을 최종 검수해야 합니다.", tags: ["#Runway", "#다큐멘터리", "#아카이브복원", "#프리비주얼"]
  },
  {
    kind: "새 기능", title: "Runway Seedance 2.6 — 4K·네이티브 오디오와 편집·연장을 한 영상 흐름으로", category: "AI 디자인 뉴스", source: "Runway", publishedAt: "2026-12-17", collectedAt: "2026-12-22",
    url: "https://runway.com/articles/how-to-use-seedance-2-6", thumbnail: "https://d3phaj0sisr2ct.cloudfront.net/site/images/sanity/2026/12/glass-flower-field-hero-4k-fe550776-d6ad-4292-9924-4549c87cf0b2.png",
    summary: "Runway가 Seedance 2.6과 빠른 초안용 Flash를 공개했습니다. 텍스트·시작/끝 프레임·기존 영상과 최대 30개 이미지, 10개 영상, 10개 오디오 참조로 4~30초 영상을 만들고, 네이티브 오디오·최대 4K 출력과 기존 클립의 부분 편집·연장을 지원합니다.", impact: "브랜드·콘텐츠 영상은 참조마다 인물·제품·장소·카메라 역할 지정→Flash 720p로 구도·타이밍 초안→5~8초 단위 행동·사운드 비트 검수→승인 장면만 2.6의 1080p·4K로 제작→잘못된 구간만 편집·연장하는 순서가 적합합니다. 사람은 제품·인물 일관성, 카메라 동선, 대사·효과음, 브랜드 색, 참조 권리와 최종 크롭·압축을 승인해야 합니다.", tags: ["#Runway", "#Seedance26", "#AI영상", "#콘텐츠워크플로"]
  },
  {
    kind: "제품 소식", title: "Framer 플러그인 — ChatGPT·Codex에서 사이트 생성부터 게시까지", category: "AI 디자인 뉴스", source: "Framer", publishedAt: "2026-12-18", collectedAt: "2026-12-21",
    url: "https://www.framer.com/blog/framer-chatgpt-plugin/", thumbnail: "https://framerusercontent.com/images/TFikm5TXRATkcUONBIru6YEocsE.png?height=900&width=1600",
    summary: "Framer가 ChatGPT와 Codex에서 새 사이트·랜딩 페이지를 만들고, 기존 프로젝트의 히어로·섹션·CMS를 수정하며, 대화 안의 라이브 미리보기에서 확인한 뒤 게시하는 공식 플러그인을 공개했습니다. 결과는 별도 내보내기가 아니라 기존 Framer 캔버스·컴포넌트·CMS·브레이크포인트에 남고 모든 요금제에서 사용할 수 있습니다.", impact: "웹 제작은 승인된 캠페인 브리프·브랜드 규칙 연결→대화에서 페이지·섹션 초안 생성→라이브 미리보기에서 수정 요청→Framer 캔버스에서 간격·타이포·컴포넌트·CMS 확인→게시 전 SEO·분석 설정 검수 순으로 운영할 수 있습니다. 사람은 연결 계정과 대상 사이트, 기존 컴포넌트 재사용, 반응형·키보드·명도 대비·카피·링크·게시 도메인을 최종 승인해야 하며 라이브 미리보기가 실제 기기와 콘텐츠 변형을 대체하지는 않습니다.", tags: ["#Framer", "#ChatGPT", "#Codex", "#AI웹제작"]
  },
  {
    kind: "실무 사례", title: "PerfectTed — 스케치·100개 시안에서 캠페인과 공급업체 도면까지", category: "AI 디자인 뉴스", source: "OpenAI", publishedAt: "2026-12-17", collectedAt: "2026-12-21",
    url: "https://openai.com/business/customer-stories/perfectted/", thumbnail: "https://images.ctfassets.net/kftzwdyauwt9/3kRSpMssDsj2roQwcMpnCp/6398dae8b98033ed84cfaf6a7ec747de/PerfectTed-SEO.png?w=1600&h=900&fit=fill",
    summary: "PerfectTed가 ChatGPT로 손 스케치를 공급업체용 기술 도면으로 발전시키고, 촬영 계획마다 최대 100개의 시각 목업을 만들며, 캠페인 기획·실행 기간을 수개월에서 수주로 줄인 과정을 공개했습니다. 음성 브리프에서 이벤트용 3D 프린트 무대의 이미지와 제작 파일을 만들었고, 조직 전체 자동화는 이벤트팀에 약 600시간을 돌려줬다고 밝혔습니다.", impact: "브랜드·콘텐츠 제작은 러프 스케치·음성 브리프→다수의 시각 방향 탐색→마케터·디자이너의 컨셉 선정→규격·소재·패키지·현지 시장 조건 보완→공급업체 도면·촬영안→샘플·인쇄·캠페인 승인 순으로 구성할 수 있습니다. 사람은 100개 목업 중 브랜드 차별성, 치수·구조·재질의 제작 가능성, 제품·패키지 표기, 이미지 권리와 국가별 카피를 검수해야 하며 수개월→수주는 회사 자체 관찰치로 분리해 해석해야 합니다.", tags: ["#OpenAI", "#브랜드캠페인", "#패키지디자인", "#시각목업"]
  },
  {
    kind: "실무 사례", title: "Mazda×OpenAI Astra — 자동차 형상·공력 시뮬레이션을 에이전트 반복으로", category: "AI 디자인 뉴스", source: "OpenAI", publishedAt: "2026-12-09", collectedAt: "2026-12-21",
    url: "https://openai.com/index/mazda-openai-automotive-design-astra/", thumbnail: "https://images.ctfassets.net/kftzwdyauwt9/1bnaBYCERiCxW37ZXdSIFr/77e342c3a6ef97573d2b02a24a586029/mazda-openai-automotive-design-astra-social.png?w=1600&h=900&fit=fill",
    summary: "Mazda와 OpenAI가 설계·시뮬레이션 지침을 Codex 스킬로 만들고 Astra가 Siemens NX 형상 수정, HyperMesh 메시 생성, 충돌·OpenFOAM 공력 시뮬레이션을 반복한 사례를 공개했습니다. 충돌 부품은 기준 형상보다 거의 두 배의 에너지를 흡수했고, 전면 패널은 약 24시간에 수십 개 안을 시험해 국부 압력 손실을 12.8% 낮췄지만 고정밀 전체 차량 검증에서는 총 항력이 증가했습니다.", impact: "산업·제품 디자인은 성능 목표·제약·시뮬레이션 절차를 스킬로 명시→에이전트가 형상·메시·해석 반복→시각화·보고서로 민감한 형태 요소 확인→디자이너가 브랜드 실루엣과 비례 조정→고정밀 전체 시스템 검증 순으로 적용할 수 있습니다. 사람은 스킬의 단위·경계조건·안전 한계, CAD 형상 건전성, 시뮬레이션 수렴과 전면 개선이 후면 유동을 악화시키는 상호작용, 최종 조형 품질을 승인해야 하며 부분 지표 개선을 완성차 성능으로 오해하면 안 됩니다.", tags: ["#OpenAIAstra", "#Mazda", "#산업디자인", "#시뮬레이션"]
  },
  {
    kind: "리서치·업계 동향", title: "Microsoft New Future of Work 2026 — AI 위임의 의도·감독·학습 설계", category: "UI·UX 뉴스", source: "Microsoft Research", publishedAt: "2026-12-17", collectedAt: "2026-12-21",
    url: "https://www.microsoft.com/en-us/research/wp-content/uploads/2026/12/New-Future-Of-Work2026.pdf", thumbnail: "https://news.microsoft.com/source/emea/wp-content/uploads/2026/12/NFW2026_slide1-720x720-1.jpg",
    summary: "Microsoft Research의 2026 New Future of Work 보고서가 개인·팀·조직·사회 수준의 AI 작업 연구를 종합했습니다. 창의 과제를 수행한 15명은 처음부터 완전한 요구를 주기보다 대화 중 의도를 바꿨고 보존·확장·대체 여부를 거의 밝히지 않았으며, 목표·접근·산출 구조를 단계적으로 고르는 동적 UI가 결과 품질과 통제감을 높인 연구를 제시합니다.", impact: "생성형 UI·UX는 자유 대화만 두기보다 목표·대상·보존 조건→분석 접근→작업 분해→버전 비교→산출물 직접 수정의 가시적 제어를 제공하고, 에이전트가 새 요청을 기존 결과의 대체·확장·유지 중 무엇으로 해석했는지 확인받게 설계해야 합니다. 사람은 중요한 위임의 계획·근거·변경 범위와 접근성·오류 복구를 검수하고, 속도뿐 아니라 수정 비용·학습·공유 이해·감독 부담을 함께 측정해야 합니다.", tags: ["#MicrosoftResearch", "#HumanAI", "#생성형UI", "#사용자통제"]
  },
  {
    kind: "새 기능", title: "Claude Code 2.1.353 — MCP 스킬 정식 지원과 터미널 이미지 미리보기", category: "AI 디자인 뉴스", source: "Anthropic GitHub", publishedAt: "2026-12-18", collectedAt: "2026-12-20",
    url: "https://github.com/anthropics/claude-code/releases/tag/v2.1.353", thumbnail: "https://opengraph.githubassets.com/1/anthropics/claude-code/releases/tag/v2.1.353",
    summary: "Anthropic 공식 Claude Code 2.1.353이 MCP 서버가 제공하는 스킬을 정식 지원하고, Ghostty·kitty의 전체 화면 기록에서 이미지 썸네일을 클릭해 확대하는 기능을 추가했습니다. 링크 주소 툴팁과 버튼·링크 포인터도 더해졌으며 타사 모델 제공자에서는 일부 화면 기능이 제외됩니다.", impact: "디자인 자동화는 신뢰할 MCP 서버 연결→`server:skill`의 출처·권한·유지보수 확인→frontend-design→critique→design-system audit→accessibility→handoff 순으로 실행하고, 각 단계의 이미지 썸네일과 diff를 함께 검수하는 흐름이 적합합니다. 사람은 서버가 제공한 지침·셸 명령과 외부 전송 범위, 토큰·컴포넌트·반응형·키보드·명도 대비·최종 개발 사양을 승인해야 하며, 정식 지원은 개별 스킬의 품질·라이선스·안전성을 보장하지 않습니다.", tags: ["#ClaudeCode", "#MCP", "#AgentSkills", "#디자인워크플로"]
  },
  {
    kind: "실무 사례", title: "Figma Data OS — 500개 시각 표본으로 만든 Actor·Critic 디자인 스킬", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-12-17", collectedAt: "2026-12-20",
    url: "https://www.figma.com/blog/how-we-built-a-data-ecosystem-for-ai-agents/", thumbnail: "https://cdn.sanity.io/images/599r6htc/regionalized/1b25f8a78689911e6e83babb92fe5d00076a4460-3264x1836.jpg?w=1200&q=70&fit=max&auto=format",
    summary: "Figma 데이터 조직이 개인·팀·조직 맥락과 스킬, 원본 데이터 포인터를 Git 기반 Data OS로 관리하고, Figma Design·FigJam·Slides용 데이터 시각화를 Actor·Critic 스킬로 제작한 과정을 공개했습니다. 500개 이상의 좋은·나쁜 디자인 표본으로 Critic을 먼저 만든 뒤 Actor를 반복 개선했으며 파일럿 응답자의 절반 이상이 시각화·리포팅에 사용하고 한 사용자는 1회 작업에서 12시간 이상을 절감했다고 밝혔습니다.", impact: "정보 디자인 자동화는 정본 데이터·용어·접근 경로 등록→critic 기준에 데이터 무결성·메시지·위계·타이포·접근성 정의→actor로 차트·다이어그램 생성→critic 반복→사람이 해석·내러티브 작성→Figma에서 정밀 편집 순으로 구성할 수 있습니다. 사람은 공유 전 유용성·중복·민감정보·소유자를 승인하고, 수치·축·범례·색 대비·읽기 순서와 최종 주장을 검수해야 하며 12시간 절감은 단일 사용자 관찰치로 분리해 해석해야 합니다.", tags: ["#Figma", "#DataOS", "#데이터시각화", "#ActorCritic"]
  },
  {
    kind: "새 기능", title: "Adobe 생성형 AI 제어 — Photoshop·Lightroom에서 기능 전체를 한 번에 끄기", category: "AI 디자인 뉴스", source: "Adobe", publishedAt: "2026-12-16", collectedAt: "2026-12-19",
    url: "https://blog.adobe.com/en/publish/2026/12/16/expanding-choice-control-transparency-over-generative-ai-across-creative-cloud", thumbnail: "https://blog.adobe.com/en/publish/2026/12/16/media_1237fea1e79590fed1dfa31dc7eb86e2d3ac0e617.png?width=1200&format=pjpg&optimize=medium",
    summary: "Adobe가 Photoshop 28.1·Lightroom Classic 16.1·Lightroom 10.1에 내장 생성형 AI 기능을 한 번에 끄고 다시 켜는 환경설정을 추가했습니다. 비활성화하면 Photoshop의 Generative Fill·Expand와 Lightroom의 Generative Remove 같은 기능이 회색 처리되거나 숨겨지며, Select Subject·Masking 같은 비생성형 AI 기능은 유지됩니다.", impact: "사진·브랜드 제작은 프로젝트의 고객·편집·법무 정책 확인→생성형 AI 허용 여부를 앱 환경설정에 반영→작업자별 설정 확인→내보낸 파일의 Content Credentials·메타데이터와 변경 이력 검수 순으로 운영할 수 있습니다. 사람은 이 설정이 기존 파일 메타데이터와 타사 플러그인을 제어하지 않는 점, 기능이 기본 활성화되는 점, 팀원별 앱 버전·설정 차이와 실제 산출물의 생성형 편집 사용 여부를 최종 확인해야 합니다.", tags: ["#Adobe", "#Photoshop", "#Lightroom", "#AI거버넌스"]
  },
  {
    kind: "새 기능", title: "Canva×YouTube Shorts — 템플릿 발견에서 편집·게시까지 한 흐름으로", category: "디자인 일반", source: "Canva", publishedAt: "2026-12-16", collectedAt: "2026-12-18",
    url: "https://www.canva.com/newsroom/news/youtube-shorts-canva-integration/", thumbnail: "https://content-management-files.canva.com/cbe06057-ce5e-4506-9d98-89271c710ad4/BRCA26051_Newsroom_Banner.png",
    summary: "Canva가 YouTube Shorts용 비디오 템플릿 2만 개 이상과 Shorts의 Edit in Canva 라벨, Canva 영상 편집기에서 YouTube로 바로 게시하는 통합을 공개했습니다. 템플릿은 스타일로 필터링하고 클립·색·텍스트·보이스오버·음원을 편집할 수 있습니다.", impact: "숏폼 콘텐츠는 채널 톤·훅·세로 비율 정의→스타일 필터로 템플릿 선택→Brand Kit 기준으로 색·서체·카피 수정→음원·자막·크롭 미리보기→YouTube 게시 순으로 단일화할 수 있습니다. 사람은 템플릿 유사성과 채널 고유성, 첫 1~2초 정보 위계, 자막 가독성·안전 영역, 음원 권리와 최종 게시 계정을 검수해야 합니다.", tags: ["#CanvaVideo", "#YouTubeShorts", "#숏폼콘텐츠", "#템플릿워크플로"]
  },
  {
    kind: "실무 사례", title: "Figma 코드 플랫폼 — 프로덕션 앱을 디자인 캔버스에서 안전하게 반복", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-12-15", collectedAt: "2026-12-18",
    url: "https://www.figma.com/blog/how-we-brought-code-to-the-figma-platform/", thumbnail: "https://cdn.sanity.io/images/599r6htc/regionalized/15eeffb85f543573b0743a50b62e6949c74a22bf-3264x1836.jpg?auto=format&fit=max&h=918&q=75&w=1632",
    summary: "Figma가 Sites의 브라우저 esbuild에서 Make·Agent Sandbox, Vite 미리보기, 사설 npm 레지스트리, S3 기반 μgit까지 디자인-코드 플랫폼을 확장한 구축 과정을 공개했습니다. 생산 코드와 디자인 시스템 패키지를 가져와 핫 리로드하고, 미리보기의 Point & Edit를 소스 수정으로 돌려보내는 구조입니다.", impact: "디자인-개발 핸드오프는 실제 저장소·디자인 시스템 패키지 연결→팀의 dev 명령으로 미리보기 검증→Point & Edit의 작은 시각 수정→에이전트의 복잡한 코드 수정→diff·브랜치·PR 검수 순으로 나눠야 합니다. 사람은 시맨틱 HTML, 토큰·컴포넌트 재사용, CSS 영향 범위, 스타일 외 기능 변경, 반응형·접근성·테스트와 구버전 마이그레이션을 최종 승인해야 합니다.", tags: ["#FigmaMake", "#디자인투코드", "#디자인시스템", "#샌드박스"]
  },
  {
    kind: "리서치·업계 동향", title: "Canva Cut Through — AI 브랜드 이탈이 만드는 재작업 비용", category: "AI 디자인 뉴스", source: "Canva×The Harris Poll", publishedAt: "2026-12-16", collectedAt: "2026-12-18",
    url: "https://www.canva.com/newsroom/news/cut-through-report-2/", thumbnail: "https://content-management-files.canva.com/1e95d53d-2bff-474d-a122-f212b8db3191/CutThroughArticle2_Banner.png",
    summary: "Canva와 The Harris Poll이 7개 시장 2,827명을 조사해, 2,000명 규모 조직이 오프브랜드 시각물 재제작에 연간 3,750만 달러 상당을 쓴다고 추정했습니다. 임원의 96%는 AI 산출물이 브랜드에 맞는다고 보지만 크리에이티브 리더의 58%는 추가 검수 주기를, 57%는 대폭 수정을 겪는다고 답했습니다.", impact: "AI 콘텐츠 운영은 생성량보다 첫 통과율·수정 시간·브랜드 이탈·폐기율을 함께 측정하고, 승인 템플릿·잠긴 Brand Kit·역할별 권한·표본 검수를 생성 전에 배치해야 합니다. 디자인 리더는 로고·색·서체·보이스의 브랜드 일치도와 접근성·권리를 직접 검수하고, 3,750만 달러는 설문·평균 임금을 조합한 2,000명 조직 모델링 값임을 성과 보고에 명시해야 합니다.", tags: ["#브랜드일관성", "#AI거버넌스", "#재작업비용", "#디자인운영"]
  },
  {
    kind: "새 기능", title: "Figma Agent in Slack — 대화 속 피드백을 디자인·보드·스펙으로 실행", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-12-16", collectedAt: "2026-12-17",
    url: "https://help.figma.com/hc/en-us/articles/41842203241623-Work-with-the-Figma-agent-in-Slack", thumbnail: "https://help.figma.com/hc/article_attachments/45869028503703",
    summary: "Figma가 Slack 채널·스레드에서 @Figma를 불러 대화와 첨부를 바탕으로 기존 디자인을 수정하고, 새 Design·FigJam·Slides·Specs 파일과 인터랙티브 프로토타입을 만들며, 관련 파일·컴포넌트를 찾는 에이전트를 공개했습니다. 작업 상태와 검토 링크도 같은 스레드에 공유합니다.", impact: "UI·UX 협업은 Slack 스레드에서 결정·근거 정리→대상 파일·화면과 보존 조건 명시→Agent가 주석 또는 별도 초안 생성→Figma 캔버스에서 비교·승인→확정된 변경만 반영하는 순서가 적합합니다. 사람은 관리자 승인과 파일 권한, 공개 채널에 노출되는 파일명·링크, 디자인 시스템·반응형·접근성·피드백 해석을 검수해야 합니다. Slack에서는 커넥터·커스텀 스킬·생성 플러그인·셰이더·내보내기를 쓸 수 없고 기존 Make 파일은 읽거나 편집할 수 없습니다.", tags: ["#FigmaAgent", "#Slack", "#디자인리뷰", "#협업워크플로"]
  },
  {
    kind: "새 기능", title: "Figma 디자인 라이브러리 가이드라인 — Agent·MCP로 규칙을 편집·일괄 관리", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-12-16", collectedAt: "2026-12-17",
    url: "https://help.figma.com/hc/en-us/articles/43509372175511-Add-guidelines-files-to-a-design-library", thumbnail: "https://help.figma.com/hc/article_attachments/45860639661719",
    summary: "Figma가 디자인 라이브러리의 가이드라인 파일을 편집기에서 직접 수정하거나 Figma Agent에 요청하고, MCP로 여러 파일을 추가·편집·삭제할 수 있게 했습니다. Markdown·텍스트·JSON을 지원하며 변경은 컴포넌트·변수·스타일과 함께 라이브러리에 게시해야 Agent가 사용합니다.", impact: "디자인 시스템 운영은 반복 오류·혼동되는 컴포넌트·필수 토큰 수집→3~8개의 짧은 규칙 파일로 정리→Agent 초안→디자이너의 실제 이름·예외·금지 패턴 검수→MCP 일괄 반영→라이브러리 게시→샘플 화면 회귀 확인 순서가 적합합니다. 사람은 존재하지 않는 토큰·베리언트 생성, 중복·상충 규칙, 접근성 예외와 게시 범위를 승인해야 합니다. 라이브러리당 총 200KB 제한이 있고 MCP는 파일 관리만 지원하며 생성 시 라이브러리 가이드라인을 문맥으로 쓰는 기능은 아직 지원하지 않습니다.", tags: ["#FigmaAgent", "#디자인시스템", "#Guidelines", "#FigmaMCP"]
  },
  {
    kind: "제품 소식", title: "Canva Dream Lab — 15개 이상 이미지·영상·오디오 모델을 한 제작 스튜디오로", category: "AI 디자인 뉴스", source: "Canva", publishedAt: "2026-12-16", collectedAt: "2026-12-17",
    url: "https://www.canva.com/newsroom/news/dream-lab-video-generation/", thumbnail: "https://content-management-files.canva.com/9e21bf41-6544-4dd5-8089-57b6d3fd1df9/DreamLabLaunchNewsroomBanner.png",
    summary: "Canva가 Dream Lab을 15개 이상의 이미지·영상·오디오 생성 모델을 한곳에서 비교하는 제작 스튜디오로 확장했습니다. 최대 16개 참조로 키프레임을 만든 뒤 Kling·Seedance·MiniMax 영상과 음악·효과음을 생성하고, 길이·해상도·비율·스타일을 조정해 Magic Layers와 Canva 편집기로 넘길 수 있습니다. Free·Pro·Business에 제공됩니다.", impact: "브랜드 캠페인은 승인된 제품·인물·스타일 참조 준비→레시피로 프롬프트·모델·설정 초안→같은 샷을 여러 모델로 비교→키프레임·동작·사운드 승인→Magic Layers·타임라인에서 로고·자막·채널 비율 편집→게시 전 권리·접근성 검수 순서가 적합합니다. 사람은 모델별 지원 옵션과 비용, 상품·캐릭터 일관성, 텍스트·로고 정확성, 음악·참조 이미지 권리, 자막·오디오 설명과 최종 브랜드 톤을 승인해야 합니다.", tags: ["#CanvaDreamLab", "#멀티모델", "#AI영상", "#캠페인제작"]
  },
  {
    kind: "새 기능", title: "Figma Agent 9가지 업데이트 — 메모리·스킬 가져오기·댓글 실행을 한 캔버스에", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-12-15", collectedAt: "2026-12-16",
    url: "https://www.figma.com/blog/9-figma-agent-updates/", thumbnail: "https://cdn.sanity.io/images/599r6htc/regionalized/50fb81dcb5af1ec7758423054fd8083ad94c5f20-1892x1034.png?w=1200&q=70&fit=max&auto=format",
    summary: "Figma가 파일 안의 목표·선호를 대화 간 기억하고, 모델·노력 수준을 선택하며, 후속 프롬프트를 대기열로 관리하는 Agent 업데이트를 공개했습니다. Community 스킬·플러그인 탐색, 외부 에이전트 스킬의 MCP 가져오기, 비디오·오디오 참조, 댓글의 @Figma 실행, 글래스 효과도 포함하며 일부 기능은 순차 배포됩니다.", impact: "UI·UX 작업은 파일별 디자인 시스템·리서치 결정을 메모리로 고정→공식·검증된 스킬 탐색 또는 MCP 가져오기→낮은 노력으로 초안→댓글 비평과 @Figma 수정→고난도 화면만 모델·노력 상향→캔버스 검수 순서가 적합합니다. 사람은 가져온 스킬의 출처·라이선스·유지보수와 커넥터 권한을 확인하고, 메모리가 오래된 결정을 재사용하지 않는지, 토큰·컴포넌트·반응형·접근성·영상 해석·댓글 의도와 크레딧 사용량을 최종 승인해야 합니다.", tags: ["#FigmaAgent", "#AgentSkills", "#디자인리뷰", "#MCP"]
  },
  {
    kind: "새 기능", title: "Claude Code 2.1.348 — 디자인 동기화 누락·스크린리더·첨부 훅 개선", category: "AI 디자인 뉴스", source: "Anthropic GitHub", publishedAt: "2026-12-15", collectedAt: "2026-12-16",
    url: "https://github.com/anthropics/claude-code/releases/tag/v2.1.348", thumbnail: "https://opengraph.githubassets.com/4c8873bd0a5e8c98347f8535ec908440d4910153f7a18fe941e0df597da9a02f/anthropics/claude-code/releases/tag/v2.1.348",
    summary: "Anthropic 공식 Claude Code 2.1.348이 `/design-sync`에서 일부 폰트·컴포넌트·문서가 빠지거나 토스트·대화상자가 잘리던 문제를 고쳤습니다. 프롬프트 훅에는 이미지·문서 첨부 경로를 전달하고, 스크린리더의 링크·신뢰 안내·작업 타이머·메뉴 편집과 화면 확대기의 선택 추적, 밝은 테마 대비도 개선했습니다.", impact: "공식 배포이며 Claude Code 상업 약관이 적용됩니다. 디자인 핸드오프는 2.1.348 이상으로 갱신→승인된 파일·첨부만 입력→`/design-sync` 실행→폰트·컴포넌트·문서와 토스트·대화상자 출력 대조→frontend-design→critique→design-system audit→accessibility→handoff 순으로 검수하는 편이 안전합니다. 사람은 훅이 받는 첨부 경로와 외부 전송 권한, 디자인 토큰·상태·오버레이 크롭, 키보드·스크린리더·명도 대비를 확인해야 하며 동기화 수정이 시각·코드 일치 자체를 보장하지는 않습니다.", tags: ["#ClaudeCode", "#DesignSync", "#접근성", "#디자인핸드오프"]
  },
  {
    kind: "실무 사례", title: "Figma MCP 워크플로 — 기존 코드를 편집 가능한 온보딩 디자인·프로토타입으로", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-12-14", collectedAt: "2026-12-16",
    url: "https://www.figma.com/blog/workflow-lab-mcp/", thumbnail: "https://cdn.sanity.io/images/599r6htc/regionalized/ace7862f7de9feadc42de0badfed1ff5bd90e980-1056x594.jpg?w=1200&q=70&fit=max&auto=format",
    summary: "Figma가 Codex와 MCP로 코드에만 있던 가상 서비스 Tally의 온보딩 화면을 디자인 프레임으로 캡처하고, 경쟁 흐름 비교와 캔버스 댓글을 바탕으로 Airtable·Google Sheets 연결 화면을 수정한 과정을 공개했습니다. 분기 경로를 클릭형 프로토타입으로 연결한 뒤 Figma Agent가 실행 가능한 코드 레이어로 변환하고 다시 코드베이스의 PR로 넘깁니다.", impact: "UI·UX 개선은 실제 화면 캡처→전체 흐름·이탈 구간 배열→레퍼런스와 사용자 근거 비교→댓글로 보존·수정 조건 지정→Codex 초안→분기 프로토타입→코드 레이어 테스트→승인된 Figma 링크로 구현·PR 순서가 적합합니다. 사람은 캡처의 최신성, 데이터 근거, 모든 분기·오류·뒤로 가기, 컴포넌트·토큰 연결, 검증 상태·접근성·모션과 생성 코드 diff를 확인해야 하며 예시는 가상 제품이므로 전환 효과는 별도 사용자 테스트로 검증해야 합니다.", tags: ["#FigmaMCP", "#Codex", "#온보딩", "#디자인투코드"]
  },
  {
    kind: "새 기능", title: "Figma Community 커넥터 — 리서치·데이터·PR을 에이전트 작업에 직접 연결", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-12-14", collectedAt: "2026-12-15",
    url: "https://help.figma.com/hc/en-us/articles/35440096186007-Use-verified-partner-MCP-connectors-with-the-Figma-agent-and-Figma-Make", thumbnail: "https://help.figma.com/hc/article_attachments/35704752258455",
    summary: "Figma가 Community와 Agent 채팅에서 검증된 MCP 커넥터를 검색·설치하는 흐름을 공개했습니다. Notion·Dovetail·GitHub·Amplitude·zeroheight 등에서 리서치, 제품 데이터, 이슈와 디자인 시스템 문맥을 불러오고 필요한 경우 원본 도구에 작업을 다시 기록할 수 있습니다.", impact: "UI·UX 작업은 과업에 필요한 리서치·분석·디자인 시스템 커넥터만 선택→읽기 권한으로 근거 수집→프로토타입 생성·비평→승인된 작업만 쓰기 도구를 켜 원본 시스템에 반영하는 순서가 적합합니다. 사람은 계정·워크스페이스 범위, 도구별 Ask/Always/Never 권한, 외부 문서의 프롬프트 인젝션, 16MB 응답 제한, 사용자 근거·토큰·접근성·PR 내용과 실제 반영 결과를 검수해야 합니다.", tags: ["#FigmaAgent", "#MCP커넥터", "#사용자리서치", "#디자인핸드오프"]
  },
  {
    kind: "실무 사례", title: "CodeRabbit — 디자이너가 Figma 초안에서 라이브 프리뷰·PR·출시까지", category: "AI 디자인 뉴스", source: "OpenAI", publishedAt: "2026-12-14", collectedAt: "2026-12-15",
    url: "https://openai.com/business/customer-stories/coderabbit-design-production-codex/", thumbnail: "https://images.ctfassets.net/kftzwdyauwt9/5D7ibX3F3SfydZv2nlxRtG/bfeb6bcb73c0e33a5b644601e5bb025a/CodeRabbit-Apricot-SEO.png?w=1600&h=900&fit=fill",
    summary: "CodeRabbit의 프로덕트 디자이너 Isabella Wang이 Figma 디자인을 Codex의 작동하는 프리뷰로 옮겨 주석·수정하고 PR로 출시하는 과정을 공개했습니다. 약 30개 방향을 탐색한 로딩 애니메이션은 전체 약 2시간, 최종 ASCII 버전은 약 20분에 제작됐으며 첫 프로덕션 변경도 입사 첫날 완료했습니다.", impact: "디자인-개발 흐름은 Figma에서 구조·상태 정의→Codex로 라이브 프리뷰→시각·동작 주석 반복→작은 PR→CodeRabbit 리뷰·Autofix→GitHub와 소형 화면 실기기 검수 순서가 적합합니다. 사람은 컴포넌트·토큰 연결, 텍스트 문자별 왕복 동작, GIF 속도·루프, GitHub Markdown 제약, 작은 화면·접근성·성능, 자동 수정 diff와 병합 책임을 최종 승인해야 합니다.", tags: ["#Codex", "#디자인투코드", "#프로토타이핑", "#PR검수"]
  },
  {
    kind: "실무 사례", title: "Ask Microsoft — 클릭 경로 대신 고객 의도로 설계한 대화형 구매 UX", category: "UI·UX 뉴스", source: "Microsoft", publishedAt: "2026-12-10", collectedAt: "2026-12-15",
    url: "https://www.microsoft.com/insidetrack/blog/rethinking-e-commerce-how-microsoft-is-reimagining-the-buying-journey-with-ai-agents/", thumbnail: "https://www.microsoft.com/insidetrack/blog/uploads/prod/2026/12/10983-Hero_image.jpg",
    summary: "Microsoft가 35개 이상 상업 웹사이트·240개 시장·50개 언어의 고정 구매 경로를 고객 의도 중심 대화형 UX로 재설계한 Ask Microsoft 사례를 공개했습니다. 발견·비교·견적·지원 에이전트를 한 대화로 연결한 뒤 Azure 가입은 기존 경험 대비 16% 늘었고, 에이전트 견적 흐름의 긍정 피드백은 첫 30일에 3배였습니다.", impact: "커머스 UX는 고마찰 질문 선정→승인된 제품·가격·브랜드 콘텐츠로 근거 제한→발견·비교·견적 역할 분리→운영·전환·품질 지표 동시 계측→제한 배포와 반복 개선 순서가 적합합니다. 사람은 모든 견적, 법무·판매 핸드오프, 메시지 변경과 브랜드 톤을 승인하고, 익명 대화 패턴의 개인정보·편향, 잘못된 추천, 접근성, 실패 시 사람 연결과 되돌리기를 검수해야 합니다.", tags: ["#대화형UX", "#에이전트커머스", "#고객의도", "#휴먼검수"]
  },
  {
    kind: "제품 소식", title: "GPT-6.3 Astra — 시각 디자인·영상 이해·24시간 Persistent Mode를 결합한 플래그십 모델", category: "AI 디자인 뉴스", source: "OpenAI", publishedAt: "2026-12-11", collectedAt: "2026-12-14",
    url: "https://openai.com/index/introducing-gpt-6-3-astra/", thumbnail: "https://cdn.openai.com/mdx-assets/53ee3208-92f2-4220-bf6a-045fcc4ed950/aa1b62eb-52d1-49a4-b9d2-b2fff24cc72c.586f05b4.jpg",
    summary: "OpenAI가 코딩·시각 디자인·전문 업무용 GPT-6.3 Astra를 ChatGPT, Codex, API에 공개했습니다. 855개 웹사이트 프롬프트 비교에서 평가자는 GPT-6.2 Astra 대비 약 5회 중 4회 6.3 결과를 선호했고, 오디오·비디오 이해와 최대 24시간 도구 사용·재검증을 지원하는 Persistent Mode를 추가했습니다.", impact: "UI·UX와 콘텐츠 제작은 기존 디자인 시스템·반응형·모션 규칙 제공→스케치·스토리보드·녹화 입력→작동하는 프로토타입·나레이션 생성→자동 테스트→필요한 장기 작업만 Persistent Mode로 분리하는 순서가 적합합니다. 사람은 정보 위계·브랜드 톤·반응형·키보드·접근성·모션 연속성과 영상 속 자막·제품·음성 해석, 자동화 범위·비용·외부 공개를 최종 승인해야 합니다.", tags: ["#GPT63Astra", "#시각디자인", "#영상이해", "#PersistentMode"]
  },
  {
    kind: "제품 소식", title: "Midjourney V9 — Thinking·4K 업스케일·단방향 타일을 추가한 주요 버전", category: "AI 디자인 뉴스", source: "Midjourney", publishedAt: "2026-12-09", collectedAt: "2026-12-13",
    url: "https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version", thumbnail: "https://docs.midjourney.com/hc/article_attachments/51040046389645",
    summary: "Midjourney가 V9을 기본 버전으로 공개했습니다. 더 긴 프롬프트와 텍스트 렌더링·세부 표현을 개선하고, `--thinking` 모드, SD·HD 결과를 4096px로 확대하는 4K 업스케일러, 가로나 세로 한 방향만 반복하는 `--tile x`·`--tile y`를 추가했습니다. V9 이미지 편집은 업데이트된 V8.2 Edit Model을 사용합니다.", impact: "AI 이미지 작업은 레이아웃·브랜드 제약이 담긴 긴 프롬프트→기본 V9 탐색→복잡한 컷만 Thinking 비교→V8.2 Edit Model로 인물·상품 일관성 수정→승인본만 4K 업스케일 순서가 적합합니다. 사람은 타이포그래피 오탈자, 얼굴·손·소품 변형, 브랜드 색·패턴 연결, 레퍼런스 권리와 업스케일 결과를 원본 크기에서 검수해야 합니다.", tags: ["#MidjourneyV9", "#ThinkingMode", "#4K업스케일", "#AI이미지"]
  },
  {
    kind: "새 기능", title: "Nano Banana 3 — 객체 단위 편집·레이어·SVG로 이미지를 제작 파일처럼", category: "AI 디자인 뉴스", source: "Google", publishedAt: "2026-12-08", collectedAt: "2026-12-13",
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/", thumbnail: "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/nano-banana__blog-header-no-brand.width-200.format-webp.webp",
    summary: "Google이 Nano Banana 3에 탭·낙서·프롬프트로 특정 객체만 고르는 정밀 편집, 평면 이미지의 배경·객체·텍스트 레이어 분리, HEX 색·서체 지정, 투명 배경과 편집 가능한 SVG 출력을 추가했습니다. 1K·2K 생성 후 4K·8K 확대, 다중 편집·인물·상품 일관성, 텍스트 렌더링을 개선하고 Gemini·Flow·API 등에 순차 배포했습니다.", impact: "브랜드·콘텐츠 제작은 승인된 상품·로고·서체·색 레퍼런스→복수 안 생성→객체 선택·레이어 분리→HEX·카피·투명도 수정→SVG·고해상도 내보내기 순으로 운영할 수 있습니다. 사람은 상품 형태·로고·문구, 편집하지 않은 영역의 보존, 레이어·벡터 구조, 접근성·출력 크기, 레퍼런스 권리와 SynthID·C2PA 출처를 최종 승인해야 합니다.", tags: ["#NanoBanana3", "#레이어편집", "#SVG", "#브랜드자산"]
  },
  {
    kind: "새 기능", title: "Figma 프로토타입 에이전트 — 프레임 연결·인터랙티브 컴포넌트·모션 변수까지", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-12-10", collectedAt: "2026-12-12",
    url: "https://help.figma.com/hc/en-us/articles/24004778051479-Prototype-with-the-Figma-agent", thumbnail: "https://i.vimeocdn.com/video/2236051693-33ff6b630bbef9f5c92f0f821d6f975ab94ee4c7eea188847638d6482a7f4b44-d_1280x720?region=us",
    summary: "Figma가 Design의 에이전트로 선택한 프레임 사이 프로토타입 연결을 만들고 기존 인터랙션을 수정하며, 클릭 상태를 가진 인터랙티브 컴포넌트 세트와 팀의 easing·timing 변수를 적용하는 기능을 공개했습니다. 같은 릴리스에서 Figma MCP를 통한 외부 에이전트의 프로토타입 생성·읽기·편집도 지원합니다.", impact: "UI·UX 프로토타이핑은 핵심 사용자 흐름과 대상 프레임 지정→에이전트 연결 생성→Prototype 탭에서 트리거·목적지·뒤로 가기 검토→반복 상태를 인터랙티브 컴포넌트로 정리→팀 모션 변수 적용→Preview에서 키보드·터치·reduced motion 검수 순서가 적합합니다. 사람은 상태 누락, 순환·막힌 경로, 포커스 이동, 타이밍과 실제 코드의 상호작용 일치를 승인해야 합니다.", tags: ["#FigmaAgent", "#프로토타이핑", "#FigmaMCP", "#모션변수"]
  },
  {
    kind: "제품 소식", title: "Adobe 커넥터 확장 — Muse·Copilot·Claude에서 대화와 직접 편집을 연결", category: "AI 디자인 뉴스", source: "Adobe", publishedAt: "2026-12-10", collectedAt: "2026-12-12",
    url: "https://blog.adobe.com/en/publish/2026/12/10/adobe-expands-ai-assistant-connectors", thumbnail: "https://blog.adobe.com/en/publish/2026/12/10/media_1c2f1d761c6ab6535b36e0642141b2c7e092854eb.jpg?width=1200&format=pjpg&optimize=medium",
    summary: "Adobe가 미국의 Meta Muse에 Express·Photoshop·Lightroom·Acrobat 도구를 제공하고, Microsoft Copilot Cowork에는 Creative Cloud·Acrobat 전반의 통합 커넥터를, Claude 웹·데스크톱에는 채팅 옆 인터랙티브 이미지 편집기를 추가했습니다. Claude 편집기에서는 채도·대비·조명·톤과 Pixelate·Halftone 효과를 직접 조절할 수 있습니다.", impact: "브랜드 콘텐츠는 연결 앱의 프로젝트 맥락·원본 자산 확인→대화로 초안·일괄 수정 요청→인터랙티브 편집기에서 선택 영역과 수치 미세 조정→Express·Firefly 등 원본 도구로 넘겨 최종 검수 순서가 적합합니다. 사람은 커넥터 최소 권한, 제품 사진·로고·카피 정확성, 레이어·편집 가능성, 채널별 비율·접근성, Muse의 외부 공유 전 승인과 Copilot 관리자 활성화를 확인해야 합니다.", tags: ["#Adobe", "#Claude", "#MicrosoftCopilot", "#인터랙티브편집"]
  },
  {
    kind: "실무 사례", title: "TSU LANGE YOR — 정원 무드보드에서 향수 캠페인·소셜 론칭까지 Canva로", category: "디자인 일반", source: "Canva", publishedAt: "2026-12-10", collectedAt: "2026-12-12",
    url: "https://www.canva.com/newsroom/news/made-with-canva-troye-sivan/", thumbnail: "https://i.ytimg.com/vi/WJ6eg1FASJM/maxresdefault.jpg",
    summary: "Troye Sivan과 TSU LANGE YOR 팀이 집 정원에서 얻은 사진·책·종이 질감 레퍼런스를 Canva 화이트보드에 모으고, 토마토·오렌지·무화과 향을 표현하는 과일 스티커 라벨을 설계한 뒤 제품 사진과 영상을 한곳에서 검토해 소셜 캠페인으로 출시한 과정을 공개했습니다.", impact: "브랜드 캠페인은 물성 레퍼런스 수집→제약 없는 화이트보드 무드보드→제품 속성을 시각 기호로 번역→라벨·사진·영상의 전체 캠페인 보드 조립→원격 코멘트·마지막 승인→채널별 소셜 산출물 제작 순서로 운영할 수 있습니다. 사람은 무드보드 출처·사용 권리, 패키지 실물의 색·크기·가독성, 향별 구분, 제품 사진과 카피의 브랜드 일관성, 채널별 크롭과 최종 게시를 검수해야 합니다.", tags: ["#Canva", "#브랜드캠페인", "#무드보드", "#콘텐츠워크플로"]
  },
  {
    kind: "리서치·업계 동향", title: "Figma AI 도입 리더십 — 속도보다 고객 결과·검증 습관을 운영 기준으로", category: "AI 디자인 뉴스", source: "Figma", publishedAt: "2026-12-09", collectedAt: "2026-12-11",
    url: "https://www.figma.com/blog/how-leaders-are-approaching-ai-adoption-that-endures/", thumbnail: "https://cdn.sanity.io/images/599r6htc/regionalized/f44ff3cd9eb138fc9a01612c5043ea26473ec1fc-3264x1836.png?w=1200&q=70&fit=max&auto=format",
    summary: "Figma의 AI Model Design 책임자와 Insights 책임자가 AI 도입률이나 산출 속도를 목표로 삼기보다 고객 중심 발견·반복 출시·디자인 시스템을 통해 더 빠르게 틀림을 줄이는 조직 운영 원칙을 공개했습니다. AI는 화면을 대신 완성하는 도구뿐 아니라 디자인의 누락 질문과 품질 기준을 드러내는 비평 도구로 제안됩니다.", impact: "UI·UX 팀은 사용자 문제와 성공 지표 정의→Agent에 반례·누락 질문 요청→작은 프로토타입 제작→고객 관찰과 디자인 시스템 대조→제한된 출시·학습 순서로 운영하는 편이 적합합니다. 사람은 AI가 필요한 문제인지 먼저 판단하고, 정보 가독성·전체 여정·접근성·브랜드·KPI가 실제 사용자 가치와 연결되는지 승인해야 하며 속도나 사용량을 개인 평가 지표로 삼지 않아야 합니다.", tags: ["#Figma", "#AI도입", "#디자인리더십", "#고객중심검증"]
  },
  {
    kind: "실무 사례", title: "Figma PM OS — 31개 스킬을 팀이 함께 설치·비평하고 버그 배싱까지 연결", category: "AI 디자인 뉴스", source: "Figma", publishedAt: "2026-12-09", collectedAt: "2026-12-10",
    url: "https://www.figma.com/blog/inside-a-figma-pms-ai-toolkit/", thumbnail: "https://cdn.sanity.io/images/599r6htc/regionalized/a9356934cc1ec6efbbc4b737340f7d4143c3e9e2-480x480.png?auto=format&fit=max&h=480&q=75&w=480",
    summary: "Figma의 제품 매니저들이 담당자·결정·Slack 후속 작업을 찾는 31개 공용 스킬 묶음 PM OS를 운영한 과정을 공개했습니다. 전 PM이 오프사이트에서 같은 도구를 설치해 결과를 비평하고 불필요한 스킬을 줄였으며, FigJam 워크숍 생성과 Codex 테스트 계정의 브라우저 시나리오 실행·결과 보드 기록까지 연결했습니다.", impact: "제품·UX 운영은 반복 누락 업무 선정→공용 지침과 개인 작업공간 분리→작은 스킬 제작→팀 전체 설치·비평→중복·저효율 스킬 제거→테스트 계정으로 출시 전 시나리오 실행 순서가 적합합니다. 사람은 Slack·조직도·리서치 자료의 접근 범위, 담당자·결정 요약의 정확성, 워크숍 템플릿의 진행 구조, 테스트 경로·기대 결과와 에이전트가 FigJam에 남긴 증거를 승인해야 합니다.", tags: ["#Figma", "#AgentSkills", "#제품운영", "#UX검수"]
  },
  {
    kind: "새 기능", title: "Framer Workspace Skills — 브랜드·디자인 시스템 규칙을 모든 프로젝트에 공유", category: "AI 디자인 뉴스", source: "Framer", publishedAt: "2026-12-08", collectedAt: "2026-12-10",
    url: "https://www.framer.com/updates/workspace-skills", thumbnail: "https://framerusercontent.com/images/3cqbmQL0IDSwhY91aOQegQK4l0.png?height=900&width=1600",
    summary: "Framer가 한 번 작성한 스킬을 워크스페이스의 모든 프로젝트에서 Agent가 사용하게 하는 Workspace Skills를 공개했습니다. 브랜드 규칙·디자인 시스템·톤 오브 보이스·핸드오프 체크리스트를 항상 적용하거나 필요할 때 호출할 수 있고, 관리자·에디터가 Workspace Settings에서 관리하거나 프로젝트의 Agent에게 생성을 요청할 수 있습니다.", impact: "웹 제작은 승인된 토큰·컴포넌트·카피·핸드오프 규칙 정리→워크스페이스 스킬 작성→작은 프로젝트에서 항상 적용·수동 호출 비교→관리자 승인→전체 배포 순서가 적합합니다. 사람은 규칙 충돌과 우선순위, 컴포넌트 상태·반응형·접근성, 브랜드 예외, Agent가 만든 스킬의 과잉 일반화와 변경 이력을 프로젝트별 실제 화면에서 검수해야 합니다.", tags: ["#FramerAgent", "#WorkspaceSkills", "#디자인시스템", "#브랜드거버넌스"]
  },
  {
    kind: "제품 소식", title: "Canva Cora — 브리프에서 편집 가능한 캠페인 전체를 만드는 크리에이티브 에이전트", category: "AI 디자인 뉴스", source: "Canva", publishedAt: "2026-12-08", collectedAt: "2026-12-10",
    url: "https://www.canva.com/newsroom/news/cora-ai-creative-partner/", thumbnail: "https://content-management-files.canva.com/1650b31e-33c1-447c-bacd-ce15a0b3565f/Newsroom_Article_Banner_2880x880_2.png",
    summary: "Canva가 단일 대화에서 캠페인 전략·프레젠테이션·소셜 포스트·웹사이트·영상 등 여러 형식을 계획하고 편집 가능한 결과로 만드는 AI 크리에이티브 파트너 Cora를 공개했습니다. Brand Kit와 Slack·Gmail·Zoom 맥락을 연결하고, 제작 중 사람에게 확인을 요청하며, 백그라운드 작업과 Standard·Premium·Ultra 추론 단계를 지원합니다.", impact: "브랜드 캠페인은 목표·채널·승인 자산이 담긴 브리프→연결 데이터와 Brand Kit 범위 확인→Cora의 계획·중간 질문 승인→형식별 편집→채널별 내보내기 검수 순서가 적합합니다. 사람은 연결 앱의 최소 권한, 출처·사용 권리, 전략과 메시지 위계, 로고·제품·카피 정확성, 접근성, 형식 간 브랜드 일관성과 추론 단계별 비용을 최종 승인해야 합니다.", tags: ["#Canva", "#Cora", "#크리에이티브에이전트", "#브랜드캠페인"]
  },
  {
    kind: "새 기능", title: "Framer Carousel Effect — Agent와 캔버스에서 스냅·스와이프·상태를 설계", category: "UI·UX 뉴스", source: "Framer", publishedAt: "2026-12-03", collectedAt: "2026-12-09",
    url: "https://www.framer.com/updates/carousel-effect", thumbnail: "https://framerusercontent.com/images/9ABuRh7sHozOYXEJP7OHbD0G0.webp?width=2048&height=1150",
    summary: "Framer가 모든 Stack에 Agent 또는 Effects 메뉴로 적용할 수 있는 Carousel Effect를 공개했습니다. 자동 페이징·스냅·드래그·스와이프를 켜고, 캔버스에서 기본 컨트롤을 추가하거나 절대 배치한 자식 레이어를 맞춤 컨트롤로 바꿀 수 있으며 내장 변수로 활성 상태·페이지 정보·슬라이드 이동을 연결합니다.", impact: "웹 UI는 Stack과 카드 구조 정리→Agent 또는 Effects로 Carousel 적용→내장 변수로 활성·비활성 상태와 페이지 표기 연결→마우스·터치·키보드·반응형 미리보기 검수 순서가 적합합니다. 사람은 포커스 순서와 키보드 조작, 스크린리더 레이블, 스와이프 충돌, 첫·마지막 상태, reduced motion과 각 브레이크포인트의 잘림을 실제 게시 전 확인해야 합니다.", tags: ["#Framer", "#Carousel", "#인터랙션", "#웹UI"]
  },
  {
    kind: "제품 소식", title: "Agent Template Kit — Framer 프로젝트를 감사해 디자인 시스템 스킬로 변환", category: "AI 디자인 뉴스", source: "Framer Marketplace · Victor Studios", publishedAt: "2026-12-07", collectedAt: "2026-12-09",
    url: "https://www.framer.com/marketplace/plugins/agent-template-kit/", thumbnail: "https://y4pdgnepgswqffpt.public.blob.vercel-storage.com/media/ee998fe0-c3e9-4dca-bd8e-eb173dce9aa6/01a251bb-0138-70bc-956a-dc6793f52a5e.png",
    summary: "Victor Studios가 Framer Marketplace에 Limited 라이선스로 공개한 커뮤니티 플러그인입니다. 현재 프로젝트의 컬러·텍스트 스타일, 페이지 섹션, 반복 컴포넌트와 Skills를 여섯 항목으로 검사하고 폴더·섹션 이름을 정리하며, 실제 스타일·컴포넌트·페이지를 바탕으로 붙여 넣을 수 있는 `/design-system` 스킬과 Pro용 디자인 시스템 페이지를 생성합니다.", impact: "Framer Agent 작업 전 플러그인 실행→느슨한 스타일·익명 섹션 정리→생성된 `/design-system` 지침 검토→Settings > Skills에 사람이 붙여 넣기→작은 페이지에서 Agent 결과 대조 순서가 적합합니다. 사람은 색·텍스트 토큰의 의미, 컴포넌트 상태·반응형·접근성, 생성된 규칙의 과잉 일반화를 승인해야 합니다. 플러그인은 Skills에 직접 쓸 수 없고 Free·Pro 출력이 다르며, 계정·추적 없이 프로젝트 데이터가 편집기 밖으로 나가지 않는다고 명시합니다.", tags: ["#FramerAgent", "#디자인시스템", "#AgentSkill", "#커뮤니티플러그인"]
  },
  {
    kind: "실무 사례", title: "GPJ — 3D 공간 설계와 Runway를 결합해 이벤트 콘셉트 반복을 25~30% 단축", category: "AI 디자인 뉴스", source: "Runway", publishedAt: "2026-12-07", collectedAt: "2026-12-08",
    url: "https://runway.com/news/customers/gpj", thumbnail: "https://d3phaj0sisr2ct.cloudfront.net/site/images/sanity/2026/12/runway-gpj-24c8114a-a109-4d7f-948c-cb5d02c879de.png",
    summary: "글로벌 경험 마케팅사 GPJ가 건축·스케일·비례를 기존 3D 도구로 먼저 고정한 뒤 Runway로 조명·분위기·재질·관람객 움직임을 탐색하고 콘셉트 필름으로 확장하는 하이브리드 제작 과정을 공개했습니다. 개념 반복은 25~30% 빨라졌고, 텍스트→이미지→영상 Workflows를 다음 프로젝트에 재사용합니다.", impact: "공간·브랜드 경험은 정확한 3D 블로킹→Runway로 조명·재질·인원·카메라 탐색→콘셉트 필름→클라이언트 조기 리뷰→승인안만 정밀 렌더링 순으로 운영하면 탐색 비용을 줄일 수 있습니다. 사람은 동선·시야선·축척·소재 구현성, 브랜드 톤, 군중 행동과 최종 제작 가능성을 검수하고, 재사용 Workflow도 프로젝트별 권리·안전·현장 조건에 맞게 다시 승인해야 합니다.", tags: ["#Runway", "#프리비주얼", "#공간디자인", "#경험디자인"]
  },
  {
    kind: "새 기능", title: "Claude Code 2.1.337 — Git 저장소 플러그인 설치와 스킬 백그라운드 실행", category: "AI 디자인 뉴스", source: "Anthropic GitHub", publishedAt: "2026-12-04", collectedAt: "2026-12-07",
    url: "https://github.com/anthropics/claude-code/releases/tag/v2.1.337", thumbnail: "https://opengraph.githubassets.com/87cd073b77aa139aeeecd3fe6e183b208f05bd5e5960ba125470011076e9f9bb/anthropics/claude-code/releases/tag/v2.1.337",
    summary: "Anthropic이 Claude Code 2.1.337에 `/plugin install <git address>`를 추가해 Git URL이나 owner/repo에서 플러그인을 즉시 설치할 수 있게 했습니다. Desktop·cloud·Remote Control에서는 실행 중인 스킬을 백그라운드로 보낼 수 있고, 플러그인은 열린 세션에서도 재시작 없이 로드되며 MCP 서버 훅은 내장 서버 여부를 식별할 수 있습니다.", impact: "디자인 자동화는 공식·검증된 저장소와 라이선스·최근 유지보수 확인→플러그인 설치→frontend-design→critique→design-system audit→accessibility→handoff 순으로 스킬을 실행하고, 긴 감사·내보내기 작업만 백그라운드로 분리하는 흐름이 적합합니다. 사람은 설치 전 훅·셸 명령·MCP 권한과 입력 데이터 범위를 검토하고, 각 단계의 시각 품질·토큰 연결·접근성·개발 사양을 승인해야 하며 서드파티 제공자에서는 백그라운드 실행을 쓸 수 없습니다.", tags: ["#ClaudeCode", "#플러그인", "#AgentSkills", "#디자인워크플로"]
  },
  {
    kind: "새 기능", title: "Runway Dev Kling 4.0 — 네이티브 4K·10비트 HDR 영상 생성", category: "AI 디자인 뉴스", source: "Runway", publishedAt: "2026-12-01", collectedAt: "2026-12-07",
    url: "https://docs.dev.runwayml.com/changelog/", thumbnail: "https://runway-static-assets.s3.amazonaws.com/devportal/og-image-v3.jpg",
    summary: "Runway Dev가 Kling 4.0에 네이티브 4K와 10비트 HDR 출력을 추가했습니다. 4K는 가로·세로·정사각·울트라와이드 픽셀 비율 또는 `auto_4k`를 지원하고, HDR은 1080p와 4K에서 `hdr: true`로 사용할 수 있으며 텍스트·이미지·비디오 기반 생성 API에 적용됩니다.", impact: "브랜드·캠페인 영상은 1080p 저비용 초안으로 구도·동작 승인→최종 비율 고정→필요한 장면만 4K/HDR 생성→HDR 지원 모니터에서 하이라이트·피부톤·브랜드 컬러 검수→SDR 변환본과 플랫폼별 압축본 확인 순서가 적합합니다. 사람은 입력 영상 권리, 참조 일관성, 프레임 오류, 10비트 색 관리와 초당 크레딧 증가를 승인해야 합니다.", tags: ["#RunwayDev", "#Kling4", "#4K영상", "#HDR"]
  },
  {
    kind: "실무 사례", title: "Netomi ADX — 고객 신호에 따라 브랜드 UI를 실시간 조정하는 경험 스튜디오", category: "UI·UX 뉴스", source: "OpenAI", publishedAt: "2026-11-30", collectedAt: "2026-12-07",
    url: "https://openai.com/business/customer-stories/netomi-2026/", thumbnail: "https://images.ctfassets.net/kftzwdyauwt9/1cciROJdXYO19P5WOvGQYF/4eec6a1c63d6a8dd0b38b93ab7a583c7/netomi-texture-b-seo.png?w=1600&h=900&fit=fill",
    summary: "Netomi가 OpenAI 모델을 사용해 고객 데이터·세션 행동·재고 같은 신호를 읽고 콘텐츠·상품·레이아웃을 브랜드 정책 안에서 함께 조정하는 Agentic Digital Experience Studio를 구축했습니다. Cortex에서 자연어로 성능과 변경안을 탐색하고, Experience Simulator가 서로 다른 이력·목표의 합성 고객을 대상으로 배포 전 경험 변화를 비교합니다.", impact: "적응형 UI는 승인된 자산·정책·금지 조건을 그래프로 정리→Cortex에서 변경안 생성→Experience Simulator로 세그먼트별 비교→디자이너의 정보 위계·카피·접근성 검수→제한된 실험과 관측 순서로 운영하는 것이 적합합니다. 사람은 개인화가 고객 의도와 브랜드 목소리를 왜곡하지 않는지, 민감 신호·설명 가능성·대조군·되돌리기 조건을 승인하고 실시간 생성 UI는 사전 검수 없는 범위를 좁혀야 합니다.", tags: ["#Netomi", "#적응형UI", "#개인화", "#UX거버넌스"]
  },
  {
    kind: "새 기능", title: "Figma Agent 영상 참조 — MP4를 UI 수정과 Motion 맥락으로", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-12-04", collectedAt: "2026-12-06",
    url: "https://www.figma.com/release-notes/?title=attach-videos-to-the-figma-agent", thumbnail: "https://help.figma.com/hc/article_attachments/44029810967447",
    summary: "Figma가 Design의 Agent 채팅에 최대 50MB MP4를 첨부해 화면을 새로 만들거나 수정하고 Figma Motion의 움직임 참고 자료로 사용할 수 있게 했습니다. 현재 오디오는 지원하지 않으며 원본 영상 편집·캔버스 배치·캔버스 위 영상 인식은 불가능해 채팅에 직접 첨부해야 합니다.", impact: "UI·UX와 모션 작업은 사용자 흐름·전환 영상 첨부→수정할 프레임·컴포넌트 선택→보존할 토큰·상태·타이밍 명시→Agent 결과와 원본 영상을 나란히 검수하는 순서가 적합합니다. 사람은 영상 속 의도가 정적 화면과 Motion 값으로 정확히 번역됐는지, 디자인 시스템·반응형·접근성·reduced motion을 지켰는지 확인하고 오디오·편집·권리 검토는 별도 도구와 절차로 처리해야 합니다.", tags: ["#FigmaAgent", "#영상참조", "#모션디자인", "#UI워크플로"]
  },
  {
    kind: "새 기능", title: "Figma Design in ChatGPT — 대화 옆에서 팀과 편집하는 라이브 캔버스", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-12-03", collectedAt: "2026-12-05",
    url: "https://help.figma.com/hc/en-us/articles/45488977986455-Figma-Design-in-ChatGPT", thumbnail: "https://help.figma.com/hc/article_attachments/45493151971351",
    summary: "Figma가 ChatGPT 안에서 기존 Design 파일을 라이브 캔버스로 열고 팀원의 실시간 편집을 보면서 텍스트·도형·레이아웃을 직접 수정할 수 있게 했습니다. 선택한 요소를 ChatGPT 맥락으로 전달하고 대화로 프레임·컴포넌트·베리언트·변수·Auto Layout을 만들거나 고칠 수 있습니다.", impact: "UI·UX 반복은 파일 링크로 캔버스 열기→수정 대상 선택→ChatGPT에 의도와 보존 조건 전달→팀 공동 편집→Figma 브라우저·데스크톱에서 권한과 최종 결과 확인 순으로 운영할 수 있습니다. 사람은 에이전트가 바꾼 컴포넌트 연결·변수·반응형·접근성·공유 권한을 검수하고, 코드 레이어 편집기와 파일 접근 설정은 여전히 Figma 앱에서 처리해야 합니다.", tags: ["#Figma", "#ChatGPT", "#라이브캔버스", "#협업디자인"]
  },
  {
    kind: "새 기능", title: "Canva Craft 이미지 참조 — 최대 12개 자산을 계획·합성하고 Magic Layers로 편집", category: "AI 디자인 뉴스", source: "Canva", publishedAt: "2026-12-03", collectedAt: "2026-12-05",
    url: "https://www.canva.com/newsroom/news/canva-craft-image-references/", thumbnail: "https://content-management-files.canva.com/04f5d5a8-c2b3-4339-97dc-334cb37571c2/BRCA26058BlogStatic1920x1080-01.png",
    summary: "Canva Craft가 제품 사진·인물·스케치·컬러 팔레트 등 최대 12개 참조 이미지를 한 프롬프트에 받습니다. 각 이미지의 제품·로고·텍스트·배경을 분해해 유지·수정·삭제 여부와 배치를 먼저 계획한 뒤 합성하며, 결과는 Magic Layers로 편집 가능한 요소로 전환할 수 있습니다.", impact: "브랜드 콘텐츠 제작은 승인된 제품·로고·스타일 참조 수집→레이아웃·카피 역할 지정→Craft 합성→Magic Layers 분리→채널별 편집 순서가 적합합니다. 사람은 원본별 사용 권리, 제품 형태·라벨·로고의 정확성, 참조 간 우선순위, 타이포 가독성·브랜드 일관성을 확인하고 API 자동화에서도 최종 산출물을 승인해야 합니다.", tags: ["#CanvaCraft", "#참조이미지", "#MagicLayers", "#브랜드콘텐츠"]
  },
  {
    kind: "새 기능", title: "Framer Agent-Friendly Comments — 피드백을 에이전트가 브랜치에 바로 적용", category: "AI 디자인 뉴스", source: "Framer", publishedAt: "2026-12-02", collectedAt: "2026-12-04",
    url: "https://www.framer.com/updates/agent-friendly-comments", thumbnail: "https://framerusercontent.com/images/Jn1HjTZuwcxV7cUxpDg1HGsmZw.jpg?width=1600&height=900",
    summary: "Framer가 댓글의 ‘Apply with agent’를 눌러 피드백을 Agent가 캔버스에 직접 반영하는 기능을 공개했습니다. 이미지 첨부, 브랜치별 댓글 필터, 실시간 동기화와 브랜치 병합 시 댓글 이동을 지원하며 같은 댓글을 Automations·Slack Agent·MCP 클라이언트에서도 사용할 수 있습니다.", impact: "웹 UI 검수는 브랜치에 화면 캡처와 수정 의도를 댓글로 기록→Agent로 적용→미리보기에서 비교→승인 후 병합 순으로 연결할 수 있습니다. 사람은 댓글 해석이 원래 의도와 맞는지, 컴포넌트·토큰과 반응형 구간을 보존했는지, 접근성·모션·콘텐츠가 다른 화면에 회귀를 만들지 않았는지 실제 캔버스와 브랜치 미리보기에서 확인해야 합니다.", tags: ["#Framer", "#AIAgent", "#디자인리뷰", "#브랜치워크플로"]
  },
  {
    kind: "실무 사례", title: "Figma 디자인 시스템 드리프트 방지 — 에이전트가 토큰·컴포넌트 연결을 보존하게 하는 법", category: "AI 디자인 뉴스", source: "Figma", publishedAt: "2026-12-03", collectedAt: "2026-12-04",
    url: "https://www.figma.com/blog/how-to-prevent-drift-in-your-design-system/", thumbnail: "https://cdn.sanity.io/images/599r6htc/regionalized/30b894a6f717e394f1d8696836fe89659ebedea3-3264x1836.png?w=1200&q=70&fit=max&auto=format",
    summary: "Figma가 생성 코드가 겉보기에는 같아도 변수 바인딩·공용 컴포넌트·제품 정책을 잃는 디자인 시스템 드리프트를 막는 절차를 공개했습니다. 토큰·컴포넌트·조합 규칙·제품 정책·엔지니어링 관례를 문서화하고 MCP·Code Connect·Guidelines로 전달한 뒤 작은 컴포넌트부터 양쪽 결과를 대조합니다.", impact: "디자인 시스템 적용은 원본의 모든 상태·베리언트 토큰 바인딩 감사→기존 코드 컴포넌트와 Guidelines·Code Connect 제공→작은 예제 생성→Figma 인스턴스와 코드 import·토큰 참조 대조→lint·타입·테스트로 반복 검사 순서가 적합합니다. 사람은 시각적 유사성만 보지 말고 중첩 인스턴스, 지원 상태, 키보드 상호작용, 접근성, 버전·통합 정책과 예외 판단을 승인해야 합니다.", tags: ["#FigmaMCP", "#CodeConnect", "#디자인시스템", "#에이전트검수"]
  },
  {
    kind: "리서치·업계 동향", title: "Figma 멀티플레이어 에이전트 보안 — 사용자별 샌드박스·파일 범위·송신 제한", category: "UI·UX 뉴스", source: "Figma", publishedAt: "2026-12-02", collectedAt: "2026-12-04",
    url: "https://www.figma.com/blog/how-we-secure-figmas-multiplayer-agent-platform/", thumbnail: "https://cdn.sanity.io/images/599r6htc/regionalized/88e8f17e4688cf012e6797d62355ac99d8d4049c-3264x1836.jpg?w=1200&q=70&fit=max&auto=format",
    summary: "Figma가 Make와 Figma Agent의 공유 파일에서 사용자마다 별도 샌드박스를 두고, 프롬프트마다 짧게 유효한 파일 범위 토큰을 발급하며, MCP·모델·백엔드 권한과 외부 송신을 신뢰 영역에서 제한하는 구조를 공개했습니다. 암호화해 샌드박스에 묶은 토큰 도입 뒤 복사 토큰 악용이 중단됐다고 설명합니다.", impact: "AI 디자인 운영은 파일·브랜치별 권한 정의→사용자별 MCP 연결과 최소 도구 허용→외부 인터넷·송신 대상 제한→실행 로그·변경 주체 확인 순으로 설계할 근거가 생겼습니다. 디자인·보안 책임자는 커넥터 OAuth 범위, 공유 파일의 비신뢰 콘텐츠, 외부 업로드, 크레딧·변경 귀속, 관리자 allowlist와 비상 차단을 사람이 승인하고 정기 감사해야 합니다.", tags: ["#FigmaAgent", "#MCP보안", "#권한설계", "#AI거버넌스"]
  },
  {
    kind: "새 기능", title: "Webflow MCP 2.3 — 공유 라이브러리·캠페인·성능 결과를 에이전트에서", category: "AI 디자인 뉴스", source: "Webflow", publishedAt: "2026-12-02", collectedAt: "2026-12-03",
    url: "https://webflow.com/updates/mcp-libraries-app-cards", thumbnail: "https://cdn.prod.website-files.com/687e8d1b96312cc631cafec7/6b0ecf43d31766b34e605f05_MCP%202.3.png",
    summary: "Webflow MCP가 공유 라이브러리 사용, 컴포넌트 링크·컬렉션 필터·정렬 속성 설정, 슬롯 내부 요소 읽기, 사이트 성능 감사, 캠페인 생성·개인화·결과 확인을 지원합니다. CMS 표·Analyze 차트·에셋 갤러리·페이지 카드는 Claude·Grok Build·ChatGPT의 사이드 패널과 전체 화면에 표시할 수 있습니다.", impact: "웹 제작은 공유 라이브러리와 컴포넌트 규칙 확인→에이전트로 페이지·캠페인 초안 생성→성능 감사와 결과 카드 확인→Webflow 캔버스에서 승인 순으로 연결할 수 있습니다. 사람은 컴포넌트 속성·슬롯 제약, 반응형 레이아웃, 타깃 조건, 접근성, 분석 지표와 게시 범위를 검수해야 합니다.", tags: ["#WebflowMCP", "#공유라이브러리", "#웹디자인", "#캠페인운영"]
  },
  {
    kind: "새 기능", title: "Framer MCP 현지화 — 외부 AI 도구에서 다국어 사이트 번역", category: "AI 디자인 뉴스", source: "Framer", publishedAt: "2026-12-02", collectedAt: "2026-12-03",
    url: "https://www.framer.com/updates/localization-via-mcp", thumbnail: "https://framerusercontent.com/images/5KMXXT584lQQVmrjeyMHagy86FU.png?lossless=1&width=1600&height=900",
    summary: "Framer MCP가 현지화를 지원해 Codex·Claude·Cursor 같은 외부 AI 도구에서 Framer 사이트의 번역 작업을 실행할 수 있게 됐습니다. Framer 내부 Agent의 AI 현지화 기능도 함께 확장됐습니다.", impact: "현지화는 원문·대상 로케일·브랜드 용어 규칙 지정→MCP로 번역 적용→Localization 화면에서 검토→게시 순으로 운영할 수 있습니다. 사람은 고유명사와 UX 카피, 줄바꿈·텍스트 확장, RTL·지역 형식, 이미지 대체 텍스트, 현지화된 경로와 검색 노출을 언어별 실제 화면에서 확인해야 합니다.", tags: ["#FramerMCP", "#현지화", "#UX라이팅", "#다국어웹"]
  },
  {
    kind: "새 기능", title: "Framer Agent 디자인 컨트롤 — 대화 안에서 간격·색·폰트·모션을 직접 조정", category: "AI 디자인 뉴스", source: "Framer", publishedAt: "2026-11-30", collectedAt: "2026-12-02",
    url: "https://www.framer.com/updates/agents-design-controls", thumbnail: "https://framerusercontent.com/images/HdU9n56zhBEIUXFdTprwfuDYXAE.png?width=1600&height=900",
    summary: "Framer Agent가 시각 변경 요청에 Properties 패널과 같은 간격·색·폰트·그림자·트랜지션 컨트롤을 채팅 안에 표시하고, 여러 레이어를 동시에 조정하는 맞춤 컨트롤도 만들 수 있게 됐습니다.", impact: "웹 UI 탐색은 에이전트에 방향을 요청한 뒤 수치 컨트롤로 토큰 후보를 미세 조정하고, 반복 요소에 같은 값을 적용하는 순서로 짧아집니다. 사람은 반응형 구간, 디자인 시스템 변수 연결, 대비·포커스, 모션 감소 설정과 전체 페이지 일관성을 캔버스와 실제 미리보기에서 검수해야 합니다.", tags: ["#Framer", "#AI에이전트", "#디자인컨트롤", "#웹디자인"]
  },
  {
    kind: "리서치·업계 동향", title: "Figma 호주 AI 협업 조사 — 생성량보다 수정 비용·사람 승인에 병목", category: "AI 디자인 뉴스", source: "Figma", publishedAt: "2026-12-01", collectedAt: "2026-12-02",
    url: "https://www.figma.com/blog/australia-team-collaboration-ai-adoption/", thumbnail: "https://cdn.sanity.io/images/599r6htc/regionalized/bbbd715863ae9596492a6b6eda14af49a9b802de-2400x1260.png?w=1200&q=70&fit=max&auto=format",
    summary: "Figma와 YouGov가 호주 지식근로자 1,012명과 의사결정자 200명을 조사한 결과, 리더의 78%는 AI 이후 산출량 증가를 봤지만 59%는 AI 결과 수정이 가장 많은 시간을 쓰는 일 중 하나라고 답했습니다. 응답자는 업무 시간의 33%를 AI 생성물 제작·검토에 쓰고, 27~28%는 문서화된 사람 승인 없이 결과를 공개한 경험이 있다고 답했습니다.", impact: "AI 제작 효율을 생성량만으로 평가하지 말고 수정 시간, 디자인 시스템 이탈, 승인 기록, 최종 품질을 함께 측정해야 합니다. UI·브랜드·콘텐츠 팀은 에이전트 초안→동료 비평→접근성·브랜드 검사→책임자 승인 순서를 고정하고, 사람의 취향·판단이 필요한 차별화 구간을 자동화 범위 밖에 남길 근거로 활용할 수 있습니다.", tags: ["#Figma", "#AI협업", "#사람검수", "#디자인운영"]
  },
  {
    kind: "리서치·업계 동향", title: "Canva Cut Through 2026 — AI 대량 제작 시대의 브랜드 일관성 격차", category: "디자인 일반", source: "Canva", publishedAt: "2026-12-01", collectedAt: "2026-12-02",
    url: "https://www.canva.com/newsroom/news/cut-through-report-1/", thumbnail: "https://content-management-files.canva.com/bffb1947-5d9c-437a-a7ae-d75a0d19dbf7/B2BC26031-CutThrough-Newsroom01-Banner.png",
    summary: "Canva와 Harris Poll이 7개 시장 2,827명을 조사한 결과, 소비자 74%는 지나치게 AI 생성처럼 보이는 브랜드에 흥미를 잃고 79%는 손으로 만든 듯 인간적인 콘텐츠에 끌린다고 답했습니다. 리더의 92%가 브랜드 일관성을 중요 과제로 보지만 가이드·승인 템플릿·교육·공용 자산 라이브러리를 갖춘 조직은 절반 안팎에 머물렀습니다.", impact: "AI로 콘텐츠 수량을 늘리기 전에 브랜드 가이드→승인 템플릿→공용 자산→비디자이너 교육→최종 크리에이티브 검수 순으로 기반을 구축해야 합니다. 브랜드·콘텐츠 팀은 생성물의 톤·시각 차별성·채널 일관성을 사람이 승인하고, 생산량 외에 수정률·정렬 속도·신뢰 지표를 함께 추적할 근거로 쓸 수 있습니다.", tags: ["#Canva", "#브랜드일관성", "#AI콘텐츠", "#디자인리서치"]
  },
  {
    kind: "새 기능", title: "Figma 워크스페이스 배포 — 템플릿·에이전트 스킬을 조직 단위 자산으로", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-11-30", collectedAt: "2026-12-01",
    url: "https://help.figma.com/hc/en-us/articles/40283639496599-Create-and-manage-custom-skills-in-Figma", thumbnail: "https://help.figma.com/hc/article_attachments/42695051528343",
    summary: "Figma가 Enterprise 플랜에서 FigJam·Slides·Make 템플릿과 커스텀 에이전트 스킬을 기존 팀·조직 범위에 이어 워크스페이스에도 게시하는 기능을 배포했습니다. 원본 파일의 위치와 공유 권한이 배포 범위를 결정하며, 게시한 자산은 Manage skills에서 업데이트·비활성화·배포 해제할 수 있습니다.", impact: "디자인 조직은 비평·UX 카피·접근성·디자인 시스템 감사 스킬을 팀 실험→워크스페이스 표준→조직 공통 자산 순으로 승격시키고, 소스 파일·소유자·버전·적용 대상을 함께 관리할 수 있습니다. 사람은 게시 전에 지침의 브랜드 톤·접근성 기준, 커넥터 권한, 단일 프롬프트에서 첫 번째 스킬만 호출되는 제약, 템플릿의 반응형·디자인 토큰 재현도를 검수해야 합니다.", tags: ["#FigmaSkills", "#워크스페이스", "#디자인시스템", "#AI거버넌스"]
  },
  {
    kind: "새 기능", title: "Claude Code MCP 스킬 — 서버가 제공한 디자인 절차를 / 메뉴에서 직접 호출", category: "AI 디자인 뉴스", source: "Anthropic GitHub", publishedAt: "2026-11-25", collectedAt: "2026-11-27",
    url: "https://github.com/anthropics/claude-code/releases/tag/v2.1.332", thumbnail: "https://opengraph.githubassets.com/1/anthropics/claude-code",
    summary: "Anthropic 공식 Claude Code v2.1.332가 연결된 MCP 서버가 제공하는 스킬을 베타로 불러와 `/` 메뉴에 `server:skill` 형식으로 표시하고, 스킬 로딩 중 인라인 셸 명령을 `PreSkillShellCommand` 훅으로 거부할 수 있게 했습니다. Claude Code는 상업 약관 적용 소프트웨어이며 저장소 코드는 재배포형 오픈소스 라이선스가 아닙니다.", impact: "Claude Code를 최신 버전으로 갱신한 뒤 신뢰할 MCP 서버 연결→`server:skill`의 출처·유지보수·권한 확인→frontend-design→critique→accessibility→handoff 순으로 호출하면 서버가 제공한 지침·리소스를 입력으로 코드·디자인 산출물을 만들 수 있습니다. 베타 기능이고 연결된 서버에만 의존하므로 사람은 서버 신뢰도, 셸 명령, 디자인 시스템 일치, 시각 품질·접근성·개발 사양을 단계마다 승인해야 합니다.", tags: ["#ClaudeCode", "#MCP", "#AgentSkills", "#디자인워크플로"]
  },
  {
    kind: "새 기능", title: "Framer Automations — 사이트 이벤트·커넥터를 에이전트 실행으로 연결", category: "AI 디자인 뉴스", source: "Framer", publishedAt: "2026-11-24", collectedAt: "2026-11-25",
    url: "https://www.framer.com/academy/lessons/automations-connectors-slack", thumbnail: "https://framerusercontent.com/images/RctzP34lp9oB9qXjjjI6qh9jcHc.jpg?height=2160&width=3840",
    summary: "Framer가 저장한 프롬프트를 일정·게시·배포·브랜치 병합·댓글·A/B 테스트·폼 제출로 실행하는 Automations와 Notion·Slack 커넥터, Slack에서 분석 조회와 CMS 수정을 요청하는 Framer Agent 흐름을 공개했습니다.", impact: "반복 작업은 Agent 채팅에서 먼저 검증한 뒤 정확한 페이지·CMS·기간·출력 형식으로 범위를 좁혀 자동화하고, 필요한 Edit·Publish·Code 권한만 켜는 순서가 안전합니다. 디자이너는 첫 수동 실행과 Runs 기록을 확인하고, Slack에서 받은 CMS·레이아웃 변경은 브랜치 미리보기와 캔버스에서 사람이 검수한 뒤 병합·게시해야 합니다.", tags: ["#Framer", "#자동화", "#커넥터", "#웹운영"]
  },
  {
    kind: "새 기능", title: "Illustrator AI Assistant — 프리플라이트·레이어 정리·반복 제작을 스킬로", category: "AI 디자인 뉴스", source: "Adobe", publishedAt: "2026-11-23", collectedAt: "2026-11-30",
    url: "https://helpx.adobe.com/illustrator/desktop/use-ai-assistant/automate-tasks-using-ai-assistant.html", thumbnail: "https://helpx-prod.scene7.com/is/image/HelpxProdLoc/Ai-Illustrator-Assistant-?$pjpeg$=&jpegSize=300&wid=1920",
    summary: "Adobe가 Illustrator AI Assistant 베타에 자연어 기반 다단계 제작 자동화와 재사용 Skills를 공개했습니다. 첨부 파일의 스타일 자원 추출, CSV·XLSX 기반 아트보드 변형, 인쇄 프리플라이트, 레이어·아트보드 정리, 벡터 생성·리컬러·내보내기를 실행하고 작업 단계와 확인 요청을 패널에서 검토할 수 있습니다.", impact: "실무에서는 원본 파일·브리프 연결→Assistant steps로 실행 계획 확인→프리플라이트·레이어 정리 같은 제한된 작업 실행→반복 절차를 `/` 스킬로 저장→결과 검수 순으로 쓰는 편이 안전합니다. 사람은 색상 모드·별색·폰트·오버프린트·재단선, 레이어 네이밍, 생성 벡터 품질, 현지화 문구와 내보내기 경로를 승인해야 하며 같은 오브젝트를 동시에 편집하지 않아야 합니다.", tags: ["#Illustrator", "#AIAssistant", "#프리플라이트", "#디자인자동화"]
  },
  {
    kind: "새 기능", title: "Canva MCP 영상 생성 — 채팅의 브리프를 편집 가능한 브랜드 영상으로", category: "AI 디자인 뉴스", source: "Canva", publishedAt: "2026-11-23", collectedAt: "2026-11-25",
    url: "https://www.canva.com/newsroom/news/canva-mcp-video-generation/", thumbnail: "https://content-management-files.canva.com/04d1eed5-8056-4943-891c-c0b742ac5e45/Canva_VideoGen_Newsroom_Banner_2880x880_A_centre-safe.png",
    summary: "Canva가 Claude·ChatGPT의 MCP 연결에서 브랜드 자산과 브리프로 Seedance 2.5 기반 영상을 만들고, 생성 전 타임라인 계획 승인·제품 참조 고정·Magic Layers·배경 제거·사이드 패널 편집을 거쳐 Canva 영상 편집기로 넘기는 기능을 공개했습니다.", impact: "콘텐츠 제작은 채널·길이·제품 기준이 담긴 브리프→브랜드 자산 첨부→샷별 시간 계획 승인→생성→자막·레이아웃·레이어 편집 순으로 구성할 수 있습니다. 사람은 생성 전에 메시지와 샷 구성을 승인하고, 이후 제품 형태·라벨·브랜드 톤·접근 가능한 자막·사용 권리를 검수해야 합니다.", tags: ["#CanvaMCP", "#영상생성", "#MagicLayers", "#브랜드콘텐츠"]
  },
  {
    kind: "제품 소식", title: "Canva MCP 정식 공개 — 디자인·이미지·영상 도구를 에이전트 인프라로", category: "AI 디자인 뉴스", source: "Canva", publishedAt: "2026-11-23", collectedAt: "2026-11-25",
    url: "https://www.canva.com/newsroom/news/canva-mcp-update/", thumbnail: "https://content-management-files.canva.com/2ba5ed0b-fb50-4b28-b485-2104e0f2db67/Canva_MCP_Newsroom_Banner_2880x880_A_centre-safe.png",
    summary: "Canva가 대기 명단 없이 MCP를 정식 공개하고 디자인·이미지·영상 생성, 배경 제거, Magic Layers, 리사이즈·내보내기를 에이전트에 제공했습니다. 예측 가능한 REST API, 반복 작업용 CLI, 서비스 계정과 Canva Craft API·MCP 접근도 함께 발표했습니다.", impact: "탐색형 제작은 Developer Portal에서 직접 URL을 등록한 MCP로, 고정된 입력·출력은 REST API로, 대량 Autofill은 CLI·서비스 계정으로 분리하는 기준이 생겼습니다. 디자인 시스템·브랜드 팀은 편집 가능한 결과와 템플릿·브랜드 키트 연결을 확인하고, 인증 범위·사용량·비용·현지화·최종 내보내기를 사람이 승인하는 거버넌스를 함께 설계해야 합니다.", tags: ["#CanvaMCP", "#디자인API", "#CanvaCraft", "#에이전트워크플로"]
  },
  {
    kind: "새 기능", title: "Figma Agent in Slides — 소스·브랜드 템플릿에서 검수 가능한 덱으로", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-11-23", collectedAt: "2026-11-24",
    url: "https://help.figma.com/hc/en-us/articles/42091139542679-Work-with-the-Figma-agent-in-slide-decks", thumbnail: "https://help.figma.com/hc/article_attachments/45138823162391",
    summary: "Figma가 Slides 에이전트를 유료 플랜에 정식 공개해 문서·데이터·공개 URL·Figma 파일을 바탕으로 발표 개요를 만들고, 사용자가 개요를 승인한 뒤 덱을 생성·편집하도록 했습니다. 브랜드 템플릿, 발표자 노트, 다중 채팅, 선택 영역 수정과 MCP 커넥터·스킬도 지원합니다.", impact: "발표 제작은 원자료·청중·목적 지정→에이전트의 핵심 주장·개요 검토→브랜드 템플릿 적용→슬라이드별 카피·레이아웃 수정→발표자 노트·출처 검수 순으로 운영할 수 있습니다. 사람은 템플릿 재현도, 차트 값·비율, 복잡한 다이어그램 연결, 출처 정확성, 접근성과 발표 흐름을 최종 확인해야 합니다.", tags: ["#FigmaSlides", "#FigmaAgent", "#프레젠테이션", "#브랜드템플릿"]
  },
  {
    kind: "실무 사례", title: "Codex Ultrafast — 큰 생성보다 짧은 UI 피드백 루프로 몰입 유지", category: "AI 디자인 뉴스", source: "OpenAI Developers", publishedAt: "2026-11-20", collectedAt: "2026-11-24",
    url: "https://developers.openai.com/blog/how-i-stay-in-the-flow-with-ultrafast", thumbnail: "https://developers.openai.com/images/blog/how-i-stay-in-the-flow-with-ultrafast/cover.webp",
    summary: "OpenAI 개발자가 Codex Ultrafast로 UI를 한 번에 완성시키는 대신 작은 시각 수정 요청을 수초 단위로 반복한 작업법을 공개했습니다. 인앱 브라우저·핫 리로드·화면 주석·음성 입력을 함께 쓰고, 슬라이드와 문서도 한 화면·한 문단씩 검토하며 수정합니다.", impact: "UI 제작은 러프 화면→인앱 미리보기→주석이 붙은 단일 수정→사람의 즉시 시각 판단→다음 수정→마지막 테스트 순으로 나누는 편이 적합합니다. 디자이너는 색·간격·모션의 의도, 반응형·접근성, 디자인 시스템 일치 여부를 매 반복에서 확인하고, 빌드·테스트·이미지 생성처럼 도구 대기가 큰 작업은 Ultrafast의 체감 이득과 분리해 판단해야 합니다.", tags: ["#Codex", "#Ultrafast", "#UI반복", "#디자인검수"]
  },
  {
    kind: "실무 사례", title: "Figma Specs·Agent — 흩어진 제품 맥락을 검수 가능한 구현 계획으로", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-11-20", collectedAt: "2026-11-22",
    url: "https://www.figma.com/blog/workflow-lab-specs-and-the-figma-agent/", thumbnail: "https://cdn.sanity.io/images/599r6htc/regionalized/cd07278409c7dde6161b239b5719090d5e74ae22-512x512.jpg?auto=format&fit=max&h=512&q=75&w=512",
    summary: "Figma가 Specs와 Agent를 이용해 PRD·Hex 사용 데이터·FigJam 흐름도·주석이 달린 디자인·인터랙티브 코드 레이어·디자인 시스템 지침을 하나의 구현 계획으로 합치는 샘플 워크플로를 공개했습니다. 검토된 계획 링크는 MCP를 통해 Codex가 관련 화면과 컴포넌트 맥락까지 함께 읽을 수 있습니다.", impact: "제품 계획은 데이터 근거→기술·디자인 맥락 수집→`build-implementation-plan` 스킬 실행→사람의 코멘트·수정→코딩 에이전트 전달 순으로 운영할 수 있습니다. 디자이너와 엔지니어는 생성 계획의 컴포넌트 상태, 현지화·통화, 접근성, 테스트·관측성, 단계적 출시 조건을 직접 확인하고 승인해야 합니다.", tags: ["#FigmaSpecs", "#FigmaAgent", "#디자인시스템", "#제품핸드오프"]
  },
  {
    kind: "새 기능", title: "Adobe Express AI Assistant — 대화형 생성·브랜드 검사·레이어 내보내기", category: "AI 디자인 뉴스", source: "Adobe", publishedAt: "2026-11-19", collectedAt: "2026-11-23",
    url: "https://helpx.adobe.com/express/web/whats-new/release-notes.html", thumbnail: "https://helpx-prod.scene7.com/is/image/HelpxProd/whats-new-generate-design-express?$png$=&jpegSize=200&wid=1201",
    summary: "Adobe Express가 대화형 AI Assistant로 디자인 생성·레이아웃 수정·이미지 리스타일을 지원하고, PDF·이미지에서 색상·서체·로고·브랜드 보이스를 추출해 브랜드를 만들며 로고·색·서체 준수 여부를 검사하는 기능을 11월 릴리스에 추가했습니다. 결과는 레이어가 유지된 PSD와 IDML로 내보낼 수 있습니다.", impact: "브랜드 콘텐츠는 원본 자산에서 규칙 추출→AI Assistant로 초안 생성·수정→Brand check로 로고·색·서체 검증→Photoshop·InDesign에서 정밀 편집 순으로 운영할 수 있습니다. 사람은 추출된 브랜드 보이스, 레이아웃 계층, 접근성, 라이선스와 최종 산출물의 레이어 구조를 직접 확인해야 합니다.", tags: ["#AdobeExpress", "#AIAssistant", "#브랜드검사", "#편집워크플로"]
  },
  {
    kind: "새 기능", title: "Figma Agent in FigJam — 워크숍에서 여정맵·스펙·다음 행동까지", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-11-19", collectedAt: "2026-11-23",
    url: "https://help.figma.com/hc/en-us/articles/42091138637079-Work-with-the-Figma-agent-in-FigJam-boards", thumbnail: "https://help.figma.com/hc/article_attachments/45098153060759",
    summary: "Figma가 FigJam에서 에이전트를 기본 AI 작업 방식으로 확장해 보드·다이어그램 생성, 스티키·댓글 요약, 리서치 기반 여정맵, 편집 가능한 스펙과 다음 행동 작성을 지원합니다. 파일·이미지·스킬과 20개 이상의 검증된 커넥터를 맥락으로 붙이고 여러 채팅을 동시에 실행할 수 있습니다.", impact: "UX 워크숍은 원자료·정량 데이터 연결→에이전트로 군집화·여정맵·결정사항 초안 생성→팀 코멘트→스펙 전환 순으로 진행할 수 있습니다. 사람은 누락된 리서치 근거와 드롭오프 해석, 표·차트 정확성, 위젯·벡터·커스텀 폰트 제한, 결정과 담당자 배정을 다시 검수해야 합니다.", tags: ["#FigJam", "#FigmaAgent", "#UX리서치", "#워크숍"]
  },
  {
    kind: "새 기능", title: "Figma Agent in Dev Mode — 디자인 비교에서 코드·에셋 전달까지", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-11-19", collectedAt: "2026-11-21",
    url: "https://help.figma.com/hc/en-us/articles/37998629035799-Work-with-the-Figma-agent-in-design-files", thumbnail: "https://help.figma.com/hc/article_attachments/44029810967447",
    summary: "Figma가 Dev Mode에서 에이전트가 디자인을 읽고 설명하며, 버전별 시각 차이를 비교하고 CSS·React 코드 조각과 일괄 에셋 다운로드 링크를 제공하도록 확장했습니다.", impact: "핸드오프는 에이전트에게 컴포넌트 상태·변수·상호작용을 먼저 요약하게 한 뒤 버전 차이→구현 가이드→에셋 목록 순으로 진행하면 효율적입니다. 다만 생성된 코드는 실제 디자인 시스템 토큰·반응형 규칙·접근성과 맞는지 디자이너와 엔지니어가 다시 검수해야 합니다.", tags: ["#FigmaAgent", "#DevMode", "#디자인핸드오프", "#버전비교"]
  },
  {
    kind: "제품 소식", title: "Project Genie 4 — 프롬프트로 실시간 편집하는 인터랙티브 월드", category: "AI 디자인 뉴스", source: "Google DeepMind", publishedAt: "2026-11-18", collectedAt: "2026-11-21",
    url: "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/genie-4-now-available-project-genie/", thumbnail: "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/resized_ProjectGenie_Thumbnail_v02.width-1300.png",
    summary: "Google이 AI Ultra 구독자에게 Genie 4와 Project Genie 에이전트를 공개했습니다. 사용자는 자연어로 월드의 날씨·캐릭터·행동을 탐색 중에 바꾸고, 실시간 네이티브 오디오와 갤러리 공유·리믹스를 이용할 수 있습니다.", impact: "공간형 UI나 인터랙티브 브랜드 경험은 시작 이미지→세계관·시각 규칙→이벤트·전환→오디오 피드백 순으로 프로토타입할 수 있습니다. 사람은 물리 일관성, 멀미·가독성, 캐릭터·브랜드 일관성, 생성 오디오의 타이밍과 안전성을 세션 단위로 다시 테스트해야 합니다.", tags: ["#ProjectGenie", "#Genie4", "#인터랙티브월드", "#공간UX"]
  },
  {
    kind: "새 기능", title: "Canva AI Controls — 생성 기능과 AI 콘텐츠 노출을 사용자가 분리 제어", category: "AI 디자인 뉴스", source: "Canva", publishedAt: "2026-11-19", collectedAt: "2026-11-20",
    url: "https://www.canva.com/newsroom/news/ai-controls-canva/", thumbnail: "https://content-management-files.canva.com/fbe5cbd3-16ba-4555-9cdc-f93c8ff96490/BRCA26057_AI_Off_Switch_Newsroom_Banner.png",
    summary: "Canva가 Free·Pro 사용자에게 생성형 AI 기능 전체를 켜거나 끄는 설정과, 라이브러리 검색·추천에서 AI 생성 콘텐츠 비중을 줄이는 설정을 추가했습니다. 배경 제거·Magic Grab 같은 기존 콘텐츠 보조 편집은 생성 AI를 꺼도 계속 사용할 수 있습니다.", impact: "팀의 생성 도입 여부를 하나의 찬반 선택으로 다루지 않고, 생성과 보조 편집을 분리해 작업 규칙을 정할 수 있습니다. 브랜드·콘텐츠 운영에서는 AI 사용 고지, 라이브러리 소싱 기준, 최종 시각물의 사람 검수를 별도 체크포인트로 두는 기준이 됩니다.", tags: ["#Canva", "#AI거버넌스", "#콘텐츠소싱", "#디자인운영"]
  },
  {
    kind: "리서치·업계 동향", title: "Canva 2027 디자인 트렌드 — 생성의 평준화에 맞선 물성·개성 신호", category: "디자인 일반", source: "Canva", publishedAt: "2026-11-18", collectedAt: "2026-11-20",
    url: "https://www.canva.com/newsroom/news/canva-2027-design-trends/", thumbnail: "https://content-management-files.canva.com/66308a25-c19a-4aa5-93db-96d66e59ec34/BRCA26044_Newsroom_Article_1_Banner_2880x880.png",
    summary: "Canva가 수백만 건의 검색·템플릿·요소 사용 데이터를 바탕으로 Archive Era, Codebreaking, Slow Burn, Rebel by Design, Wonderstruck의 다섯 2027 디자인 경향과 각 실행용 디자인 키트를 공개했습니다. ‘whimsy’ 검색은 720%, ‘vibe coding’은 334%, ‘junk journal’은 249% 증가했다고 밝혔습니다.", impact: "브랜드와 콘텐츠의 시각 방향을 정할 때 AI 생성물의 매끈한 균질성 대신 기록성·제작 흔적·개인적 관점·코드를 재료로 쓰는 표현을 가설로 둘 수 있습니다. 다만 트렌드를 그대로 복제하지 말고 타깃·접근성·브랜드 자산과의 적합성을 사람이 검토한 뒤 무드보드와 컴포넌트 실험으로 검증해야 합니다.", tags: ["#디자인트렌드", "#브랜드전략", "#콘텐츠디자인", "#AI시대의디자인"]
  },
  {
    kind: "새 기능", title: "Figma AI 이미지 다중 생성 — 한 프롬프트로 모델·결과를 나란히 비교", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-11-18", collectedAt: "2026-11-19",
    url: "https://help.figma.com/hc/en-us/articles/24004542669463-Generate-and-edit-images-with-Figma-AI", thumbnail: "https://help.figma.com/hc/article_attachments/36912269499671",
    summary: "Figma가 Make image와 Edit image에서 하나의 모델로 2·4·6개 이미지를 동시 생성하거나, 최대 세 개 모델에 같은 프롬프트를 보내 각 모델의 결과를 한 번에 비교하는 기능을 추가했습니다.", impact: "아트 디렉션 탐색에서 프롬프트를 반복해 바꾸기보다 같은 조건의 다중 안과 모델별 해석을 동일 캔버스에서 비교할 수 있어, 브랜드 비주얼의 선택 근거와 탐색 속도를 함께 개선할 수 있습니다.", tags: ["#FigmaAI", "#이미지생성", "#모델비교", "#아트디렉션"]
  },
  {
    kind: "새 기능", title: "Figma OAuth·MCP 허용 목록 — 에이전트 접속을 조직 단위로 승인", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-11-17", collectedAt: "2026-11-19",
    url: "https://help.figma.com/hc/en-us/articles/44716871463319-Manage-OAuth-apps-and-MCP-clients-for-your-organization", thumbnail: "https://help.figma.com/hc/article_attachments/44800167121943",
    summary: "Figma가 Organization·Enterprise 관리자가 Cursor와 Claude Code 같은 MCP 클라이언트를 포함한 OAuth 앱의 접속을 허용 목록으로 관리하고, 요청한 권한 범위를 검토·승인·철회하는 Extensions 관리 흐름을 추가했습니다.", impact: "디자인 파일과 컴포넌트를 읽는 AI 에이전트를 팀에 도입할 때 도구별 허용 여부와 읽기·쓰기 권한을 조직 정책으로 통제할 수 있어, 디자인 시스템 자산의 보안과 AI 작업 거버넌스를 구체적으로 설계할 수 있습니다.", tags: ["#FigmaMCP", "#OAuth", "#AI거버넌스", "#디자인시스템"]
  },
  {
    kind: "새 기능", title: "Claude Code Frontend Design — 전형적인 AI UI를 피하는 공식 디자인 스킬", category: "AI 디자인 뉴스", source: "Anthropic GitHub", publishedAt: "2026-10-26", collectedAt: "2026-11-19",
    url: "https://github.com/anthropics/claude-code/blob/main/plugins/frontend-design/README.md", thumbnail: "https://opengraph.githubassets.com/1/anthropics/claude-code",
    summary: "Anthropic의 Claude Code 공식 frontend-design 플러그인은 제작 물성과 사용자를 먼저 정의한 뒤 의도적인 타이포그래피·팔레트·레이아웃·모션을 선택하고, 반응형·키보드 포커스·reduced motion과 스크린샷 자가 비평까지 수행하도록 안내합니다.", impact: "랜딩 페이지는 주제의 세계관과 히어로를, 제품 UI는 상태·빈 화면·오류 카피를 포함해 요청하고 결과 스크린샷을 다시 비평하게 하면, 생성 코드의 시각적 평준화를 줄이고 접근성·콘텐츠 완성도를 함께 검수할 수 있습니다.", tags: ["#ClaudeCode", "#FrontendDesign", "#AgentSkill", "#UI자가비평"]
  },
  {
    kind: "제품 소식", title: "Anthropic Design Plugin — 비평·디자인 시스템·UX 카피를 묶은 오픈소스", category: "AI 디자인 뉴스", source: "Anthropic GitHub", publishedAt: "2026-09-21", collectedAt: "2026-11-19",
    url: "https://github.com/anthropics/knowledge-work-plugins/blob/main/design/README.md", thumbnail: "https://opengraph.githubassets.com/1/anthropics/knowledge-work-plugins",
    summary: "Anthropic의 Apache-2.0 knowledge-work-plugins 저장소가 디자인 비평, 디자인 시스템 감사, UX 카피, 개발 핸드오프, WCAG 2.1 AA 접근성 검사, 사용자 리서치 합성을 하나의 design 플러그인 워크플로로 공개했습니다.", impact: "Figma 링크나 스크린샷을 `/critique`로 비평한 뒤 `/design-system audit`, `/ux-copy`, `/handoff`, `/accessibility`를 같은 자료에 연속 적용하면, 화면 품질·토큰·상태·카피·개발 사양을 하나의 검수 루프로 관리할 수 있습니다.", tags: ["#ClaudeDesign", "#디자인비평", "#UXWriting", "#오픈소스"]
  },
  {
    kind: "제품 소식", title: "Anthropic Agent Skills 저장소 — 디자인·문서·MCP 스킬의 공식 오픈소스 카탈로그", category: "AI 디자인 뉴스", source: "Anthropic GitHub", publishedAt: "2026-09-03", collectedAt: "2026-11-19",
    url: "https://github.com/anthropics/skills", thumbnail: "https://opengraph.githubassets.com/1/anthropics/skills",
    summary: "Anthropic이 Apache-2.0 Agent Skills 저장소에 frontend-design, canvas-design, brand-guidelines, theme-factory, skill-creator, MCP builder, 웹앱 테스팅과 PDF·Word·PowerPoint·Excel 스킬, SKILL.md 템플릿과 표준 사양을 공개했습니다.", impact: "팀의 반복 업무를 바로 새로 쓰기보다 유사한 공식 스킬의 SKILL.md·scripts·references 구조를 복제해 브랜드 규칙과 검수 절차만 바꾸면, Claude Code·Claude.ai·API에서 같은 제작 방식을 버전 관리하기 쉽습니다.", tags: ["#AgentSkills", "#SKILLmd", "#디자인자동화", "#Apache2"]
  },
  {
    kind: "리서치·업계 동향", title: "Agent Skills의 AAIF 기부 — Claude에서 시작한 스킬을 벤더 중립 표준으로", category: "AI 디자인 뉴스", source: "Anthropic", publishedAt: "2026-10-22", collectedAt: "2026-11-19",
    url: "https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation", thumbnail: "https://assets.claude.com/6d4a0d28992ade92d6fa63646fd9c9d318245c6c.jpg",
    summary: "Anthropic이 SKILL.md와 스크립트·참고 자료로 에이전트의 절차 지식을 패키징하는 Agent Skills 표준을 Linux Foundation 산하 Agentic AI Foundation에 기부했으며, 버전 릴리스·제안 절차·보안 지침을 다음 로드맵으로 제시했습니다.", impact: "디자인 비평·브랜드 가이드·핸드오프 절차를 특정 AI 제품의 프롬프트로만 보관하지 않고 독립된 스킬 패키지로 관리하면, Claude·Codex·Cursor 등 서로 다른 에이전트에서 팀의 제작 기준을 재사용할 수 있습니다.", tags: ["#AgentSkills", "#AAIF", "#오픈표준", "#에이전트상호운용"]
  },
  {
    kind: "실무 사례", title: "1Password — 20년치 디자인 규칙을 코드 프로토타입의 AI 가드레일로", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-11-16", collectedAt: "2026-11-18",
    url: "https://www.figma.com/blog/1password-figma-make/", thumbnail: "https://cdn.sanity.io/images/599r6htc/regionalized/6b15ec50dc702fef03a4af49a333d03abd8c70f5-464x476.png?auto=format&fit=max&h=476&q=75&w=464",
    summary: "1Password가 콘텐츠 원칙·컴포넌트·타이포 근거를 코드 템플릿과 Code Connect에 연결한 내부 프로토타입 플레이그라운드를 구축했습니다. Figma Make가 30개 수정 중 약 80%를 처리했고, 디자이너 100%와 엔지니어·PM이 실제 코드형 프로토타입에 합류했습니다.", impact: "AI 프로토타이핑의 품질을 프롬프트 숙련도가 아니라 제품별 실제 데이터·디자인 시스템 변수·인증 UX 원칙·사람 검수로 제어하는 구조라, 보안 제품의 고충실도 사용자 테스트와 팀 핸드오프에 적용할 수 있습니다.", tags: ["#1Password", "#FigmaMake", "#CodeConnect", "#디자인시스템"]
  },
  {
    kind: "새 기능", title: "Figma 3D Transform — 편집 가능한 레이어를 3축·깊이·원근으로 직접 조정", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-11-12", collectedAt: "2026-11-18",
    url: "https://help.figma.com/hc/en-us/articles/44568893374999-Create-3D-effects-in-Figma-Design", thumbnail: "https://help.figma.com/hc/article_attachments/44957118157591",
    summary: "Figma가 벡터·이미지·프레임·컴포넌트·텍스트를 X·Y·Z축으로 회전하고 깊이와 원근을 조절하는 3D Transform을 전 플랜에 추가했습니다. 원본 레이어와 텍스트는 편집 가능한 상태로 유지되며 Motion·CSS·MCP 전달에 연결됩니다.", impact: "목업과 카드 플립, 공간형 UI를 별도 3D 도구에서 평면화하지 않고 디자인 시스템 컴포넌트로 유지할 수 있어, 시각 탐색과 실제 CSS 구현 사이의 속성 손실을 줄일 수 있습니다.", tags: ["#Figma", "#3DTransform", "#원근", "#디자인투코드"]
  },
  {
    kind: "새 기능", title: "Photoshop 28.0 — 조명을 다시 설계하고 생성 편집 강도를 슬라이더로", category: "AI 디자인 뉴스", source: "Adobe", publishedAt: "2026-11-10", collectedAt: "2026-11-17",
    url: "https://helpx.adobe.com/photoshop/desktop/whats-new/whats-new-in-adobe-photoshop-on-desktop.html", thumbnail: "https://helpx-prod.scene7.com/is/image/HelpxProdLoc/whats-new-relight-ps-desktop?$png$&jpegSize=200&wid=1200",
    summary: "Photoshop 28.0이 최대 세 개의 광원을 비파괴 레이어로 추가·조절하는 Relight, 생성 결과의 효과 강도를 슬라이더로 다듬는 Generative Restyle, 전후 비교와 주변 흔적까지 지우는 Remove 도구를 공개했습니다.", impact: "제품 사진과 캠페인 비주얼에서 재촬영이나 전체 재생성 대신 빛·스타일 강도·반사와 그림자를 레이어 단위로 수정할 수 있어 아트디렉션 피드백을 더 작고 되돌릴 수 있는 편집 단위로 운영할 수 있습니다.", tags: ["#Photoshop", "#Relight", "#생성편집", "#비파괴워크플로"]
  },
  {
    kind: "새 기능", title: "InDesign 22.0 — AI Assistant·문서 검사·반응형 레이아웃을 편집 화면에", category: "AI 디자인 뉴스", source: "Adobe", publishedAt: "2026-11-10", collectedAt: "2026-11-17",
    url: "https://helpx.adobe.com/indesign/desktop/whats-new/whats-new.html", thumbnail: "https://helpx-prod.scene7.com/is/image/HelpxProdLoc/whats-new-id-max-miami-ai-assistant?$pjpeg$&jpegSize=200&wid=1200",
    summary: "InDesign 22.0이 자연어로 레이아웃·오브젝트를 수정하는 AI Assistant 베타, 문법·용어·대체 텍스트·표 요약을 한 패널에서 점검하는 Check Document, 콘텐츠 변화에 맞춰 프레임을 재배치하는 Flex Layout을 추가했습니다.", impact: "편집 디자이너가 카피 일관성·접근성·다중 포맷 리사이징을 내보내기 직전에 수동 점검하지 않고 문서 구조 안에서 함께 검토하므로 출판 디자인 시스템의 품질 기준을 작업 중에 적용할 수 있습니다.", tags: ["#InDesign", "#AIAssistant", "#접근성", "#FlexLayout"]
  },
  {
    kind: "제품 소식", title: "Adobe Firefly 확장 — Design·Graph 베타와 Builder 프리뷰 공개", category: "AI 디자인 뉴스", source: "Adobe", publishedAt: "2026-11-10", collectedAt: "2026-11-17",
    url: "https://news.adobe.com/news/2026/11/adobe-firefly-expands", thumbnail: "https://news.adobe.com/news/2026/11/media_1be983d78cf64b14905c05379432c9a51f63f93b1.jpg?width=1200&format=pjpg&optimize=medium",
    summary: "Adobe가 벡터·래스터·모션·3D·인쇄를 한 파일에서 다루는 Firefly Design과 노드 기반 반복 제작 흐름을 만드는 Firefly Graph를 베타로 공개하고, 디자인 시스템을 유지하며 웹·앱 프로토타입을 만드는 Builder를 비공개 베타로 예고했습니다.", impact: "단일 이미지 생성에서 벗어나 브랜드 자산, 여러 매체, 반복 가능한 생성 단계와 클라이언트 검토를 하나의 제작 시스템으로 묶을 수 있어 캠페인 확장성과 AI 워크플로 거버넌스를 함께 판단해야 합니다.", tags: ["#AdobeFirefly", "#FireflyDesign", "#FireflyGraph", "#프로토타이핑"]
  },
  {
    kind: "실무 사례", title: "Adobe Made to Create — 18개국 30여 명의 작업을 한 달 안에 조율한 제작 루프", category: "AI 디자인 뉴스", source: "Adobe", publishedAt: "2026-11-10", collectedAt: "2026-11-17",
    url: "https://blog.adobe.com/en/publish/2026/11/10/behind-the-scenes-of-adobe-made-to-create-film", thumbnail: "https://blog.adobe.com/en/publish/2026/11/10/media_1a912174d7a3061915a24df8d4b23eb23ca431eea.png?width=1200&format=pjpg&optimize=medium",
    summary: "Adobe와 72andSunny가 18개국 30여 명의 아티스트가 참여한 글로벌 브랜드 필름을 Firefly의 아이데이션·스토리보드, Frame.io의 버전 리뷰, Acrobat AI Assistant의 브리프 합성, Workfront의 자원 계획으로 한 달 안에 제작한 과정을 공개했습니다.", impact: "생성 AI를 최종 비주얼 대체가 아니라 브리프 정리·방향 탐색·정지 이미지의 모션화에 배치하고 중앙 자산·버전·승인 흐름과 결합한 사례라 대규모 브랜드 콘텐츠 제작의 역할 분담과 검수 체계를 설계할 때 참고할 수 있습니다.", tags: ["#브랜드캠페인", "#Firefly", "#FrameIO", "#콘텐츠워크플로"]
  },
  {
    kind: "실무 사례", title: "Amplitude Wave — 세션 리플레이에서 UI 개선·A/B 테스트까지 1~2일", category: "UI·UX 뉴스", source: "OpenAI", publishedAt: "2026-11-12", collectedAt: "2026-11-17",
    url: "https://openai.com/business/customer-stories/amplitude/", thumbnail: "https://images.ctfassets.net/kftzwdyauwt9/2BBTZsqFM3kvrX5Aq081SW/4636fa59c50e62172558d21effcaeca4/amplitude-wave-art-card.png?w=3840&q=90&fm=webp",
    summary: "Amplitude의 제품 에이전트 Wave가 세션 리플레이 100건과 분석·피드백·코드를 조사해 홈페이지 추천 카드 개인화를 제안하고 목업·기술 계획·인수 기준을 만든 뒤 A/B 테스트에서 카드 기반 메시지 전송을 160% 높였습니다.", impact: "UX 리서치의 관찰 근거를 UI 제안, 와이어프레임 평가, 구현 기준, 실험 결과로 연결하면서도 새 기능은 사람이 검토하는 구조를 보여줘 AI가 제안한 제품 개선의 증거 수준과 승인 경계를 설계하는 기준이 됩니다.", tags: ["#Amplitude", "#제품분석", "#UX리서치", "#AB테스트"]
  },
  {
    kind: "리서치·업계 동향", title: "Adobe MAX Sneaks 2026 — 생성 결과보다 직접 조작 가능한 AI 편집 연구", category: "AI 디자인 뉴스", source: "Adobe", publishedAt: "2026-11-11", collectedAt: "2026-11-17",
    url: "https://blog.adobe.com/en/publish/2026/11/11/adobe-max-sneaks", thumbnail: "https://blog.adobe.com/en/publish/2026/11/11/media_190dc6538435b84ba934466b8eac6942f9e97a33d.png?width=1200&format=pjpg&optimize=medium",
    summary: "Adobe가 이미지의 형태·색·조명을 이해하는 Deep Brush, 한 장면을 탐색 가능한 공간으로 바꾸는 Sight Span, 제스처로 오브젝트를 조작하는 Hands On, 편집 동작을 네이티브 도구로 반복 적용하는 Rinse Repeat 등 10개 연구 프로토타입을 공개했습니다.", impact: "텍스트 프롬프트만으로 결과를 다시 만드는 대신 브러시·제스처·타이밍 신호와 편집 가능한 네이티브 레이어로 의도를 전달하는 흐름이 늘고 있어 AI 제작 도구를 평가할 때 직접 조작성과 후편집 가능성을 핵심 기준으로 볼 수 있습니다.", tags: ["#AdobeMAX", "#디자인리서치", "#직접조작", "#편집가능성"]
  },
  {
    kind: "새 기능", title: "Figma Motion — 물리 기반 스프링을 디자인 시스템 변수로", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-11-10", collectedAt: "2026-11-16",
    url: "https://help.figma.com/hc/en-us/articles/41414048690839-Adjust-an-animation-s-easing", thumbnail: "https://help.figma.com/hc/article_attachments/44921175238295",
    summary: "Figma Motion이 질량·강성·감쇠를 조절하는 iOS·Android 물리 기반 스프링과 애니메이션 스타일 미리보기, Lottie 내보내기 미리보기를 추가했습니다.", impact: "모션 값을 감각적인 일회성 조정이 아니라 플랫폼별 물리 파라미터와 재사용 변수로 관리해 제품 전반의 움직임을 디자인 시스템 자산으로 표준화할 수 있습니다.", tags: ["#FigmaMotion", "#모션디자인", "#디자인시스템", "#Lottie"]
  },
  {
    kind: "새 기능", title: "Framer Agent — 이미지 생성과 인터랙티브 셰이더를 한 캔버스에서", category: "AI 디자인 뉴스", source: "Framer", publishedAt: "2026-11-12", collectedAt: "2026-11-16",
    url: "https://www.framer.com/updates/image-shader-generation", thumbnail: "https://framerusercontent.com/images/188hlNOfbDRG4rHCkWqDpBILpg.png?width=1600&height=900",
    summary: "Framer Agent가 사이트용 이미지·텍스처·일러스트 생성과 피사체 교체·배경 제거·스타일 변경을 지원하고, 자연어로 생성·수정한 셰이더에 이미지를 입력할 수 있게 됐습니다.", impact: "웹 디자이너가 외부 생성 도구로 왕복하지 않고 브랜드 비주얼과 포인터 반응 효과를 같은 캔버스에서 함께 탐색하므로 랜딩 페이지의 시각 실험과 프로토타이핑 주기가 짧아집니다.", tags: ["#Framer", "#AI에이전트", "#이미지생성", "#셰이더"]
  },
  {
    kind: "제품 소식", title: "Affinity for iPad — 스케치부터 인쇄 레이아웃까지 하나의 파일로", category: "AI 디자인 뉴스", source: "Canva", publishedAt: "2026-11-03", collectedAt: "2026-11-16",
    url: "https://www.canva.com/newsroom/news/affinity-for-ipad/", thumbnail: "https://content-management-files.canva.com/abb8fc96-3c0f-4a4e-9ee2-590e7e0fa4c8/Affinity-iPad-Canva-Newsroom-Banner2880x880v2.png",
    summary: "Canva가 Apple Pencil·터치에 맞춘 Affinity for iPad를 출시해 스케치, 벡터, 픽셀 편집, 다중 페이지 레이아웃을 단일 .af 파일에 통합하고 Canva AI Studio를 연결했습니다.", impact: "현장 스케치와 정교한 벡터·사진 보정·편집 레이아웃 사이의 파일 변환을 줄이고, 생성 확장·업스케일·모션 블러 보정·레이어 분해를 비파괴 제작 흐름 안에서 선택할 수 있습니다.", tags: ["#Affinity", "#iPad", "#CanvaAI", "#크리에이티브워크플로"]
  },
  {
    kind: "실무 사례", title: "Google Gemini UX — 생성형 UI에 편집 원칙과 시각적 판단을 심는 법", category: "UI·UX 뉴스", source: "Google Design", publishedAt: "2026-11-04", collectedAt: "2026-11-16",
    url: "https://design.google/library/the-next-interface-gemini", thumbnail: "https://storage.googleapis.com/gd-prod/images/82050f2f-bf41-4ca5-9744-24cb76f9ebf0.0db06b6b53a87fb0.png",
    summary: "Gemini 디자인팀이 실제 프롬프트 실패를 기록하고 수백 개의 골든 응답, 이미지 초점·재질·조명 규칙, 실시간 타이포 스트레스 테스트 도구와 라이브 UI 편집 확장을 만든 과정을 공개했습니다.", impact: "생성형 UI의 품질을 화면 시안이 아니라 시스템 지침·평가 예시·시각 규칙·실제 코드 수정 도구로 운영하는 방법을 보여줘 AI 제품의 콘텐츠 디자인과 디자인 시스템 거버넌스에 직접 적용할 수 있습니다.", tags: ["#Gemini", "#생성형UI", "#UX디자인", "#시스템지침"]
  },
  {
    kind: "실무 사례", title: "Theodo — Markdown·Figma MCP·Code Connect로 제품 루프 단축", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-10-27", collectedAt: "2026-11-16",
    url: "https://www.figma.com/customers/how-theodo-reinvents-the-product-workflow-with-figma/", thumbnail: "https://cdn.sanity.io/images/599r6htc/regionalized/0be2bf61d7a5f2cc9225131d035c00d92764046e-1500x1200.png?w=1200&q=70&fit=max&auto=format",
    summary: "Theodo가 Markdown 요구사항을 단일 정보원으로 삼고 Figma Make, MCP, Code Connect를 연결해 실제 데이터·엣지 케이스가 포함된 프로토타입을 만들며 디자인·개발 주기를 6주에서 2주로 줄였습니다.", impact: "디자인 시스템 토큰과 React 컴포넌트를 동기화하고 AI가 가속한 단계별 60~85% 시간 절감 수치를 공개해, AI 프로토타이핑을 팀 거버넌스와 엔지니어링 핸드오프에 연결할 때의 기준을 제공합니다.", tags: ["#FigmaMCP", "#CodeConnect", "#디자인시스템", "#프로토타이핑"]
  },
  {
    kind: "리서치·업계 동향", title: "Adobe 조사 — AI 사용 창작자의 68%가 결과를 타협한 경험", category: "AI 디자인 뉴스", source: "Adobe", publishedAt: "2026-11-09", collectedAt: "2026-11-16",
    url: "https://blog.adobe.com/en/publish/2026/11/09/from-big-ideas-bigger-opportunities-creators-say-creative-ai-accelerating-growth", thumbnail: "https://blog.adobe.com/en/publish/2026/11/09/media_1ed761e1bf8ec4c91c7d4772d6b9af034afe9366a.png?format=png&optimize=medium&width=750",
    summary: "Adobe와 Harris Poll이 미국 창작자 2,000명 이상을 조사한 결과 AI 사용자 78%는 사업·팔로워 성장 가속을 체감했지만, 68%는 의도와 다른 결과를 타협했고 47%는 최근 3개월 안에 작업 중 AI 사용을 포기했습니다.", impact: "생성 속도보다 부분 수정, 일관성, 중간 결과 보존과 인간의 최종 결정권이 제품 선택과 워크플로 설계의 핵심 요구임을 보여주므로 AI 제작 도구 평가 기준을 정량적으로 조정할 수 있습니다.", tags: ["#크리에이터조사", "#생성형AI", "#편집제어", "#워크플로"]
  },
  {
    title: "Figma의 AI 보안 리뷰 — 정책·평가·사람의 판단을 한 루프로", category: "AI 디자인 뉴스", source: "Figma", publishedAt: "2026-07-23", collectedAt: "2026-08-12",
    url: "https://www.figma.com/blog/how-figma-stays-ahead-of-vulnerabilities-with-agents/", thumbnail: "https://cdn.sanity.io/images/599r6htc/regionalized/0aafc60d3967aa228537a2f8379ce3308849f643-3264x1836.jpg?w=1200&q=70&fit=max&auto=format",
    summary: "Figma가 코드 생성, PR 검토, 과거 코드 감사에 같은 보안 정책을 적용하고 사람의 판정과 알려진 취약점 재생 평가로 에이전트의 정밀도와 재현율을 개선한 운영 방식을 공개했습니다.", impact: "AI 작업의 품질을 프롬프트 한 번에 맡기지 않고 명시적 정책, 평가 세트, 사람의 승인, 관측 지표로 관리하는 실무 운영 모델로 전환할 근거가 됩니다.", tags: ["#AI에이전트", "#평가", "#보안", "#디자인운영"]
  },
  {
    title: "Figma 캔버스 접근성 — 장면 그래프를 Mirror DOM으로 연결", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-07-01", collectedAt: "2026-08-12",
    url: "https://www.figma.com/blog/building-accessibility-into-a-canvas-based-product/", thumbnail: "https://cdn.sanity.io/images/599r6htc/regionalized/3b56ac84ef6b2e3fd6ffc923b4093009bcc6a3b4-3262x1836.png?w=1200&q=70&fit=max&auto=format",
    summary: "HTML 요소가 없는 고성능 캔버스에 내부 접근성 트리와 Mirror DOM, 선택 동기화, 상태 알림을 결합해 키보드와 스크린리더 탐색을 구현한 구조를 공개했습니다.", impact: "캔버스형 편집기에서도 시각 렌더링과 보조기술용 의미 구조를 분리해 접근성을 제품 기반 구조로 설계할 수 있음을 보여줍니다.", tags: ["#Figma", "#접근성", "#스크린리더", "#MirrorDOM"]
  },
  {
    title: "GOV.UK Frontend 6.4 — 흐름을 멈추는 Panel 변형과 역색 토큰", category: "UI·UX 뉴스", source: "GOV.UK Design System", publishedAt: "2026-07-16", collectedAt: "2026-08-12",
    url: "https://design-system.service.gov.uk/", thumbnail: "https://design-system.service.gov.uk/assets/images/govuk-opengraph-image.png",
    summary: "GOV.UK가 사용자 여정을 잠시 멈추고 중요한 정보를 전달하는 interruption Panel 변형, 개선된 Date input, 어두운 배경용 inverse-text 기능 색상을 공개했습니다.", impact: "중요 경고를 일반 완료 메시지와 구분하고, 컴포넌트 상태와 기능 색상을 함께 버전 관리하는 공공 서비스 UX 사례로 활용할 수 있습니다.", tags: ["#GOVUK", "#디자인시스템", "#Panel", "#접근성"]
  },
  {
    title: "Queens Tourism Council — Unisphere를 축구공으로 바꾼 도시 캠페인", category: "디자인 일반", source: "Pentagram", publishedAt: "2026-07-20", collectedAt: "2026-08-12",
    url: "https://www.pentagram.com/work/queens-tourism-council", thumbnail: "https://pentagram-production.imgix.net/cbd29310-2863-45a7-b984-87b3aa5bac41/Blog1QUEENScopy.jpg?auto=compress%2Cformat&crop=entropy&fit=crop&fm=jpg&h=470&q=80&rect=96%2C0%2C1728%2C1080&w=900&s=9f309305985575550b93dd28ae602752",
    summary: "Pentagram이 2026 FIFA 월드컵을 계기로 Queens의 Unisphere를 축구공으로 재해석하고, Milton Glaser의 Einstein에서 파생한 전용 서체로 관광 캠페인과 조직 아이덴티티를 통합했습니다.", impact: "지역의 익숙한 상징과 기존 서체 유산을 행사성 캠페인에만 소비하지 않고 장기 도시 브랜드 자산으로 확장한 방식을 참고할 수 있습니다.", tags: ["#브랜드디자인", "#도시브랜딩", "#타이포그래피", "#캠페인"]
  },
  {
    title: "코드 기반 화면을 Figma 변수와 Auto Layout으로 가져오기", category: "피그마 뉴스", source: "Figma Release Notes", publishedAt: "2026-07-16", collectedAt: "2026-07-18",
    url: "https://www.figma.com/release-notes/", thumbnail: "https://cdn.sanity.io/images/599r6htc/regionalized/ae0303b2ad7753600fee94eb32a43e026cc220ae-3264x1836.png?w=1200&q=70&fit=max&auto=format",
    summary: "Make 미리보기, MCP 서버, Chrome 확장으로 가져온 코드 기반 화면이 파일의 색상·타입·간격 변수에 연결되고 더 많은 프레임에 Auto Layout이 적용됩니다.", impact: "기존 웹 화면을 편집 가능한 디자인 레이어로 되돌릴 때 하드코딩된 스타일을 정리하는 비용이 줄어 디자인 시스템과 코드의 왕복 흐름이 짧아집니다.", tags: ["#Figma", "#디자인투코드", "#변수", "#AutoLayout"]
  },
  {
    title: "Find User Insights — 콘텐츠를 줄여 전환을 높인 AI 서비스 홈", category: "UI·UX 뉴스", source: "DfE Design Histories", publishedAt: "2026-07-10", collectedAt: "2026-07-17",
    url: "https://design-histories.education.gov.uk/find-user-insights/redesigning-the-homepage-less-content-more-confidence", thumbnail: "https://cloud-cube-eu2.s3.amazonaws.com/pkwmignaq6f6/public/Find_user_insights_revised_homepage_4aecc5dfa4.png",
    summary: "비필수 설명을 옮기고 시작 CTA, 사용 예, AI 투명성 정보를 재배치해 홈에서 서비스로의 진입률을 55%에서 70%로 높였습니다.", impact: "전후 화면과 실제 지표가 함께 있어 AI 제품의 설명량과 신뢰 정보를 조정하는 근거로 활용할 수 있습니다.", tags: ["#콘텐츠디자인", "#AI서비스", "#전환율"]
  },
  {
    title: "Figma Agent Skills — 팀의 디자인 판단을 재사용하는 방식", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-07-01", collectedAt: "2026-07-17",
    url: "https://www.figma.com/blog/got-skills-make-the-figma-agent-a-better-collaborator/", thumbnail: "https://cdn.sanity.io/images/599r6htc/regionalized/2dcb38fa0a3fd5b22b72b531ebe5de2b109614fd-3264x1836.png?q=75&fit=crop&crop=focalpoint&auto=format",
    summary: "디자인 비평, UX 라이팅, 접근성 검사처럼 반복되는 팀의 판단 기준을 에이전트 스킬로 저장하고 다시 실행하는 흐름을 공개했습니다.", impact: "AI 결과물보다 팀의 판단 기준을 재사용 가능한 디자인 운영 자산으로 만드는 변화에 주목할 만합니다.", tags: ["#FigmaAgent", "#AI디자인", "#디자인운영"]
  },
  {
    title: "Nord 5 — 18개 컴포넌트와 문서 작업 공간 개편", category: "UI·UX 뉴스", source: "Nord Health", publishedAt: "2026-07-01", collectedAt: "2026-07-17",
    url: "https://nordhealth.design/updates/july-2026-component-updates", thumbnail: "https://nordhealth.design/_og/s/o_9yjk0w.png",
    summary: "검색, 명암 모드, 실시간 예제, 접근성, API 문서를 한 셸에 묶고 신규 컴포넌트와 블록·템플릿 구조를 공개했습니다.", impact: "디자인 시스템 문서를 설명서가 아니라 탐색부터 구현까지 이어지는 작업 공간으로 설계한 사례입니다.", tags: ["#디자인시스템", "#컴포넌트", "#접근성"]
  },
  {
    title: "Config 2026 — 코드·모션·셰이더가 한 캔버스로", category: "피그마 뉴스", source: "Figma", publishedAt: "2026-06-24", collectedAt: "2026-07-17",
    url: "https://www.figma.com/blog/config-2026-recap/", thumbnail: "https://cdn.sanity.io/images/599r6htc/regionalized/ae0303b2ad7753600fee94eb32a43e026cc220ae-3264x1836.png?w=1200&q=70&fit=max&auto=format",
    summary: "Figma가 코드 레이어, Motion 타임라인, 셰이더 효과, 생성형 플러그인과 Weave 도구를 같은 캔버스에 연결했습니다.", impact: "정적 UI 편집기를 넘어 코드·모션·생성형 제작이 공존하는 크리에이티브 작업 공간으로 제품 범위가 확장됐습니다.", tags: ["#Config2026", "#FigmaMotion", "#코드레이어"]
  },
  {
    title: "Firefly AI Assistant — 브랜드 키트부터 영상 편집까지", category: "AI 디자인 뉴스", source: "Adobe", publishedAt: "2026-06-18", collectedAt: "2026-07-17",
    url: "https://blog.adobe.com/en/publish/2026/06/18/adobe-firefly-introduces-new-agentic-capabilities-and-an-upgraded-creative-ai-studio-built-for-the-way-you-work", thumbnail: "https://helpx-prod.scene7.com/is/image/HelpxProd/edit-an-image-using-text-53-firefly?$pjpeg$&jpegSize=200&wid=1300",
    summary: "Firefly AI Assistant가 브랜드 키트 생성, 제품 영상, 스토리보드 기반 영상 생성, Quick Cut과 자연어 에셋 검색을 추가했습니다.", impact: "단일 이미지 생성보다 브랜드 자산과 여러 포맷을 연결하는 에이전트형 제작 흐름이 중심으로 이동하고 있습니다.", tags: ["#AdobeFirefly", "#에이전트", "#브랜드키트"]
  },
  {
    title: "The Elements of Brand Design — 브랜드 시스템의 공통 문법", category: "디자인 일반", source: "It’s Nice That", publishedAt: "2026-06-17", collectedAt: "2026-07-17",
    url: "https://www.itsnicethat.com/features/katharina-sussek-jens-muller-the-elements-of-brand-design-taschen-publication-graphic-design-spotlight-170626", thumbnail: "https://admin.itsnicethat.com/images/Y_eHSwO3tIYOXVc0xVj1wFgeqiU=/278743/width-1440/taschen-graphic-design-itsnicethat-12.jpg",
    summary: "수백 개 브랜드 사례를 형태, 색, 타이포그래피와 응용 방식의 공통 요소로 분해한 새 브랜드 디자인 출판 프로젝트입니다.", impact: "완성된 아이덴티티를 감상하는 데서 벗어나 브랜드 시스템을 재조합 가능한 시각 문법으로 읽게 합니다.", tags: ["#브랜드디자인", "#타이포그래피", "#디자인출판"]
  },
  {
    title: "Adobe Firefly의 GPT Image 편집 워크플로 업데이트", category: "AI 디자인 뉴스", source: "Adobe", publishedAt: "2026-06-16", collectedAt: "2026-07-17",
    url: "https://helpx.adobe.com/firefly/web/work-with-images/generate-images/generate-images-using-gpt-image.html", thumbnail: "https://helpx-prod.scene7.com/is/image/HelpxProd/generate-images-from-text-14?$pjpeg$&jpegSize=200&wid=1200",
    summary: "Firefly에서 GPT Image를 선택하고 피사체 참조를 유지한 채 자연어로 요소를 추가하는 생성·편집 흐름이 공개됐습니다.", impact: "모델 선택과 참조 이미지가 한 작업 흐름에 들어오면서 디자이너의 역할이 생성보다 피사체 일관성과 편집 방향 통제로 이동합니다.", tags: ["#GPTImage", "#AdobeFirefly", "#이미지편집"]
  }
];
