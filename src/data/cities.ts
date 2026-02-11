import { City, CountryId, CountryInfo } from "@/types/game";

const cities: City[] = [
  // ===== CHINA =====
  {
    id: "beijing",
    name: "北京",
    nameEn: "Beijing",
    country: "china",
    rank: 1,
    businessDesc:
      "Lobby government officials and inspect IT companies in Zhongguancun, known as China's Silicon Valley.",
    tourismDesc:
      "Walk along the Great Wall of China or imagine the life of emperors at the Forbidden City.",
    businessQuiz: {
      question: "What is the purpose of your negotiations with the Chinese government?",
      answer: "1. I am here to build relationships with key officials.\n2. We aim to lobby for favorable regulations.",
      translation: "1. 主要な役人と関係を築くために来ました。\n2. 有利な規制緩和を求めてロビー活動を行うことが目的です。",
    },
    tourismQuiz: {
      question: "What are your plans for sightseeing in Beijing?",
      answer: "1. I plan to hike a section of the Great Wall.\n2. I want to visit the Forbidden City to see the ancient architecture.",
      translation: "1. 万里の長城の一部をハイキングする予定です。\n2. 古代建築を見るために紫禁城を訪れたいです。",
    },
  },
  {
    id: "shanghai",
    name: "上海",
    nameEn: "Shanghai",
    country: "china",
    rank: 2,
    businessDesc:
      "Conduct business negotiations in Lujiazui, the financial district, or inspect one of the world's largest container ports.",
    tourismDesc:
      "Enjoy the retro Western-style buildings on the Bund and the night view of skyscrapers across the river.",
    businessQuiz: {
      question: "Why is Shanghai important for our business expansion?",
      answer: "1. It is the financial hub of Asia, perfect for finding investors.\n2. We need to inspect the logistics efficiency at the container port.",
      translation: "1. アジアの金融ハブであり、投資家を探すのに最適だからです。\n2. コンテナ港での物流効率を視察する必要があるからです。",
    },
    tourismQuiz: {
      question: "How would you describe the view from the Bund?",
      answer: "1. The contrast between the old buildings and the modern skyline is amazing.\n2. The night view of the skyscrapers across the river is breathtaking.",
      translation: "1. 古い建物と近代的なスカイラインの対比が素晴らしいです。\n2. 川の向こう側の超高層ビルの夜景が息をのむほど美しいです。",
    },
  },
  {
    id: "xian",
    name: "西安",
    nameEn: "Xi'an",
    country: "china",
    rank: 3,
    businessDesc:
      "Research the aerospace industry and land logistics networks as a key hub of the Belt and Road Initiative.",
    tourismDesc:
      "View thousands of pottery soldiers at the Terracotta Warriors museum and visit the stele marking the start of the Silk Road.",
    businessQuiz: {
      question: "What specific sector are you researching in Xi'an?",
      answer: "1. We are looking into the aerospace manufacturing capabilities here.\n2. We are analyzing the logistics network for the Belt and Road Initiative.",
      translation: "1. ここの航空宇宙製造能力について調査しています。\n2. 一帯一路構想に向けた物流ネットワークを分析しています。",
    },
    tourismQuiz: {
      question: "What is the main attraction you want to see in Xi'an?",
      answer: "1. I definitely want to see the Terracotta Army.\n2. I'm interested in the history of the Silk Road.",
      translation: "1. 間違いなく兵馬俑を見たいです。\n2. シルクロードの歴史に興味があります。",
    },
  },

  // ===== INDIA =====
  {
    id: "delhi",
    name: "デリー",
    nameEn: "Delhi",
    country: "india",
    rank: 1,
    businessDesc:
      "Handle licensing procedures in the capital and visit offices of Japanese and foreign companies in the suburbs.",
    tourismDesc:
      "Tour magnificent Islamic architecture such as the Red Fort and Humayun's Tomb.",
    businessQuiz: {
      question: "What is your main objective in Delhi this time?",
      answer: "1. I need to complete the licensing procedures for our new branch.\n2. I am visiting our partners' offices to discuss future expansion.",
      translation: "1. 新しい支店の許認可手続きを完了させる必要があります。\n2. 将来の拡大について話し合うため、パートナーのオフィスを訪問しています。",
    },
    tourismQuiz: {
      question: "What kind of architecture are you interested in seeing?",
      answer: "1. I want to explore the magnificent Islamic architecture like the Red Fort.\n2. I plan to visit Humayun's Tomb to see the beautiful gardens.",
      translation: "1. レッド・フォートのような壮大なイスラム建築を探検したいです。\n2. 美しい庭園を見るためにフマユーン廟を訪れる予定です。",
    },
  },
  {
    id: "agra",
    name: "アグラ",
    nameEn: "Agra",
    country: "india",
    rank: 3,
    businessDesc:
      "Purchase export-oriented traditional handicrafts like marble, leather, and carpets, and visit workshops.",
    tourismDesc:
      "Admire the Taj Mahal, the world's most beautiful mausoleum, at sunrise or sunset.",
    businessQuiz: {
      question: "What kind of products are you sourcing in Agra?",
      answer: "1. We are looking for high-quality marble handicrafts for export.\n2. I am visiting workshops to buy traditional leather goods directly.",
      translation: "1. 輸出用の高品質な大理石の工芸品を探しています。\n2. 伝統的な革製品を直接買い付けるために工房を回っています。",
    },
    tourismQuiz: {
      question: "When is the best time to visit the Taj Mahal?",
      answer: "1. I recommend visiting at sunrise to avoid the crowds.\n2. The view at sunset is absolutely stunning with the changing colors.",
      translation: "1. 混雑を避けるために日の出の時間帯に行くのをお勧めします。\n2. 夕暮れ時の景色は、色が変化して本当に素晴らしいです。",
    },
  },
  {
    id: "mumbai",
    name: "ムンバイ",
    nameEn: "Mumbai",
    country: "india",
    rank: 2,
    businessDesc:
      "Conduct financial research at the Reserve Bank or Stock Exchange, or consider investing in the Bollywood film industry.",
    tourismDesc:
      "Take a ferry from the Gateway of India to Elephanta Island to see the cave temples.",
    businessQuiz: {
      question: "Why are you visiting the Stock Exchange today?",
      answer: "1. We are analyzing the current market trends in India.\n2. I have a meeting regarding a potential listing for our company.",
      translation: "1. インドの現在の市場動向を分析しています。\n2. 自社の上場の可能性について会議があります。",
    },
    tourismQuiz: {
      question: "How do you get to the Elephanta Caves?",
      answer: "1. You need to take a ferry from the Gateway of India.\n2. It's a short boat ride away from the harbor.",
      translation: "1. インド門からフェリーに乗る必要があります。\n2. 港から船ですぐの距離です。",
    },
  },

  // ===== GERMANY =====
  {
    id: "berlin",
    name: "ベルリン",
    nameEn: "Berlin",
    country: "germany",
    rank: 1,
    businessDesc:
      "Search for investors in Europe's hottest startup hub or collaborate with the creative industry.",
    tourismDesc:
      "Experience modern history and art at the Berlin Wall (East Side Gallery) and Museum Island.",
    businessQuiz: {
      question: "Why do you think Berlin is attractive for startups?",
      answer: "1. It is a major hub for investors and creative talent in Europe.\n2. The ecosystem here strongly supports new technology companies.",
      translation: "1. ヨーロッパにおける投資家やクリエイティブな人材の主要な拠点だからです。\n2. ここのエコシステムは新しいテクノロジー企業を強力に支援しているからです。",
    },
    tourismQuiz: {
      question: "What can you learn from visiting the Berlin Wall?",
      answer: "1. It offers a glimpse into the turbulent modern history of the city.\n2. The art on the wall represents a message of freedom and unity.",
      translation: "1. この街の激動の現代史を垣間見ることができます。\n2. 壁に描かれたアートは、自由と団結のメッセージを表しています。",
    },
  },
  {
    id: "munich",
    name: "ミュンヘン",
    nameEn: "Munich",
    country: "germany",
    rank: 2,
    businessDesc:
      "Inspect the headquarters of world-class automobile manufacturers or negotiate with the heavy electrical and insurance industries.",
    tourismDesc:
      "Drink from a 1-liter mug at a beer hall or watch the Glockenspiel at the Town Hall.",
    businessQuiz: {
      question: "What is the agenda for the headquarters visit?",
      answer: "1. We are going to inspect the production line and quality control.\n2. We have a meeting with the executives to discuss a global partnership.",
      translation: "1. 生産ラインと品質管理を視察する予定です。\n2. グローバルパートナーシップについて議論するために幹部と会議があります。",
    },
    tourismQuiz: {
      question: "What is a popular activity for tourists in Munich?",
      answer: "1. Enjoying a large beer at a traditional beer hall is a must.\n2. Watching the mechanical clock performance at the Town Hall is very popular.",
      translation: "1. 伝統的なビアホールで大きなビールを楽しむのは外せません。\n2. 市庁舎でのからくり時計のパフォーマンスを見るのがとても人気です。",
    },
  },
  {
    id: "frankfurt",
    name: "フランクフルト",
    nameEn: "Frankfurt",
    country: "germany",
    rank: 3,
    businessDesc:
      "Engage in activities in the financial district home to the ECB, or exhibit at one of the world's largest international trade fairs.",
    tourismDesc:
      "Visit Goethe's birthplace or see traditional timber-framed houses at the Römerberg.",
    businessQuiz: {
      question: "What is your goal at the trade fair this year?",
      answer: "1. We want to showcase our latest products to international buyers.\n2. Our goal is to network with potential partners in the industry.",
      translation: "1. 最新の製品を海外のバイヤーに披露したいと考えています。\n2. 業界の潜在的なパートナーとのネットワークを築くことが目標です。",
    },
    tourismQuiz: {
      question: "What cultural sites are you planning to visit in Frankfurt?",
      answer: "1. I plan to visit the house where the great writer Goethe was born.\n2. I want to walk around the old town to see the traditional architecture.",
      translation: "1. 文豪ゲーテが生まれた家を訪れる予定です。\n2. 伝統的な建築を見るために旧市街を散策したいです。",
    },
  },

  // ===== USA =====
  {
    id: "newyork",
    name: "ニューヨーク",
    nameEn: "New York",
    country: "usa",
    rank: 1,
    businessDesc:
      "Trade securities on Wall Street or hold advertising and media strategy meetings on Madison Avenue.",
    tourismDesc:
      "Watch a musical on Broadway or walk through the hustle and bustle of Times Square.",
    businessQuiz: {
      question: "What is the focus of the strategy meeting on Madison Avenue?",
      answer: "1. We are discussing the direction of our global advertising campaign.\n2. We need to finalize our media strategy for the next quarter.",
      translation: "1. グローバル広告キャンペーンの方向性について議論しています。\n2. 次の四半期のメディア戦略を確定させる必要があります。",
    },
    tourismQuiz: {
      question: "How would you spend an evening in New York?",
      answer: "1. I would love to see a famous musical on Broadway.\n2. Walking through the bright lights of Times Square is an experience in itself.",
      translation: "1. ブロードウェイで有名なミュージカルを観たいです。\n2. タイムズスクエアの輝くネオンの中を歩くこと自体が良い経験になります。",
    },
  },
  {
    id: "lasvegas",
    name: "ラスベガス",
    nameEn: "Las Vegas",
    country: "usa",
    rank: 3,
    businessDesc:
      "Participate in massive conventions like CES and research hospitality businesses.",
    tourismDesc:
      "Try your luck at a casino, or watch a luxurious fountain show or Cirque du Soleil.",
    businessQuiz: {
      question: "Why are you attending the convention in Las Vegas?",
      answer: "1. To see the latest trends in consumer electronics at CES.\n2. It's a great opportunity to network with industry leaders from around the world.",
      translation: "1. CESで家電製品の最新トレンドを見るためです。\n2. 世界中の業界リーダーとネットワークを作る絶好の機会だからです。",
    },
    tourismQuiz: {
      question: "Besides gambling, what is there to do in Las Vegas?",
      answer: "1. You can watch spectacular shows like Cirque du Soleil.\n2. The fountain shows in front of the major hotels are amazing.",
      translation: "1. シルク・ド・ソレイユのような壮大なショーを見ることができます。\n2. 主要ホテルの前で行われる噴水ショーは素晴らしいです。",
    },
  },
  {
    id: "losangeles",
    name: "ロサンゼルス",
    nameEn: "Los Angeles",
    country: "usa",
    rank: 2,
    businessDesc:
      "Negotiate with the Hollywood film industry or inspect the emerging tech area known as \"Silicon Beach.\"",
    tourismDesc:
      "Take photos with the Hollywood Sign in the background or feel the sea breeze at Santa Monica Pier.",
    businessQuiz: {
      question: "What are you discussing with the film studio?",
      answer: "1. We are negotiating the distribution rights for a new movie.\n2. We are discussing a potential collaboration for a film project.",
      translation: "1. 新作映画の配給権について交渉しています。\n2. 映画プロジェクトのコラボレーションの可能性について話し合っています。",
    },
    tourismQuiz: {
      question: "Where is a good spot for sightseeing in LA?",
      answer: "1. Santa Monica Pier is great for enjoying the ocean view and attractions.\n2. You should go see the famous Hollywood Sign on the hill.",
      translation: "1. サンタモニカ・ピアは、海の景色やアトラクションを楽しむのに最高です。\n2. 丘の上にある有名なハリウッドサインを見に行くべきです。",
    },
  },

  // ===== BRAZIL =====
  {
    id: "rio",
    name: "リオデジャネイロ",
    nameEn: "Rio de Janeiro",
    country: "brazil",
    rank: 2,
    businessDesc:
      "Negotiate resources and energy with state-run oil companies or investigate investments in tourism infrastructure.",
    tourismDesc:
      "Look up at the Christ the Redeemer statue on Corcovado or relax at Copacabana Beach.",
    businessQuiz: {
      question: "What is the topic of your meeting with the energy company?",
      answer: "1. We are discussing the development of new oil fields off the coast.\n2. We are looking into renewable energy investment opportunities.",
      translation: "1. 沖合の新しい油田開発について議論しています。\n2. 再生可能エネルギーへの投資機会を調査しています。",
    },
    tourismQuiz: {
      question: "What is the most famous landmark in Rio?",
      answer: "1. The statue of Christ the Redeemer is definitely the most iconic.\n2. Copacabana Beach is famous worldwide for its beauty and atmosphere.",
      translation: "1. キリスト像は間違いなく最も象徴的なランドマークです。\n2. コパカバーナビーチはその美しさと雰囲気で世界的に有名です。",
    },
  },
  {
    id: "saopaulo",
    name: "サンパウロ",
    nameEn: "São Paulo",
    country: "brazil",
    rank: 1,
    businessDesc:
      "Meet with multinational corporations in the Southern Hemisphere's largest business city and oversee agribusiness operations.",
    tourismDesc:
      "Visit the Sao Paulo Museum of Art (MASP) or learn about the history of Japanese immigrants in Liberdade.",
    businessQuiz: {
      question: "Why did you choose Sao Paulo for the regional headquarters?",
      answer: "1. It is the business center of the Southern Hemisphere with a huge market.\n2. Many multinational companies have their bases here, making business easier.",
      translation: "1. 巨大な市場を持つ南半球のビジネスセンターだからです。\n2. 多くの多国籍企業がここに拠点を置いており、ビジネスがしやすいからです。",
    },
    tourismQuiz: {
      question: "What is unique about the Liberdade district?",
      answer: "1. It has the largest Japanese community outside of Japan.\n2. You can find authentic Japanese food and culture right here in Brazil.",
      translation: "1. 日本国外で最大の日系コミュニティがあります。\n2. ブラジルにいながら本格的な日本食や文化に触れることができます。",
    },
  },
  {
    id: "manaus",
    name: "マナウス",
    nameEn: "Manaus",
    country: "brazil",
    rank: 3,
    businessDesc:
      "Inspect precision equipment factories utilizing tax incentives in the \"Manaus Free Zone\" deep in the Amazon.",
    tourismDesc:
      "Take a boat to see the \"Meeting of Waters,\" where two differently colored rivers flow side by side without mixing.",
    businessQuiz: {
      question: "What are the benefits of the Manaus Free Zone?",
      answer: "1. Companies can benefit from significant tax incentives for manufacturing.\n2. It encourages industrial development in the Amazon region.",
      translation: "1. 企業は製造に関して大幅な税制優遇を受けることができます。\n2. アマゾン地域での産業開発を促進しています。",
    },
    tourismQuiz: {
      question: "What is special about the \"Meeting of Waters\"?",
      answer: "1. It's where the black Rio Negro meets the sandy Amazon River.\n2. The two rivers flow together for miles without mixing due to differences in speed and temperature.",
      translation: "1. 黒いネグロ川と砂色のアマゾン川が合流する場所です。\n2. 流速と水温の違いにより、2つの川が混ざり合わずに何マイルも並行して流れます。",
    },
  },
];

export const countries: CountryInfo[] = [
  {
    id: "china",
    name: "中国",
    nameEn: "China",
    emoji: "\u{1F1E8}\u{1F1F3}",
    color: "#dc2626",
    cities: cities.filter((c) => c.country === "china"),
  },
  {
    id: "india",
    name: "インド",
    nameEn: "India",
    emoji: "\u{1F1EE}\u{1F1F3}",
    color: "#f97316",
    cities: cities.filter((c) => c.country === "india"),
  },
  {
    id: "germany",
    name: "ドイツ",
    nameEn: "Germany",
    emoji: "\u{1F1E9}\u{1F1EA}",
    color: "#eab308",
    cities: cities.filter((c) => c.country === "germany"),
  },
  {
    id: "usa",
    name: "アメリカ",
    nameEn: "USA",
    emoji: "\u{1F1FA}\u{1F1F8}",
    color: "#2563eb",
    cities: cities.filter((c) => c.country === "usa"),
  },
  {
    id: "brazil",
    name: "ブラジル",
    nameEn: "Brazil",
    emoji: "\u{1F1E7}\u{1F1F7}",
    color: "#16a34a",
    cities: cities.filter((c) => c.country === "brazil"),
  },
];

export const allCities = cities;

export function getCitiesByCountry(countryId: CountryId): City[] {
  return cities.filter((c) => c.country === countryId);
}

export function getCityById(cityId: string): City | undefined {
  return cities.find((c) => c.id === cityId);
}

export function getCountryById(countryId: CountryId): CountryInfo | undefined {
  return countries.find((c) => c.id === countryId);
}

// Probability tiers for business earnings by city rank
// Rank 1 (Famous): lower reward, easier
// Rank 2 (Notable): balanced
// Rank 3 (Hidden Gem): higher reward chance
const businessTiers: Record<number, { threshold: number; min: number; max: number }[]> = {
  1: [
    { threshold: 0.92,  min: 1000,   max: 5000 },
    { threshold: 0.97,  min: 5001,   max: 9999 },
    { threshold: 0.995, min: 10000,  max: 99999 },
    { threshold: 0.999, min: 100000, max: 499999 },
    { threshold: 1.0,   min: 500000, max: 1000000 },
  ],
  2: [
    { threshold: 0.84,  min: 1000,   max: 5000 },
    { threshold: 0.90,  min: 5001,   max: 9999 },
    { threshold: 0.95,  min: 10000,  max: 99999 },
    { threshold: 0.99,  min: 100000, max: 499999 },
    { threshold: 1.0,   min: 500000, max: 1000000 },
  ],
  3: [
    { threshold: 0.70,  min: 1000,   max: 5000 },
    { threshold: 0.80,  min: 5001,   max: 9999 },
    { threshold: 0.90,  min: 10000,  max: 99999 },
    { threshold: 0.97,  min: 100000, max: 499999 },
    { threshold: 1.0,   min: 500000, max: 1000000 },
  ],
};

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function getBusinessBaseAmount(rank: 1 | 2 | 3): number {
  const roll = Math.random();
  const tiers = businessTiers[rank];
  for (const tier of tiers) {
    if (roll < tier.threshold) {
      return randInt(tier.min, tier.max);
    }
  }
  return tiers[tiers.length - 1].min;
}

export function getTourismBaseAmount(rank: 1 | 2 | 3): number {
  switch (rank) {
    case 1: return -1000;
    case 2: return -500;
    case 3: return -100;
  }
}