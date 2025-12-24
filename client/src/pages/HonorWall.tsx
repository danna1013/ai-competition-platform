import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Award, Star, Users } from "lucide-react";
import Navbar from "@/components/Navbar";

const honors = [
  {
    competition: "Q2 产研专项激励奖",
    award: "研效提升实践奖",
    project: "CVM研发效能提升项目",
    team: "计算产品中心",
    category: "团队奖",
  },
  {
    competition: "AI 技术应用奖",
    award: "优秀奖",
    project: "轻量云AI助手",
    team: "ceylancao、beginning，burnellliu，dannykong，kevinchou，pablozhong，verayqwang，yiyyli",
    category: "技术应用",
  },
  {
    competition: "AI 技术应用奖",
    award: "优秀奖",
    project: "计算运营数据AI助手",
    team: "elisedai，bingbingxu，lesliesqma，vincejin，tornadoxie，gracecui，wechen",
    category: "技术应用",
  },
  {
    competition: "AI Agent 个人赛",
    award: "最佳人气奖TOP1",
    project: "毒舌哲学家",
    team: "elisedai",
    category: "人气之星",
  },
  {
    competition: "AI Agent 个人赛",
    award: "压轴彩蛋奖",
    project: "毒舌哲学家",
    team: "elisedai",
    category: "特别奖",
  },
  {
    competition: "AI Agent 个人赛",
    award: "最佳人气奖TOP100",
    project: "我要选李白:诗词创作",
    team: "lesliesqma",
    category: "人气之星",
  },
  {
    competition: "AI Agent 个人赛",
    award: "最佳人气奖TOP100",
    project: "云API MCP生成器",
    team: "cocofhu",
    category: "人气之星",
  },
  {
    competition: "AI Agent 个人赛",
    award: "最佳人气奖TOP100",
    project: "智能命令行助手",
    team: "jubaoliang，eileennchen，kaioji",
    category: "人气之星",
  },
  {
    competition: "AI Agent 个人赛",
    award: "最佳人气奖TOP100",
    project: "Cloudbuddy 云端程序员",
    team: "gardennchen，skipzhang",
    category: "人气之星",
  },
  {
    competition: "AI Agent 个人赛",
    award: "最佳人气奖TOP100",
    project: "Arxiv 论文洞察精灵",
    team: "robinji，talenguo，oliverhli",
    category: "人气之星",
  },
  {
    competition: "AI Agent 个人赛",
    award: "最佳人气奖TOP100",
    project: "A股赛博操盘手",
    team: "zhenghuizli，lemonsu，alanxhmao",
    category: "人气之星",
  },
  {
    competition: "AI Agent 个人赛",
    award: "最佳人气奖TOP100",
    project: "创游AI",
    team: "laurenanyan，claudechen，miaoye",
    category: "人气之星",
  },
  {
    competition: "云智卓越代码大赛",
    award: "A+级代码奖",
    project: "代码大赛",
    team: "omenma",
    category: "代码质量",
  },
  {
    competition: "云智卓越代码大赛",
    award: "S级代码奖",
    project: "代码大赛",
    team: "masonxhuang",
    category: "代码质量",
  },
  {
    competition: "年度提效项目奖",
    award: "优秀奖",
    project: "前端研发一站式全流程提效专项",
    team: "claudechen",
    category: "研效提升",
  },
  {
    competition: "2025年度CSIG技术类奖项",
    award: "研发效能提升奖",
    project: "个人奖",
    team: "eddyhhu",
    category: "研效提升",
  },
  {
    competition: "2025年度CSIG技术类奖项",
    award: "研发效能提升奖",
    project: "个人奖",
    team: "gardennchen",
    category: "研效提升",
  },
  {
    competition: "2025年度CSIG技术类奖项",
    award: "研发效能提升奖",
    project: "个人奖",
    team: "xiankeli",
    category: "研效提升",
  },
  {
    competition: "2025年度CSIG技术类奖项",
    award: "研发效能提升奖",
    project: "个人奖",
    team: "masonxhuang",
    category: "研效提升",
  },
  {
    competition: "第二届「腾讯自主提效活动」",
    award: "研效提升优秀奖",
    project: "Lighthouse团队研效提升专项",
    team: "claudechen，morrisduan",
    category: "研效提升",
  },
];

const getCategoryIcon = (category: string) => {
  switch (category) {
    case "人气之星":
      return <Star className="w-5 h-5 text-yellow-500" />;
    case "团队奖":
      return <Users className="w-5 h-5 text-blue-500" />;
    case "特别奖":
      return <Award className="w-5 h-5 text-purple-500" />;
    default:
      return <Trophy className="w-5 h-5 text-cyan-600" />;
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case "人气之星":
      return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
    case "团队奖":
      return "bg-blue-500/10 text-blue-700 border-blue-500/20";
    case "特别奖":
      return "bg-purple-500/10 text-purple-700 border-purple-500/20";
    case "技术应用":
      return "bg-green-500/10 text-green-700 border-green-500/20";
    case "研效提升":
      return "bg-orange-500/10 text-orange-700 border-orange-500/20";
    case "代码质量":
      return "bg-pink-500/10 text-pink-700 border-pink-500/20";
    default:
      return "bg-cyan-500/10 text-cyan-700 border-cyan-500/20";
  }
};

export default function HonorWall() {
  const categories = Array.from(new Set(honors.map(h => h.category)));

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="container py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="tech-label mb-4">HONOR WALL</span>
          <h1 className="text-4xl md:text-5xl font-black mb-4">
            AI成果<span className="text-primary">荣誉墙</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            展示团队在AI领域的历史成果和优秀实践，记录每一次创新突破
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-4xl mx-auto">
          <Card className="blueprint-card text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-black text-primary mb-1">{honors.length}</div>
              <div className="text-sm text-muted-foreground">获奖总数</div>
            </CardContent>
          </Card>
          <Card className="blueprint-card text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-black text-primary mb-1">{categories.length}</div>
              <div className="text-sm text-muted-foreground">奖项类别</div>
            </CardContent>
          </Card>
          <Card className="blueprint-card text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-black text-primary mb-1">
                {new Set(honors.flatMap(h => h.team.split(/[,，、]/))).size}
              </div>
              <div className="text-sm text-muted-foreground">获奖人次</div>
            </CardContent>
          </Card>
          <Card className="blueprint-card text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-black text-primary mb-1">
                {new Set(honors.map(h => h.competition)).size}
              </div>
              <div className="text-sm text-muted-foreground">参赛项目</div>
            </CardContent>
          </Card>
        </div>

        {/* Honors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {honors.map((honor, index) => (
            <Card key={index} className="blueprint-card hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {getCategoryIcon(honor.category)}
                    <Badge variant="outline" className={getCategoryColor(honor.category)}>
                      {honor.category}
                    </Badge>
                  </div>
                </div>
                <CardTitle className="text-lg line-clamp-2">{honor.project}</CardTitle>
                <CardDescription className="text-xs">{honor.competition}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Trophy className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="font-medium">{honor.award}</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Users className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="line-clamp-2">{honor.team}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
