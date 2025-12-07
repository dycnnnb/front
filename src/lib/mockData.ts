
export const initialPosts = [
  {
    id: 1,
    user: {
      name: "王艺杰",
      avatar: "/images/testi_1.png",
      isFollowing: false,
    },
    content: "今天完成了一幅新的窗花作品《喜鹊登梅》，希望能给大家带来好运！#剪纸 #传统文化",
    image: "/images/窗花_18.jpg",
    likes: 124,
    comments: 18,
    isLiked: false,
    isCollected: false,
    time: "2小时前",
    commentsList: [
      { id: 1, user: "张三", content: "太美了！", time: "1小时前" },
      { id: 2, user: "李四", content: "手艺精湛！", time: "30分钟前" }
    ]
  },
  {
    id: 2,
    user: {
      name: "李秀英",
      avatar: "/images/testi_3.png",
      isFollowing: true,
    },
    content: "分享一下我珍藏多年的剪纸样稿，这些都是老一辈传下来的手艺。",
    image: "/images/窗花_56.jpg",
    likes: 89,
    comments: 45,
    isLiked: true,
    isCollected: true,
    time: "5小时前",
    commentsList: []
  },
  {
    id: 3,
    user: {
      name: "张剪刀",
      avatar: "/images/testi_4.png",
      isFollowing: false,
    },
    content: "正在尝试将现代设计元素融入传统窗花中，大家觉得这个构图怎么样？",
    image: "/images/窗花_33.jpg",
    likes: 256,
    comments: 32,
    isLiked: false,
    isCollected: false,
    time: "1天前",
    commentsList: []
  },
];

export const allWorks = [
  {
    id: 1,
    title: "喜鹊登梅",
    category: "花鸟",
    desc: "喜鹊登梅是中国传统吉祥图案之一，寓意喜上眉梢。",
    image: "/images/窗花_18.jpg",
    author: "张大师",
    likes: 1200,
    downloads: 500
  },
  {
    id: 2,
    title: "连年有余",
    category: "花鸟",
    desc: "莲花和鲤鱼的组合，寓意生活富足。",
    image: "/images/窗花_36.jpg",
    author: "李老师",
    likes: 2500,
    downloads: 800
  },
  {
    id: 3,
    title: "龙凤呈祥",
    category: "瑞兽",
    desc: "龙和凤的图案，象征着祥瑞和吉庆。",
    image: "/images/窗花_32.jpeg",
    author: "王小明",
    likes: 800,
    downloads: 100
  },
  {
    id: 4,
    title: "节日庆典",
    category: "人物",
    desc: "春节窗花，增添节日气氛。",
    image: "/images/窗花_7.jpeg",
    author: "非遗传承人",
    likes: 3000,
    downloads: 1200
  },
  {
    id: 5,
    title: "生肖系列",
    category: "瑞兽",
    desc: "十二生肖剪纸，龙年大吉。",
    image: "/images/窗花_38.jpeg",
    author: "民间艺人",
    likes: 1500,
    downloads: 600
  },
  {
    id: 6,
    title: "红楼梦人物",
    category: "人物",
    desc: "经典名著人物剪纸，栩栩如生。",
    image: "/images/窗花_41.jpg",
    author: "艺术馆",
    likes: 2200,
    downloads: 900
  },
  {
    id: 7,
    title: "花开富贵",
    category: "花鸟",
    desc: "牡丹花开，寓意富贵吉祥。",
    image: "/images/窗花_33.jpg",
    author: "赵老师",
    likes: 1800,
    downloads: 700
  }
];
