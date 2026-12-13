// The story on the home page: one chapter per category, in English, French and Chinese.
// While a title is empty, the chapter only shows (as a placeholder) in development.
import type { L } from "@/components/t";

export const chapters: { category: L; href?: string; title: L; body: L }[] = [
  {
    category: { en: "Who I am", fr: "Qui je suis", zh: "我是谁" },
    title: { en: "Business school, tech mindset", fr: "École de commerce, esprit tech", zh: "商学院出身，科技思维" },
    body: {
      en: "I'm Sacha Mairesse, and two worlds drive me: entrepreneurship and technology. Every choice in my studies pointed that way, from my exchanges abroad to a specialisation in data. I've interned only in startups and small companies, and I co-founded my own, all before turning 22.",
      fr: "Je suis Sacha Mairesse, et deux mondes me passionnent : l'entrepreneuriat et la tech. Tous mes choix d'études vont dans ce sens, de mes échanges à l'étranger jusqu'à une spécialisation en data. Je n'ai fait mes stages qu'en startup et en petite entreprise, et j'ai co-fondé la mienne, le tout avant 22 ans.",
      zh: "我是 Sacha Mairesse，创业和科技是我最热爱的两个领域。我在学业上的每一个选择都朝着这个方向，从海外交换到数据方向的专业。我只在初创公司和小企业实习过，还联合创办了自己的公司，这一切都在 22 岁之前完成。",
    },
  },
  {
    category: { en: "Education", fr: "Études", zh: "教育" },
    href: "/education",
    title: { en: "Four schools, one direction", fr: "Quatre écoles, une seule direction", zh: "四所学校，一个方向" },
    body: {
      en: "I hesitated between tech and business school. I chose NEOMA's TEMA programme: a business school opens the door to venture capital and the tech industry, and I could learn tech on the side. Epitech taught me front-end development. Tallinn, because Estonia is one of the most tech-forward countries in Europe. Shanghai, for a dual degree in entrepreneurship that completes the path. Each city taught me how much a new culture has to offer.",
      fr: "J'hésitais entre la tech et l'école de commerce. J'ai choisi le programme TEMA de NEOMA : une école de commerce ouvre les portes du capital-risque et de la tech, et je pouvais apprendre la tech à côté. Epitech m'a appris le front-end. Tallinn, parce que l'Estonie est l'un des pays les plus tech d'Europe. Shanghai, pour un double diplôme en entrepreneuriat qui boucle le parcours. Chaque ville m'a montré tout ce qu'une nouvelle culture peut apporter.",
      zh: "我曾在科技和商学院之间犹豫。最终我选择了 NEOMA 的 TEMA 项目：商学院能打开通往风险投资和科技行业的大门，而科技知识我可以在课外学习。在 Epitech，我学会了前端开发。去塔林，是因为爱沙尼亚是欧洲科技最发达的国家之一。来上海，是为了攻读创业方向的双学位，让整个学业更加完整。每一座城市都让我体会到，新的文化能带来多少收获。",
    },
  },
  {
    category: { en: "Experience", fr: "Expériences", zh: "经历" },
    href: "/experience",
    title: { en: "Small teams, by choice", fr: "Les petites équipes, par choix", zh: "选择小团队" },
    body: {
      en: "I chose startups and small companies for every internship: you learn fast and you see the whole business. For three years I've worked between customers, product and data: managing client accounts at an AI SaaS, turning a company's accounting records into its first KPI dashboards, and taking a B2B deal from a first LinkedIn message to signature.",
      fr: "J'ai choisi des startups et des petites entreprises pour tous mes stages : on y apprend vite et on voit toute l'entreprise. Depuis trois ans, je travaille entre clients, produit et data : gérer des comptes clients dans un SaaS d'IA, transformer la comptabilité d'une entreprise en ses premiers tableaux de bord, et mener une vente B2B du premier message LinkedIn jusqu'à la signature.",
      zh: "我所有的实习都选择了初创公司和小企业：在那里成长快，也能看到公司的全貌。三年来，我一直在客户、产品和数据之间工作：在一家人工智能 SaaS 公司管理客户账户，把一家公司的会计记录做成它的第一批 KPI 仪表盘，还推进了一笔 B2B 交易，从第一条领英消息一直到签约。",
    },
  },
  {
    category: { en: "Projects", fr: "Projets", zh: "项目" },
    href: "/projects",
    title: { en: "Building what I couldn't find", fr: "Créer ce que je ne trouvais pas", zh: "做我自己找不到的东西" },
    body: {
      en: "I co-founded Antoo because I needed a solution myself and couldn't find one: a platform to help entrepreneurs find the right co-founder. Building it taught me how to structure my work and how a company has to start. My other projects, from automations to this website, come from the same urge to build.",
      fr: "J'ai co-fondé Antoo parce que je cherchais moi-même une solution et que je ne la trouvais pas : une plateforme pour aider les entrepreneurs à trouver le bon associé. La construire m'a appris à mieux structurer mon travail et à comprendre comment une entreprise doit démarrer. Mes autres projets, des automatisations jusqu'à ce site, viennent de la même envie de construire.",
      zh: "我联合创办 Antoo，是因为我自己需要这样的解决方案，却一直找不到：一个帮助创业者找到合适联合创始人的平台。在打造它的过程中，我学会了更好地规划工作，也明白了一家公司在起步阶段该怎么走。我的其他项目，从自动化工具到这个网站，都源于同样的创造冲动。",
    },
  },
  {
    category: { en: "What I like", fr: "Ce que j'aime", zh: "我的爱好" },
    href: "/likes",
    title: { en: "Games of strategy and risk", fr: "Des jeux de stratégie et de risque", zh: "策略与风险的游戏" },
    body: {
      en: "To me, poker is the perfect game of wits: bluffing, betting, managing risk and stress. Chess is pure strategy; my parents signed me up after my time in hospital, and I'm picking it back up today. Finance draws on the same skills: reading a company's numbers, weighing the risks, and helping it grow.",
      fr: "Pour moi, le poker est le jeu intelligent parfait : le bluff, la mise, la gestion du risque et du stress. Les échecs, c'est la stratégie pure ; mes parents m'y ont inscrit après mon séjour à l'hôpital, et je m'y remets aujourd'hui. La finance fait appel aux mêmes qualités : lire les chiffres d'une entreprise, peser les risques et l'aider à grandir.",
      zh: "在我看来，扑克是最完美的智力游戏：诈唬、下注、控制风险和压力。国际象棋则是纯粹的策略；出院后父母给我报了象棋班，如今我又重新拾起了它。金融需要的正是同样的能力：读懂一家公司的数字，权衡风险，并帮助它成长。",
    },
  },
  {
    category: { en: "What's next", fr: "La suite", zh: "下一步" },
    title: { en: "A first role that counts", fr: "Un premier poste qui compte", zh: "一个有分量的起点" },
    body: {
      en: "I'm looking for a 6-month end-of-studies internship with real responsibility, starting between February and April 2027. In tech, from startups to big tech, or as my first step into finance: wealth management, or venture capital, which is the dream. Ideally in Paris, Bordeaux or Auckland. After that, an MSc in Finance.",
      fr: "Je cherche un stage de fin d'études de 6 mois avec de vraies responsabilités, qui commence entre février et avril 2027. Dans la tech, de la startup au grand groupe, ou comme premier pas dans la finance : la gestion de patrimoine, ou le capital-risque, qui est mon rêve. Idéalement à Paris, Bordeaux ou Auckland. Ensuite, un MSc in Finance.",
      zh: "我正在寻找一份能承担真正责任的 6 个月毕业实习，2027 年 2 月至 4 月间开始。可以在科技行业，从初创公司到科技巨头；也可以是我迈入金融的第一步：财富管理，或者风险投资，那是我的梦想。理想的城市是巴黎、波尔多或奥克兰。之后，我计划攻读金融硕士。",
    },
  },
];
