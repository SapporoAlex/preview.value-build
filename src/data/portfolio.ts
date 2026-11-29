// Content for the portfolio pages:
//   /portfolio-top/, /technology-lifestyle/, /tourism-2/, /hard-soft/

// --- Portfolio categories -------------------------------------------------
// Used on /portfolio-top/ and in the "Other Categories" block at the bottom
// of each category page.

export interface Category {
  key: string;
  title: string; // used in the "Other Categories" cards
  overviewTitle?: string; // heading on /portfolio-top/ if it differs from `title`
  summary: string;
  image: string;
  href: string;
  accent: 'navy' | 'orange'; // card rules + button colour on /portfolio-top/
  hidden?: boolean; // left out everywhere (e.g. while its page doesn't exist yet)
}

export const categories: Category[] = [
  {
    key: 'technology',
    title: 'Technologies & Lifestyle',
    overviewTitle: 'Lifestyle & Technology',
    summary:
      'IT関連企業をはじめ、製造業、福祉事業など、バリュービルドでは業種は定めず、世の中の課題を解決する革新的なアイデアに注目しています。',
    image: '/images/photos/vb-004.jpeg',
    href: '/technology-lifestyle/',
    accent: 'navy',
  },
  {
    key: 'tourism',
    title: 'Tourism',
    summary:
      '観光立国日本の実現を見据え、更なる観光事業の発展・拡大を見据え、ツーリズム関連企業や不動産への投資にも力を入れております。',
    image: '/images/photos/vb-002.jpeg',
    href: '/tourism-2/',
    accent: 'orange',
  },
  {
    key: 'startups-real-estate',
    title: 'Startups × Real Estate',
    overviewTitle: 'Property × Venture Business',
    summary:
      '起業家とユニークな不動産を結びつけるプロジェクトが「不動産 x スタートアップ」です。ビジネスアイデアを叶える事業の場（不動産）を、融資ではなく、投資という形で手に入れ、事業を開始することが可能となります。',
    image: '/images/photos/vb-007.jpg',
    href: '/hard-soft/',
    accent: 'navy',
  },
  {
    key: 'real-estate',
    title: 'Real Estate',
    summary:
      'バリュービルドはグループ会社を介し、日本国内に賃貸マンション、高齢者向けマンション、ブティックホテル、歴史的建造物、駐車スペースなど多くの不動産を所有しています。',
    image: '/images/photos/vb-006.jpg',
    // The page doesn't exist yet (404 on the original too), so the category
    // is hidden on /portfolio-top/ and in the "Other Categories" cards.
    // Remove `hidden` once /real-estate/ exists.
    href: '/real-estate/',
    accent: 'orange',
    hidden: true,
  },
];

/** Categories to show (without the hidden ones). */
export const shownCategories = categories.filter((c) => !c.hidden);

// --- Technologies & Lifestyle --------------------------------------------
// One list per region, shown in the same grid on every screen size.
// (The original WordPress site showed slightly different companies and
// labels on desktop and on tablets/phones; the lists were merged, using the
// desktop labels.)
//
// Most logos on the original are missing (404). They were replaced with each
// company's current logo, taken from its own website (Nov 2026). To change a
// logo, put the file in public/images/tech/ and set `logo`. A company whose
// logo is just its name can use `logoText` instead.
//
// Companies with no logo AND no website (`url` left out because the site no
// longer exists) are hidden for now: Chronogist, ハイブリッド (Go Nutting) and
// Social Impact (SIPS). Give one a `logo` or `url` and it appears again.

export type PillColor = 'navy' | 'orange' | 'teal';

export interface TechLogo {
  src: string;
  natural: number; // the file's width in px (the logo never scales above 71% of it)
  width?: number; // % of the card width, default 71
}

export interface TechCompany {
  name: string;
  url?: string; // omitted when the company's website is gone
  logo?: TechLogo;
  logoText?: string; // text shown as the logo, for companies whose logo is just their name
  label: string; // "\n" = line break
  color: PillColor;
}

const logos = {
  co: { src: '/images/tech/co.png', natural: 286 },
  joblab: { src: '/images/tech/joblab.png', natural: 286 },
  dental: { src: '/images/tech/dental.png', natural: 999 },
  construction: { src: '/images/tech/construction-dx.png', natural: 158 },
  zeroone: { src: '/images/tech/zeroone.png', natural: 456 },
  logNote: { src: '/images/tech/log-note.png', natural: 422 },
  venturous: { src: '/images/tech/venturous.png', natural: 640 },
  doublel: { src: '/images/tech/doublel.png', natural: 350, width: 45 },
  faryeast: { src: '/images/tech/faryeast.png', natural: 600, width: 60 },
  kudan: { src: '/images/tech/kudan.png', natural: 429 },
  seekersbase: { src: '/images/tech/seekersbase.svg', natural: 400 },
  updata: { src: '/images/tech/updata.png', natural: 522, width: 45 },
  wonderstorage: { src: '/images/tech/wonderstorage.png', natural: 312 },
  fussy: { src: '/images/tech/fussy.png', natural: 600 },
  oshicoco: { src: '/images/tech/oshicoco.svg', natural: 433 },
  ailead: { src: '/images/tech/ailead.png', natural: 600 },
  clara: { src: '/images/tech/clara.png', natural: 276 },
  dash: { src: '/images/tech/dash.svg', natural: 300, width: 50 },
  lynk: { src: '/images/tech/lynk.png', natural: 600 },
  trybe: { src: '/images/tech/trybe.png', natural: 600, width: 50 },
  wizpresso: { src: '/images/tech/wizpresso.svg', natural: 400 },
} satisfies Record<string, TechLogo>;

const japan: TechCompany[] = [
  { name: 'Chronogist', label: 'プラットフォーム', color: 'navy' },
  { name: 'クララオンライン', url: 'https://www.clara.co.jp/', logo: logos.clara, label: 'ネットサービス\nコンサルティング', color: 'orange' },
  { name: 'CO&CO', url: 'https://coandco.jp/', logo: logos.co, label: '教育／コミュニティ', color: 'teal' },
  { name: 'ダブルエル', url: 'https://doublel.co.jp/', logo: logos.doublel, label: 'コンテンツビジネス / 製造業', color: 'navy' },
  { name: 'Far Yeast Brewing', url: 'https://faryeast.com/', logo: logos.faryeast, label: '飲料製造業', color: 'orange' },
  { name: 'ハイブリッド', label: 'EC / 菓子製造業', color: 'teal' },
  { name: 'Job Lab', url: 'https://job-lab.co.jp/', logo: logos.joblab, label: '人事プラットフォーム\nコンサルティング', color: 'navy' },
  { name: 'Kudan', url: 'https://www.kudan.io/jp/', logo: logos.kudan, label: 'ディープテクノロジー', color: 'orange' },
  { name: 'SeekersBase', url: 'http://seekersbase.com/', logo: logos.seekersbase, label: 'DX / プラットフォーム', color: 'teal' },
  { name: 'Social Impact', label: 'SDG s\nインベストメントファーム', color: 'orange' },
  { name: 'アップデータ', url: 'https://www.updata.co.jp/', logo: logos.updata, label: 'ソフトウェア\nクラウドサービス', color: 'teal' },
  { name: 'ウタゴエ', url: 'https://www.utagoe.com/jp/', logoText: 'ウタゴエ株式会社', label: 'AI / ディープラーニング', color: 'navy' },
  { name: 'Wonder Storage Holdings', url: 'https://wonderstorage-h.jp/', logo: logos.wonderstorage, label: '福祉事業 / IT', color: 'orange' },
  { name: 'デンタライト', url: 'https://dentalight.co.jp/', logo: logos.dental, label: 'SaaS/歯科医院管理システム', color: 'teal' },
  { name: 'BPM', url: 'https://bpm-gr.co.jp/', logo: logos.construction, label: 'DX/建築及び\n工場関連管理システム', color: 'navy' },
  { name: 'ZeroOne', url: 'https://zeroone-1.com/', logo: logos.zeroone, label: 'デジタルツイン\nソリューションシステム', color: 'orange' },
  { name: 'Fussy', url: 'https://fussy-inc.com/', logo: logos.fussy, label: 'ファンダムプラットフォーム', color: 'navy' },
  { name: 'Oshicoco', url: 'https://oshicoco.co.jp/', logo: logos.oshicoco, label: '推し活コンサル／EC', color: 'orange' },
  { name: 'Log Note', url: 'https://www.log-note.jp/', logo: { ...logos.logNote, width: 88 }, label: '電子レシート', color: 'teal' },
  { name: 'ailead', url: 'https://www.ailead.app/', logo: logos.ailead, label: 'セールスエネーブルメント\nSaaS', color: 'navy' },
];

const overseas: TechCompany[] = [
  { name: 'Dash', url: 'https://www.dash.co/en', logo: logos.dash, label: 'レンタルハウス\nプラットフォーム', color: 'teal' },
  { name: 'Lynk', url: 'https://www.lynk.global/', logo: logos.lynk, label: 'フリーランサーマッチング\nプラットフォーム', color: 'navy' },
  { name: 'Trybe', url: 'https://www.trybehk.com/', logo: logos.trybe, label: 'スポーツジム', color: 'orange' },
  { name: 'Wizpresso', url: 'https://wizpresso.com/', logo: logos.wizpresso, label: 'AI／DX', color: 'teal' },
  { name: 'Venturous Group', url: 'https://www.venturousgroup.com/', logo: logos.venturous, label: 'スマートシティ投資会社', color: 'navy' },
];

// Hidden until they have a logo or a working website again.
const isListed = (c: TechCompany) => Boolean(c.logo || c.logoText || c.url);

export const techJapan = japan.filter(isListed);
export const techOverseas = overseas.filter(isListed);

// --- Tourism ---------------------------------------------------------------

export interface TourismCompany {
  name: string;
  image: string;
  url?: string;
  paragraphs: string[];
  blankLine?: boolean; // the original ends this text with an empty line
}

// Three per row on desktop.
export const tourismPortfolio: TourismCompany[] = [
  {
    name: '株式会社トラベル北海道',
    url: 'https://yourtravelhokkaido.com/',
    image: '/images/tourism/travel-hokkaido.jpg',
    paragraphs: [
      'グループ会社が貸切バス事業を運営しており、インバウンド観光客のために、ワンストップの旅行サービスを提供しているのが特徴です。',
      'ツアーの販売だけに留まらず、持続可能な開発目標という意味合いがある「SDGs」を基礎とした、地域の特色ある文化体験や教育プログラムも提供しています。',
    ],
  },
  {
    name: '北海道国際クリエイト株式会社',
    url: 'https://www.airbnb.jp/users/show/26100720',
    image: '/images/tourism/hokkaido-international-creation.jpg',
    paragraphs: [
      '優れたおもてなしを提供するホストにのみ与えられる「スーパーホスト」という称号を、大手民泊運営会社より与えられた青年が立ち上げた、札幌にある民泊運営会社です。',
      '民泊だけに留まらず、飲食店の案内や通訳など、観光全般をトータルサポートしています。',
    ],
  },
  {
    name: '株式会社ソーシャルコンパス',
    url: 'https://social-bus.jp/ja/home-3/',
    image: '/images/tourism/social-compass.jpg',
    paragraphs: [
      '北海道内でチャーターバスを運営している会社です。グループ会社の旅行代理店と一緒に、北海道の大自然を体感できるアドベンチャーツアーのバス運行を企画するなど、他社がカバーしていない分野を開拓しています。',
    ],
  },
  {
    name: 'STONE and IRON',
    url: 'https://stoneandiron.jp/',
    image: '/images/tourism/stone-and-iron.jpeg',
    paragraphs: [
      '小樽にあるカフェバー兼ゲストハウスです。小樽出身の青年が、東京やオーストラリア、シンガポールで修行し、長年の夢であったカフェバーを開業しました。',
      '地元の人に愛される、人気のあるカフェバーへと成長を遂げました。',
    ],
  },
  {
    name: 'Kyoto Machiya福音',
    url: 'https://kyotomachiyas.com/ja/kyoto-machiya-fukune-jp/',
    image: '/images/tourism/kyoto-machiya-fukune.jpg',
    imageSize: [1200, 800],
    paragraphs: [
      '100年以上の長屋を購入し、町家建築で名高い京都の建築士に依頼し４棟の宿を開業しました。古材を最大限に生かしながらも、ブティックホテルとしてのスタイリッシュな設備を取り入れ、モダンで美しい町家ホテルです。',
    ],
  },
  {
    name: 'Kyoto Machiya 銭屋町',
    url: 'https://kyotomachiyas.com/ja/zeniyacho-jp/',
    image: '/images/tourism/kyoto-machiya-zeniya.jpg',
    paragraphs: [
      'バリュービルド関連の町家ホテル第2号である「Kyoto Machiya 銭屋町」。お風呂をテーマとした一棟貸しの宿で、各棟には内風呂と外風呂を完備しています。',
      '周りの目を気にすることなく京町家ステイを楽しむことができ、多くのメディアに掲載されている人気宿です。',
    ],
    blankLine: true,
  },
  {
    name: '真狩焚き火キャンプ場',
    url: 'https://takibi-camp.jp/',
    image: '/images/tourism/takibi.jpg',
    paragraphs: [
      '北海道・羊蹄山の麓にある「手ぶらキャンプ」が楽しめるキャンプ場です。',
      '北海道の立地とマッチする北欧デザインのキャンプ場で、初心者や旅行者でもキャンプを手ぶらで楽しめるという点が人気を博しています。多くのメディアにも取り上げられている、注目のキャンプ場です。',
    ],
  },
  {
    name: 'Kitchen Garden及川農園',
    url: 'https://kitchengardenjp.com/',
    image: '/images/tourism/kitchen-garden.jpg',
    paragraphs: [
      '北海道・ニセコ町にほど近い蘭越町にある、ファームステイが楽しめる農園です。',
      '日本国内だけではなく、インバウンドの観光客にも、アグリツーリズムを体験してもらうことができます。また、農園で収穫した野菜の直送販売も行っています。',
    ],
  },
  {
    name: '函灯',
    image: '/images/tourism/hakodate.jpg',
    paragraphs: [
      '戦前の古い建物を改装した、趣ある函館のテナントビルです。函館元町エリアの金森倉庫徒歩2分、函館の人気観光スポットである『八幡坂』や十字街駅からもほど近い、好立地に位置しています。',
      '※現在、このテナントビルを活用してくださる起業家を募集しています※',
    ],
    blankLine: true,
  },
];

export const tourismConnect = {
  title: '投資先同士の連携&ネットワークの拡充',
  titleMobile: '投資先同士の連携&\nネットワークの拡充',
  image: '/images/photos/connect.jpg',
  paragraphs: [
    '観光分野において、バリュービルドが投資先を決める上で重視しているのが『シナジー』です。',
    'ビジネスの成功の鍵は、いかに自社の強みを強化し、相乗効果が見込める他社と連携をすることが成功の鍵であると当社は考えます。',
    '参入障壁の低い観光分野においては、ユニークなサービスを展開し続けることが企業の生存率を高めます。バリュービルドでは投資先の創業者たちが円滑なコミュニケーションをとり合い、各々のネットワークを紹介できる関係性の構築づくりをサポートします。そのことにより、多くのコラボレーションが生れています。',
  ],
  blankLines: 3, // desktop; the tablet/phone version ends with 1
};

// --- Start-Ups & Real Estate -------------------------------------------------
// Each project is a photo collage. `null` marks a photo whose file is missing
// on the original (404): it leaves the same small gap the original shows.
// Set it to an image path once a photo is available.

export interface Project {
  title: string;
  titleMobile?: string; // tablet/phone title, if different
  image: string; // main photo (large, rounded)
  imageSize: [number, number]; // its pixel size (width, height)
  // Desktop: two smaller photos to the left of the main one.
  sideImages: [string | null, string | null];
  // Tablet/phone: second and third photos under the main one.
  mobileImages: [string | null, string | null];
  paragraphs: string[]; // desktop
  paragraphsMobile: string[]; // tablet/phone
  blankLine?: boolean; // desktop text ends with an empty line (tablet/phone always do)
}

export const realEstateProjects: Project[] = [
  {
    title: 'マンスリーアパート × 訪問介護事業者',
    image: '/images/projects/care.jpg',
    imageSize: [960, 540],
    sideImages: ['/images/projects/uruoi-hachiken.png', null],
    mobileImages: ['/images/projects/uruoi-hachiken.png', null],
    paragraphs: [
      '低稼働率のマンスリーマンションを取得し、エレベーターなど必要な設備を追加し、訪問介護事業者に事業参画してもらいました。同事業者が高齢入居者のための食事提供も行うことにより、使い道がなかったマンスリーマンションが低所得者向けの高齢者住宅へと生まれ変わりました。',
    ],
    paragraphsMobile: [
      '低稼働率のマンスリーマンションを取得し、エレベーターなど必要な設備を追加し、訪問介護事業者に事業参画してもらいました。同事業者が高齢入居者のための食事提供も行うことにより、使い道がなかったマンスリーマンションが低所得者向けの高齢者住宅へと生まれ変わりました。',
    ],
    blankLine: true,
  },
  {
    title: '石蔵 × レストラン × ゲストハウス',
    image: '/images/projects/stone-and-iron-night.jpg',
    imageSize: [962, 642],
    sideImages: [null, null],
    mobileImages: [null, null],
    paragraphs: [
      '「100年の歴史があるのに使われていない石蔵」というユニークな不動産を購入し、バリュービルドのネットワークを活用してリノベーションしました。自分のレストランを開業したいという若者と、ジョイントベンチャーを組むことで生まれ変わった石蔵が、100年前の趣を残しつつ、現代にその魅力を発信し続けます。',
    ],
    paragraphsMobile: [
      '「100年の歴史があるのに使われていない石蔵」というユニークな不動産を購入し、バリュービルドのネットワークを活用してリノベーションしました。自分のレストランを開業したいという若者と、ジョイントベンチャーを組むことで生まれ変わった石蔵が、100年前の趣を残しつつ、現代にその魅力を発信し続けます。',
    ],
  },
  {
    title: '歴史的建造物 × ブティックホテル',
    image: '/images/tourism/kyoto-machiya-fukune.jpg',
    imageSize: [1200, 801],
    sideImages: [null, null],
    mobileImages: [null, null],
    paragraphs: [
      '廃墟と化した歴史的建造物を購入。再建ができないというデメリットを逆手に取り、趣を残した内装へとリノベーション。モダンで美しいデザインにすることで、ブティックホテルとして新たな価値を見出しました。',
    ],
    paragraphsMobile: [
      '廃墟と化した歴史的建造物を購入。再建ができないというデメリットを逆手に取り、趣を残した内装へとリノベーション。モダンで美しいデザインにすることで、ブティックホテルとして新たな価値を見出しました。',
    ],
  },
  {
    title: '農業×ホテル',
    titleMobile: '農業 × ホテル',
    image: '/images/projects/farm.jpg',
    imageSize: [1200, 800],
    sideImages: [null, null],
    mobileImages: [null, '/images/projects/farm-cottage.jpg'],
    // Desktop repeats the boutique-hotel text, as on the original.
    paragraphs: [
      '廃墟と化した歴史的建造物を購入。再建ができないというデメリットを逆手に取り、趣を残した内装へとリノベーション。モダンで美しいデザインにすることで、ブティックホテルとして新たな価値を見出しました。',
    ],
    paragraphsMobile: [
      '農家さんの所有する、趣溢れる農作業所をコテージ風に改装。新たにシャワーやトイレを設置し、インテリアデザイナー監修のもと家具を配置することで、「ファームステイ」ができる環境を整備しました。',
      '農家さんは予約管理を行う必要がなく本業に専念できるため、ファームステイビジネスは収入源の1つとして見込め、人手不足が深刻化する農業への活路を見出しました。',
    ],
  },
];
