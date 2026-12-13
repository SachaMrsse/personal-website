// What I like: one topic per row, opened on click. Every sentence comes from Sacha.

import type { L } from "@/components/t";

export type Like = {
  slug: string;
  title: L;
  line: L; // one sentence, shown closed
  body: L[]; // paragraphs, shown open
  frame: number; // which of the 23 frames illustrates it (1 to 23)
  facts: { label: L; value: L }[]; // the topic as data
  follow?: { label: L; href: string }[]; // accounts, sites, research
  funds?: boolean; // show the venture firms I follow
  companies?: boolean; // show the companies I like (content/companies.ts)
};

export const likes: Like[] = [
  {
    slug: "nature",
    title: { en: "Nature & landscapes", fr: "La nature et les paysages", zh: "自然与风景" },
    line: { en: "The beauty of a landscape, wherever it is.", fr: "La beauté d'un paysage, où qu'il soit.", zh: "风景之美，无论身在何处。" },
    body: [
      { en: "I love nature and the beauty of landscapes.", fr: "J'aime la nature et la beauté des paysages.", zh: "我热爱自然，热爱风景之美。" },
      {
        en: "Some of the places I've seen are simply magnificent. I won't describe them here: I'd rather let you picture your own.",
        fr: "Certains endroits que j'ai vus sont tout simplement magnifiques. Je ne les décrirai pas ici : je préfère vous laisser imaginer les vôtres.",
        zh: "我见过的一些地方美得令人惊叹。这里我不去描述它们：我更愿意让你想象属于你自己的风景。",
      },
    ],
    frame: 19,
    facts: [{ label: { en: "What", fr: "Quoi", zh: "内容" }, value: { en: "Landscapes, hiking", fr: "Paysages, randonnée", zh: "风景、徒步" } }],
  },
  {
    slug: "travel",
    title: { en: "Travel & cultures", fr: "Les voyages et les cultures", zh: "旅行与文化" },
    line: { en: "Paris, Reims, Tallinn, Shanghai, and the next ones.", fr: "Paris, Reims, Tallinn, Shanghai, et les suivantes.", zh: "巴黎、兰斯、塔林、上海，还有下一站。" },
    body: [
      {
        en: "I love travelling and discovering different cultures. My studies took me from France to Estonia and to China.",
        fr: "J'aime voyager et découvrir d'autres cultures. Mes études m'ont emmené de la France à l'Estonie puis en Chine.",
      zh: "我喜欢旅行，喜欢了解不同的文化。求学之路带我从法国到爱沙尼亚，再到中国。",
    },
      {
        en: "In China, a summer job paid for trips to Shenzhen, Guangzhou, Hangzhou, Beijing and Chongqing. Next, a more remote province. Every culture gives me a different way of seeing things.",
        fr: "En Chine, mon job d'été m'a payé des voyages à Shenzhen, Canton, Hangzhou, Pékin et Chongqing. Prochaine étape : une province plus éloignée. Chaque culture m'ouvre une autre façon de voir les choses.",
        zh: "在中国，暑期打工攒下的钱让我去了深圳、广州、杭州、北京和重庆。下一站：一个更偏远的省份。每一种文化都让我换一个角度看世界。",
      },
    ],
    frame: 7,
    facts: [
      { label: { en: "Lived in", fr: "J'ai vécu en", zh: "生活过的国家" }, value: { en: "France, Estonia, China", fr: "France, Estonie, Chine", zh: "法国、爱沙尼亚、中国" } },
      { label: { en: "In China", fr: "En Chine", zh: "在中国" }, value: { en: "Shanghai, Shenzhen, Guangzhou, Hangzhou, Beijing, Chongqing", fr: "Shanghai, Shenzhen, Canton, Hangzhou, Pékin, Chongqing", zh: "上海、深圳、广州、杭州、北京、重庆" } },
      { label: { en: "Citizen", fr: "Nationalités", zh: "国籍" }, value: { en: "France & New Zealand", fr: "France & Nouvelle-Zélande", zh: "法国和新西兰" } },
      { label: { en: "Languages", fr: "Langues", zh: "语言" }, value: { en: "French, English, Mandarin (beginner)", fr: "Français, anglais, mandarin (débutant)", zh: "法语、英语、中文（初学）" } },
    ],
  },
  {
    slug: "chess",
    title: { en: "Chess", fr: "Les échecs", zh: "国际象棋" },
    line: { en: "Learned when my body couldn't keep up, so my mind did.", fr: "Appris quand mon corps ne suivait plus, alors ma tête a pris le relais.", zh: "身体跟不上的时候，就让头脑接力。" },
    body: [
      {
        en: "As a child I spent two years in hospital. When I came out, football was no longer possible, so my parents signed me up for a youth chess club, where I played for two years to train my brain while my body caught up.",
        fr: "Enfant, j'ai été hospitalisé pendant deux ans. À la sortie, le foot n'était plus possible, alors mes parents m'ont inscrit dans un club d'échecs pour jeunes, où j'ai joué deux ans pour entraîner mon cerveau pendant que mon corps récupérait.",
      zh: "小时候我住院两年。出院后不能再踢足球，父母就给我报了青少年国际象棋俱乐部。我在那里下了两年棋，一边锻炼头脑，一边等身体慢慢恢复。",
    },
      { en: "Then I stopped for more than six years. I'm now picking it back up, little by little, on chess.com.", fr: "Puis j'ai arrêté pendant plus de six ans. Je reprends aujourd'hui, petit à petit, sur chess.com.", zh: "后来我停了六年多。现在我在 chess.com 上一点点重新开始。" },
    ],
    frame: 3,
    facts: [
      { label: { en: "Started", fr: "Début", zh: "起点" }, value: { en: "Youth chess club, 2 years", fr: "Club d'échecs jeunes, 2 ans", zh: "青少年国际象棋俱乐部，两年" } },
      { label: { en: "Why", fr: "Pourquoi", zh: "原因" }, value: { en: "To train my brain after hospital", fr: "Entraîner mon cerveau après l'hôpital", zh: "出院后锻炼头脑" } },
      { label: { en: "Now", fr: "Aujourd'hui", zh: "现在" }, value: { en: "Back on chess.com after 6+ years", fr: "Reprise sur chess.com après 6 ans", zh: "停了六年多后，回到 chess.com" } },
    ],
  },
  {
    slug: "poker",
    title: { en: "Poker, for fun", fr: "Le poker, pour le plaisir", zh: "扑克，纯属娱乐" },
    line: { en: "Recreational, never at the casino.", fr: "Récréatif, jamais au casino.", zh: "只为娱乐，从不去赌场。" },
    body: [
      {
        en: "I play poker for fun, never for big money at a casino. To me it's the perfect game of wits: you take a risk and get rewarded, or you lose; you bluff and get bluffed; you play the maths and the feel, and you read the people around the table.",
        fr: "Je joue au poker pour le plaisir, jamais pour de grosses sommes au casino. Pour moi, c'est le jeu intelligent parfait : on prend un risque et on est récompensé, ou on perd ; on bluffe et on se fait bluffer ; on joue les probabilités et le ressenti, et on lit les gens autour de la table.",
      zh: "我打扑克只是为了好玩，从不去赌场下大注。在我看来，这是最完美的智力游戏：承担风险，可能获得回报，也可能输；诈唬别人，也被别人诈唬；既算概率，也凭感觉，还要读懂牌桌上的每一个人。",
    },
      {
        en: "Here in Shanghai, I play with a group of eight friends for small stakes: the loser buys the coffee, about one euro here. Lately I've been studying the game seriously, its strategy and its probabilities.",
        fr: "Ici à Shanghai, je joue avec un groupe de huit amis, avec un petit enjeu : le perdant paie le café, environ un euro ici. Ces derniers temps, j'étudie le jeu sérieusement, sa stratégie et ses probabilités.",
        zh: "在上海，我和八个朋友一起玩，赌注很小：输的人请喝咖啡，在这里大约一欧元。最近我在认真研究这个游戏的策略和概率。",
      },
    ],
    frame: 22,
    facts: [
      { label: { en: "Style", fr: "Style", zh: "风格" }, value: { en: "Recreational", fr: "Récréatif", zh: "娱乐" } },
      { label: { en: "Not", fr: "Jamais", zh: "从不" }, value: { en: "Big money, casinos", fr: "Grosses sommes, casinos", zh: "大额下注、赌场" } },
      { label: { en: "Skills", fr: "Compétences", zh: "能力" }, value: { en: "Probabilities, risk, reading people", fr: "Probabilités, risque, lire les gens", zh: "概率、风险、读懂他人" } },
    ],
  },
  {
    slug: "venture",
    title: { en: "Finance, VC & startups", fr: "La finance, le VC et les startups", zh: "金融、风险投资与创业" },
    line: { en: "Next: an MSc in Finance, to invest.", fr: "Prochaine étape : un MSc in Finance, pour investir.", zh: "下一步：攻读金融硕士，走向投资。" },
    body: [
      {
        en: "My goal is an MSc in Finance at one of the best schools, to specialise in investment and management: venture capital, private equity, M&A and wealth management.",
        fr: "Mon objectif est un MSc in Finance dans l'une des meilleures écoles, pour me spécialiser en investissement et en gestion : capital-risque, private equity, M&A et gestion de patrimoine.",
      zh: "我的目标是在顶尖院校攻读金融硕士，专攻投资与管理方向：风险投资、私募股权、并购和财富管理。",
    },
      {
        en: "Having co-founded Antoo, I pay as much attention to the questions investors ask as to the pitch itself. These are the venture firms I follow, starting with two French ones I admire: Kima Ventures and Founders Future. Independent notes: I am not affiliated with these firms and I am not an investor.",
        fr: "Après avoir co-fondé Antoo, je fais autant attention aux questions des investisseurs qu'au pitch lui-même. Voici les fonds que je suis, à commencer par deux fonds français que j'admire : Kima Ventures et Founders Future. Notes indépendantes : je ne suis lié à aucun de ces fonds et je ne suis pas investisseur.",
      zh: "联合创办 Antoo 之后，我对投资人提出的问题和路演本身同样重视。下面是我关注的风险投资机构，首先是两家我很欣赏的法国基金：Kima Ventures 和 Founders Future。这些都是个人笔记：我与这些机构没有任何关系，也不是投资人。",
    },
      {
        en: "Next for this page: case studies, a detailed look at each fund and at the creators I follow, and then my own posts.",
        fr: "La suite pour cette page : des études de cas, un regard détaillé sur chaque fonds et sur les créateurs que je suis, puis mes propres publications.",
        zh: "这一页接下来的计划：做案例分析，深入研究每一家基金和我关注的内容创作者，然后开始发布我自己的观点。",
      },
    ],
    frame: 12,
    facts: [
      { label: { en: "Goal", fr: "Objectif", zh: "目标" }, value: { en: "MSc in Finance, top schools", fr: "MSc in Finance, meilleures écoles", zh: "金融硕士，顶尖院校" } },
      { label: { en: "Target roles", fr: "Métiers visés", zh: "目标职位" }, value: { en: "VC, PE, M&A, wealth management", fr: "VC, PE, M&A, gestion de patrimoine", zh: "风险投资、私募股权、并购、财富管理" } },
      { label: { en: "Built", fr: "Construit", zh: "创办" }, value: { en: "Antoo, 2024 - 2026", fr: "Antoo, 2024 - 2026", zh: "Antoo，2024 - 2026" } },
    ],
    funds: true,
    companies: true,
  },
  {
    slug: "learning",
    title: { en: "Learning new things", fr: "Apprendre de nouvelles choses", zh: "学习新事物" },
    line: { en: "Right now: AI, data, and every hackathon I can join.", fr: "En ce moment : l'IA, la data, et tous les hackathons possibles.", zh: "目前：人工智能、数据，以及每一场能参加的黑客松。" },
    body: [
      {
        en: "I love learning new things. Right now I'm learning to work well with AI and with data, with the aim of becoming a data and AI scientist. This website is part of that.",
        fr: "J'adore apprendre de nouvelles choses. En ce moment, j'apprends à bien travailler avec l'IA et avec la data, avec l'objectif de devenir data et AI scientist. Ce site en fait partie.",
      zh: "我热爱学习新事物。目前我在学习如何用好人工智能和数据，目标是成为数据与人工智能科学家。这个网站就是其中的一部分。",
    },
      {
        en: "I love hackathons and I'm open to all of them: it's the best way I know to learn fast and meet people.",
        fr: "J'adore les hackathons et je suis partant pour tous : c'est la meilleure façon que je connaisse d'apprendre vite et de rencontrer du monde.",
      zh: "我热爱黑客松，任何一场我都愿意参加：这是我所知道的学得最快、认识新朋友最好的方式。",
    },
    ],
    frame: 16,
    facts: [
      { label: { en: "Learning", fr: "J'apprends", zh: "正在学习" }, value: { en: "AI, data, poker strategy", fr: "L'IA, la data, la stratégie au poker", zh: "人工智能、数据、扑克策略" } },
      { label: { en: "Aim", fr: "Objectif", zh: "目标" }, value: { en: "Data & AI scientist", fr: "Data & AI scientist", zh: "数据与人工智能科学家" } },
      { label: { en: "Last hackathon", fr: "Dernier hackathon", zh: "最近的黑客松" }, value: { en: "OpenClaw, Dec 2026", fr: "OpenClaw, déc. 2026", zh: "OpenClaw，2026 年 12 月" } },
    ],
    follow: [{ label: { en: "OpenClaw hackathon", fr: "Hackathon OpenClaw", zh: "OpenClaw 黑客松" }, href: "/projects#openclaw" }],
  },
];
