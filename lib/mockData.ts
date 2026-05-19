export type TechMetric = {
  label: string;
  value: number;
};

export type NewsItem = {
  id: string;
  source: string;
  time: string;
  headline: string;
  entities: string[];
  sentiment: "利好" | "中性" | "承压";
  impact: number;
};

export const selectedCountry = {
  name: "中国",
  region: "东亚科技核心区",
  score: 82,
  trend: "+2.8"
};

export const techMetrics: TechMetric[] = [
  { label: "AI", value: 86 },
  { label: "芯片", value: 71 },
  { label: "军工", value: 79 },
  { label: "航天", value: 83 },
  { label: "通信", value: 91 },
  { label: "能源", value: 74 }
];

export const dynamicIndices = [
  { label: "中美 AI 竞争", value: 78, tone: "cyan" },
  { label: "芯片封锁压力", value: 64, tone: "red" },
  { label: "供应链脱钩", value: 52, tone: "amber" }
];

export const newsFeed: NewsItem[] = [
  {
    id: "n1",
    source: "Reuters",
    time: "09:42",
    headline: "先进封装产能扩张带动东亚半导体供应链重新定价",
    entities: ["TSMC", "ASML", "中国台湾"],
    sentiment: "利好",
    impact: 0.42
  },
  {
    id: "n2",
    source: "Bloomberg",
    time: "10:08",
    headline: "美国拟扩大 AI 加速卡出口审查范围，云端算力租赁同步受关注",
    entities: ["NVIDIA", "美国", "中国"],
    sentiment: "承压",
    impact: -0.57
  },
  {
    id: "n3",
    source: "TechCrunch",
    time: "10:31",
    headline: "印度启动新一轮数据中心激励计划，争夺区域 AI 训练负载",
    entities: ["印度", "AWS", "Microsoft"],
    sentiment: "利好",
    impact: 0.31
  },
  {
    id: "n4",
    source: "Nikkei Asia",
    time: "11:04",
    headline: "日本设备商加快 EUV 周边材料投资，强化本土供应韧性",
    entities: ["日本", "EUV", "JSR"],
    sentiment: "中性",
    impact: 0.12
  }
];
