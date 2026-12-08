export const SITE = {
  name: 'LOKADA',
  phone: '02163050563',
  email: 'info@lokada.xyz',
  toolUrl: 'https://mpf520.icu/',
  legalPdf:
    'https://cdn.yun.sooce.cn/6/60515/pdf/1754018033455e6368f68ad818009e4ceb1d07900f5b8.pdf',
}

export const NAV = [
  { to: '/services', label: '产品开发服务' },
  { href: 'https://robot.lokada.xyz/', label: '机器人服装' },
  { to: '/workwear', label: '工服定制' },
  { href: 'https://nft01.tech/', label: '智能 Agent' },
  { to: '/about', label: '关于我们' },
]

const CDN = 'https://cdn.yun.sooce.cn/6/60515'

/**
 * Optional China-friendly media origin (Aliyun OSS/CDN, Qiniu, etc.).
 * Set in Vercel env: VITE_MEDIA_BASE=https://media.your-domain.com
 * Leave empty to serve /media/* from the site origin (Vercel) — slow in CN.
 */
const MEDIA_BASE = String(import.meta.env.VITE_MEDIA_BASE || '').replace(/\/$/, '')
const media = (path) => (MEDIA_BASE ? `${MEDIA_BASE}${path}` : path)

export const HOME = {
  hero: '/covers/hero-cover.png',
  heroVideo: media('/media/hero.mp4'),
  heroPoster: '/covers/hero-cover.png',
  video: `${CDN}/mp4/17522116222475dd7ef15a8965fbab1d4aafe66f7c5a7.mp4`,
  cases: [
    `${CDN}/jpg/1772614777993fb050d6c9bcc97ed6836bb9ab9b3da7f.jpg`,
    `${CDN}/jpg/1772614808934ae26bb04cc2d9a2f20563f5899291982.jpg`,
    `${CDN}/jpg/177261483645420f8a100f9ae126a9a5368b2d047739b.jpg`,
    `${CDN}/jpg/1772614852921277a984f92b56b82a2bbfe2043b19abc.jpg`,
    `${CDN}/jpg/1754623645636a6ef45cc83d6967e2de75bae3682fa3f.jpg`,
    `${CDN}/jpg/1752566413290317823ff7efb55ad42871c25da3e64ae.jpg`,
  ],
  pillars: [
    { title: '设计', text: '从概念、版型到系列企划，把品牌语言落成可生产的服装方案。' },
    { title: '开发', text: '面料、工艺与样品并行推进，缩短从草图到确认样的周期。' },
    { title: '生产', text: '中国、越南、意大利协同产能，支持 FOB 与 DDP。' },
    { title: '质量', text: '过程检验与 SGS 等第三方检测，按订单要求交付。' },
  ],
  heroCta: { label: 'view collection', to: '/workwear' },
  advantages: {
    titleBefore: '改变时尚产业的',
    titleAccent: 'AI+',
    titleAfter: ' 数字孪生开发优势',
    lead:
      'LOKADA 数字与人工智能工具赋能时尚设计师释放创意灵感并优化设计流程。从打造照片级逼真的系列作品，到生成数字化图案和 3D 可视化效果，它都能将您的构想转化为惊艳的现实。',
    items: [
      {
        value: 40,
        title: '减少40%开发投入',
        text: '降低设计与生产环节的资金成本，提升投入产出比',
      },
      {
        value: 50,
        title: '减少50%开发周期',
        text: '加速设计迭代，快速响应市场需求，抢占先机',
      },
      {
        value: 100,
        title: '代替100%款式图拍摄',
        text: '数字化呈现款式效果，省去实体拍摄的时间与成本',
      },
      {
        value: 60,
        title: '减少60%无效款式开发',
        text: '精准预测市场喜好，降低无效设计的资源浪费',
      },
      {
        value: 80,
        title: '减少80%库存投入',
        text: '按需生产，大幅降低库存积压风险与资金占用',
      },
    ],
  },
  journal: [
    {
      n: '01',
      label: '设计',
      title: '另一种视角',
      to: '/about',
      image: `${CDN}/jpg/1772614777993fb050d6c9bcc97ed6836bb9ab9b3da7f.jpg`,
    },
    {
      n: '02',
      label: '开发',
      title: '少即是美',
      to: '/services',
      image: `${CDN}/jpg/1772614808934ae26bb04cc2d9a2f20563f5899291982.jpg`,
    },
    {
      n: '03',
      label: '工艺',
      title: '安静的标准',
      to: '/design',
      image: `${CDN}/jpg/177261483645420f8a100f9ae126a9a5368b2d047739b.jpg`,
    },
  ],
  visuals: {
    image: '/media/visuals-section.png',
    cta: { label: 'view collection', to: '/workwear' },
  },
  sectionVideo: media('/media/section.mp4'),
  sectionPoster: '/media/visuals-section.png',
  casesTitle: '设计案例',
  casesGrid: '/media/cases-grid.jpg',
  servicesPanel: {
    banner: '/media/services-banner.jpg',
    text: '并可提供产品开发（打版、打样、修版等）、供应链协助管理（跟单、质检、委托生产等）服务。',
    video: `${CDN}/mp4/17522116222475dd7ef15a8965fbab1d4aafe66f7c5a7.mp4`,
  },
  trust: {
    title: '深受品牌和设计师信赖，还有更多。。。',
    logos: '/media/trust-logos.png',
  },
  demo: {
    title: '加入更多有远见的人，',
    sub: '助力品牌实现数字化转型和创意无限可能。',
    banner: '/media/demo-banner.jpg',
    cta: { label: '预定演示', href: 'https://mpf520.icu/' },
  },
  footer: {
    logo: `${CDN}/png/17513619585557b9a3efdbe619d21.png`,
    rule: `${CDN}/png/1751361958556d7de8f57d5f7138b.png`,
    tagline:
      'LOKADA 通过 AI 驱动的营销工具为服装数字化提供支持，使客户能够制作引人入胜的视觉效果，并优化在线展示及销售流程。',
    social: [
      {
        alt: '微博',
        href: 'https://weibo.com/7832336416',
        src: `${CDN}/jpg/1772614777993fb050d6c9bcc97ed6836bb9ab9b3da7f.jpg`,
      },
      {
        alt: '小红书',
        href: 'https://www.xiaohongshu.com/user/profile/634d555d000000001802ccae?xsec_token=AB5pEnc4mI0cBbwv_lwmCmQwpaaCOj4Sw35bdV-kZkaHE=&xsec_source=pc_search',
        src: `${CDN}/jpg/1772614808934ae26bb04cc2d9a2f20563f5899291982.jpg`,
      },
      {
        alt: '',
        href: '',
        src: `${CDN}/jpg/177261483645420f8a100f9ae126a9a5368b2d047739b.jpg`,
      },
      {
        alt: '抖音',
        href: 'https://v.douyin.com/f-D95UusS44/',
        src: `${CDN}/jpg/1772614852921277a984f92b56b82a2bbfe2043b19abc.jpg`,
      },
    ],
  },
  collections: [
    {
      title: '成衣开发',
      to: '/services',
      image: `${CDN}/jpg/1772614852921277a984f92b56b82a2bbfe2043b19abc.jpg`,
    },
    {
      title: '工服定制',
      to: '/workwear',
      image: `${CDN}/jpg/1754623645636a6ef45cc83d6967e2de75bae3682fa3f.jpg`,
    },
    {
      title: '智能设计',
      to: '/design',
      image: `${CDN}/jpg/1752566413290317823ff7efb55ad42871c25da3e64ae.jpg`,
    },
  ],
  showcase: {
    image: `${CDN}/jpg/1772614777993fb050d6c9bcc97ed6836bb9ab9b3da7f.jpg`,
    aside: '同一标准 · 不同表达',
    title: '安静的自信。',
    sub: '经得起时间的服装方案。',
    cta: { label: '了解 LOKADA', to: '/about' },
    foot: '服装开发 · 更清晰的明天',
  },
}

export const SERVICES = {
  intro:
    'LOKADA 提供从设计到交付的服装产品开发。团队在中国、越南与意大利协作，覆盖设计、开发、生产、质量与物流。',
  years: '18+',
  yearsLabel: '年行业经验',
  steps: ['设计', '开发', '生产', '质量', '交付'],
  points: [
    { title: '灵活起订', text: '按项目匹配产量，而不是用固定大货门槛卡住试单。' },
    { title: '贸易条款', text: '支持 FOB 与 DDP，方便不同市场的采购与落地。' },
    { title: '检测', text: '可安排 SGS 等第三方检测，满足品牌与渠道要求。' },
    { title: '基地', text: '中国、越南、意大利三地资源，兼顾成本、交期与工艺。' },
  ],
}

export const WORKWEAR_BANNERS = [
  `${CDN}/jpg/1754625097672869f0208958d555164449a8526c5ea08.jpg`,
  `${CDN}/jpg/1754625120564f16c14d7eb6f3c183669aa3d43511c7c.jpg`,
  `${CDN}/jpg/175462514379781058d959c676742c85b9a1c6a7261a5.jpg`,
  `${CDN}/jpg/17546251578264501c249fd245c2dcbf1a81c2ae691fc.jpg`,
  `${CDN}/jpg/1754625169118284f5a83119e558c59e78de6d43382bb.jpg`,
]

const RAW_PRODUCTS = [
  ['缎面吊带背心/直筒长裤', '1754630115147d3ed1be5b461b1c1e0ee3ea369612971'],
  ['缎面吊带背心/小脚长裤', '1754630186808b73a33654f2a834f50278610b3206b22'],
  ['圆领短袖毛衣/直筒长裤', '17546302157164d75e8e20cc04ee1e88b4edc5102694d'],
  ['圆领短袖毛衣/直筒长裤', '1754632926329eaaea72a2e26aad92405963e05484f1e'],
  ['短袖针织提花上衣/针织提花半裙', '175463027589402b63db55173bc24a1edb3e598107bb5'],
  ['短袖针织套头衫/直筒长裤', '17546329408203a7cdc17a892013b841e7c460008d9b8'],
  ['小方领A版连衣裙', '17546329550197a6429e0f7f575b823736d5c1781d212'],
  ['小方领收腰连衣裙', '17546342686800d6648e084d22c0d342e26c53edae6af'],
  ['小方领收腰连衣裙', '1754630438809c70da498dc38d8909d33c8abb2a90e39'],
  ['V领收腰短袖连衣裙', '1754630499276e70bffaaaaf932104cf70942204b0ffb'],
  ['小方领短袖过膝连衣裙', '1754634659195710b9a6b0823a3076a49741a8850ef83'],
  ['毛衣短袖提花连衣裙', '1754630628381f7f85b689af4fe91cbae6cb212eb4099'],
  ['衬衫式连衣裙', '17546307904860a5494c4107866e68a6355b35ce16ecc'],
  ['毛衣短袖提花连衣裙', '175463090280537cdce83678d7f0c05208ed89cd1f41e'],
  ['V领短袖连衣裙', '17546311334868bf8e7cf955cd3f3c9cda79cabf58b52'],
  ['小立领收腰连衣裙', '1754632051753021ab11f0cea3b35149641a870fe7253'],
  ['方领衬衫连衣裙', '175463288486567f9dedac1981b40ab449af34de11ca1'],
  ['方领长袖收腰连衣裙', '1754633003758c78e8a08d40088f15a673475e2d0deae'],
  ['缎面蝴蝶结衬衫/弹力包臀半裙', '17546331123946a93bf747c7279e2ec255618043bffc1'],
  ['方领收腰连衣裙', '1754633139721b83e30c2903b04a928a242799f886bd4'],
]

function categoriesOf(name) {
  const tags = []
  if (/吊带/.test(name)) tags.push('吊带')
  if (/毛衣|针织/.test(name)) tags.push('针织衫/毛衣')
  if (/衬衫/.test(name)) tags.push('衬衫')
  if (/连衣裙/.test(name)) tags.push('连衣裙')
  if (/长裤/.test(name)) tags.push('长裤')
  if (/半裙/.test(name)) tags.push('半身裙')
  return tags
}

export const WORKWEAR_FILTERS = ['吊带', '针织衫/毛衣', '衬衫', '连衣裙', '长裤', '半身裙']

export const PRODUCTS = RAW_PRODUCTS.map(([name, file], index) => ({
  id: String(index + 1),
  name,
  image: `${CDN}/jpg/${file}.jpg`,
  categories: categoriesOf(name),
}))

export const ABOUT = {
  since: '2018',
  lead: 'LOKADA 从 2018 年开始做三维时装与数字服装，服务游戏、演出和品牌视觉，并把同一套方法用在成衣开发上。',
  blocks: [
    { title: '三维时装', text: '用 3D 服装代替一部分实物打样，先看版型和上身，再决定是否开样。' },
    { title: '数字时装', text: '为游戏、演出和内容制作提供可穿着的数字服装资产。' },
    { title: '设计工具', text: '换色、专业视觉、时装模特和草图转写实，用来加快内部评审。' },
    { title: '供应链', text: '版型、样品、质检和生产放在同一条流程里，避免设计和大货脱节。' },
  ],
}

export const DESIGN_TOOLS = [
  { title: '换色', text: '在同一款式上快速替换主色和配色，方便系列配色评审。' },
  { title: '专业视觉', text: '把设计稿整理成接近成片的产品视觉，用于内部提案。' },
  { title: '时装模特', text: '用虚拟模特看上身比例和搭配，减少早期实拍。' },
  { title: '草图到写实', text: '从草图、参考图推进到接近照片的效果，用来对齐方向。' },
]
