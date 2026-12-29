import {
  makeInternFolder, makeDesignBook, makePhone, makeConsole, makeCamera
} from './portfolio-objects.js';

/* 郑文佳 · 作品集（3D 风琴包目录）
   面向招聘方：写明做了什么、怎么做的、产出多少，尽量用事实说话。 */

export const collection = [
  {
    label: '实习经历', view: 'intern', width: 1.52, create: makeInternFolder,
    reference: './refs/game_cover.png',
    card: { kicker: '01 · INTERNSHIP', heading: '实习经历', title: '2026 年三段实习', rows: [] },
    data: {
      kicker: '01 · INTERNSHIP / 实习经历',
      heading: '2026 年三段实习',
      sub: '策略运营 · 达人营销 · 文旅影像编导',
      accent: '#B9EBC8',
      items: [
        {
          no: '01', company: '北京清智创游科技有限公司', role: '策略运营实习生（AI 产品）',
          date: '2026.10 - 12', color: '#B8DCFF',
          rows: [
            ['公众号运营', '用 Codex 等 AI 工具写稿、配图、排版，把整套流程跑顺；单篇给私域带来 300+ 新用户。'],
            ['多平台内容', '负责「陶泥儿 AI」在小红书、抖音、B 站的选题和种草视频，围绕金榜牛乳产出 50+ 条内容。'],
            ['自己做游戏', '用公司自研的 AI 游戏引擎上线了几款互动小游戏，累计 6000+ 次游玩。']
          ]
        },
        {
          no: '02', company: '北京触点魔方文化传媒有限公司', role: '达人营销实习生（AI 产品）',
          date: '2026.08 - 09', color: '#FFC9A3',
          rows: [
            ['新品推广', '参与「一念赤眼」旗下 AI 产品上市，协助安排达人投放计划和预算分配。'],
            ['达人建联', '一周联系并筛出 150+ 位 AI、科技类博主，定下 20+ 位进合作池，整理成一份达人名单。'],
            ['内容跟进', '把产品卖点写成达人 brief，跟完建联、谈价、对脚本到发布，对照转化数据和同行报价谈成本。']
          ]
        },
        {
          no: '03', company: '「创未来·乡见顺德」青年乡村实践', role: '文旅宣传视频编导',
          date: '2026.07 - 08', color: '#B9EBC8',
          rows: [
            ['选题策划', '围绕市级非遗金榜牛乳，提了「金榜牛乳美食创新挑战」的点子，负责整组视频的选题和拍摄安排。'],
            ['拍摄剪辑', '拍剪了 3 条短视频宣传片和 3 条微综艺，全系列累计 1w+ 浏览。'],
            ['结果', '团队获评金榜社区「百千万工程」优秀突击队。']
          ]
        }
      ]
    }
  },
  {
    label: '视觉设计', view: 'design', width: 1.6, create: makeDesignBook,
    reference: './refs/work_snow.jpg',
    card: { kicker: '02 · DESIGN', heading: '视觉设计', title: '海报 / 图文排版 / 活动主视觉', rows: [] },
    data: {
      kicker: '02 · DESIGN / 视觉设计',
      heading: '视觉设计',
      sub: '海报 · 图文排版 · 活动主视觉',
      accent: '#B8DCFF',
      works: [
        { img: './refs/work_snow.jpg', title: '初雪来信', meta: '2025 冬 · 海报与图文排版' },
        { img: './refs/work_cucstu.jpg', title: '中传 × 法大', meta: '校园联合活动视觉' },
        { img: './refs/work_guangchun.jpg', title: '广院之春', meta: '校园活动主视觉、宣传物料' }
      ]
    }
  },
  {
    label: '内容推送', view: 'phone', width: 1.35, create: makePhone,
    reference: './refs/cover_houniao.jpg',
    card: { kicker: '03 · CONTENT', heading: '公众号内容推送', title: '点开任一推送下滑阅读全文', rows: [] },
    data: {
      kicker: '03 · CONTENT / 内容运营',
      heading: '公众号内容推送',
      sub: '在中国传媒大学宣传推广组任职期间创作，总阅读量突破 5w+ 点开任一推送下滑阅读全文',
      accent: '#FFC9A3',
      articles: [
        {
          cover: './refs/cover_houniao.jpg', title: '全人类进入大候鸟时代',
          desc: '用候鸟比喻在各座城市间往返的年轻人，聊迁徙、落脚，也聊「家」到底在哪。',
          body: '从「候鸟人悬在人间」这句起头，写当代年轻人换城市、换工作的流动状态。工作换了一座又一座，家到底指哪儿？文章把候鸟的迁徙和年轻人的真实处境放在一起，写了流动年代里的落脚与归属。',
          meta: '2026.10.23 · 郑文佳',
          url: 'https://mp.weixin.qq.com/s/-5m8_2uI2cXUDhU3cx8iDQ'
        },
        {
          cover: './refs/cover_qixi.jpg', title: '七夕的我正在思考 "what is love?"',
          desc: '七夕专题，从年轻人的亲密关系聊起，语气轻松，配色温柔。',
          body: '一句「我的另 1 半在？」引出七夕的话题，聊恋爱、独处和陪伴。没写成套路化的节日祝福，更像跟读者聊一次关于爱的日常观察。',
          meta: '2026.08.19 · 郑文佳',
          url: 'https://mp.weixin.qq.com/s/iwpVaHSVH0iJ5zOdvMfyuA'
        },
        {
          cover: './refs/cover_guangchun.jpg', title: '广院之春丨Of Course，广春！',
          desc: '广院之春活动专题，用现场照片和明快的排版把演出气氛带回线上。',
          body: '校园品牌活动「广院之春」的推送，从 Day-1 线下定点演出写起，用现场照片和节奏明快的图文排版，把演出的热闹搬到手机上。',
          meta: '2025.12.18 · 郑文佳',
          url: 'https://mp.weixin.qq.com/s/bV_ln7kpQcemgoK6zQmIuA'
        }
      ]
    }
  },
  {
    label: 'AI 游戏', view: 'game', width: 1.42, create: makeConsole,
    reference: './refs/game_cover.png',
    card: { kicker: '04 · AI GAME', heading: '奶家人传记之探索起源', title: 'Claude Opus5.5 · 10 余轮迭代', rows: [] },
    data: {
      kicker: '04 · AI GAME / AI 游戏',
      heading: '奶家人传记之探索起源',
      sub: '用 Claude Opus5.5 做的像素风三维收集冒险 RPG',
      accent: '#D8C4FF',
      tool: 'Claude Opus5.5',
      role: '核心创意与玩法由我提出，配合模型反复改了 10 余轮才定型',
      rounds: '10 余轮',
      desc: '核心创意和玩法是我提的：玩家扮演一只奶蛙登上奶家人之岛，收服二十种奶家人、和岛上居民培养好感、解读六块石碑，揭开起源秘密。用 Claude Opus5.5 一点点生成、试玩、改设定，前后改了 10 余轮才成型，从玩法设定到关卡描述都自己跑通。',
      url: 'https://www.genarrative.world/games/detail?id=game_4f54df926ff688e48b245eb8b5501786',
      shots: [
        './refs/game_cover.png', './refs/game_s1.png', './refs/game_s2.png',
        './refs/game_s3.png', './refs/game_s4.png', './refs/game_s5.png'
      ]
    }
  },
  {
    label: '影像作品', view: 'camera', width: 1.7, create: makeCamera,
    reference: './refs/cover_tingzhi.jpg',
    card: { kicker: '05 · FILM & VIDEO', heading: '影像作品集', title: '5 支影片 · 点开即看', rows: [] },
    data: {
      kicker: '05 · FILM & VIDEO / 影像作品',
      heading: '影像作品集',
      sub: '5 支影片 · 点击封面播放完整影片',
      accent: '#B8ECE6'
    },
    videos: [
      {
        title: '别欺负我们奶家人', type: '文旅短视频',
        role: '核心创意 / 脚本 / 拍摄 / 剪辑', project: '顺德文旅实习产出',
        cover: 'cover_naijia.jpg', src: 'film_naijia.mp4', dur: '0:17'
      },
      {
        title: '奶奶？奶奶！', type: '文旅短视频',
        role: '核心创意 / 脚本 / 拍摄 / 剪辑', project: '顺德文旅实习产出',
        cover: 'cover_nainai.jpg', src: 'film_nainai.mp4', dur: '0:30'
      },
      {
        title: '婷止吧，痛痛！', type: '微电影',
        role: '总制片，统筹前中后期', project: '2026 学院奖秋季征集大赛 · 微电影赛道',
        cover: 'cover_tingzhi.jpg', src: 'film_tingzhi.mp4', dur: '2:55'
      },
      {
        title: '豪士，好吃，值得追！', type: '影视广告',
        role: '制片、创意脚本写作', project: '2026 第十八届大广赛 · 影视广告赛道',
        cover: 'cover_haoshi.jpg', src: 'film_haoshi.mp4', dur: '0:30'
      },
      {
        title: '韩国人在中国做扎染的天', type: 'vlog',
        role: '创意脚本写作、拍摄、剪辑', project: '中国人民大学「Z世代」留学生国际传播训练营',
        cover: 'cover_zaran.jpg', src: 'film_zaran.mp4', dur: '1:24'
      }
    ]
  }
];
