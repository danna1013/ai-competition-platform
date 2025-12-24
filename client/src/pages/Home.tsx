import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Trophy, Users } from "lucide-react";
import { Link } from "wouter";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      {/* Hero Section */}
      <section className="container py-20">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <span className="tech-label">AI × INNOVATION</span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight">
              <span className="text-primary">AI创新挑战赛</span>
            </h1>
            <div className="text-base md:text-lg text-muted-foreground/70 font-mono">
              计算&轻量云&异构计算&区块链产品中心
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mt-6">
              以赛促学 · 以赛促用 · 智创未来
            </p>
          </div>

          <div className="flex gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="text-lg px-8">
                立即报名
              </Button>
            </Link>
            <Link href="/submissions">
              <Button size="lg" variant="outline" className="text-lg px-8">
                查看作品
              </Button>
            </Link>
          </div>

          {/* Key Info Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
            <Card className="blueprint-card">
              <CardHeader>
                <Calendar className="w-8 h-8 text-primary mb-2" />
                <CardTitle>赛事时间</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  报名时间：2026年1月10日-1月23日
                  <br />
                  投票时间：2026年1月26日-1月30日
                </p>
              </CardContent>
            </Card>

            <Card className="blueprint-card">
              <CardHeader>
                <Users className="w-8 h-8 text-primary mb-2" />
                <CardTitle>参赛对象</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  腾讯云计算&轻量云&异构计算&区块链产品中心全体员工
                  <br />
                  支持个人或团队（最多3人）
                </p>
              </CardContent>
            </Card>

            <Card className="blueprint-card">
              <CardHeader>
                <Trophy className="w-8 h-8 text-primary mb-2" />
                <CardTitle>奖项设置</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  18个奖项名额
                  <br />
                  赛道卓越奖、人气之星、AI彩蛋奖等
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Tracks Section */}
      <section className="container py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black mb-4">三大参赛赛道</h2>
          <p className="text-muted-foreground">选择最适合你的赛道，展示你的AI创新能力</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Card className="blueprint-card">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <span className="tech-label">TRACK 01</span>
                <span className="formula-text">f(x) = AI</span>
              </div>
              <CardTitle className="text-2xl">AI智能体应用</CardTitle>
              <CardDescription>
                构建具有创新性和实用性的AI Agent应用
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">应用场景</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• 数据分析助手、会议纪要生成</li>
                  <li>• 旅行规划助手、理财助手</li>
                  <li>• 故事创作助手、虚拟陪伴</li>
                </ul>
              </div>
              <Link href="/tracks/ai-agent">
                <Button variant="outline" className="w-full">
                  了解详情
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="blueprint-card">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <span className="tech-label">TRACK 02</span>
                <span className="formula-text">∑ creativity</span>
              </div>
              <CardTitle className="text-2xl">AI创意作品</CardTitle>
              <CardDescription>
                展示利用AI工具创作的优秀作品
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">作品类型</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• 视觉作品：海报、插画、PPT</li>
                  <li>• 视频作品：创意短片、动画</li>
                  <li>• Prompt模板及使用指南</li>
                </ul>
              </div>
              <Link href="/tracks/ai-creation">
                <Button variant="outline" className="w-full">
                  了解详情
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="blueprint-card">
            <CardHeader>
              <div className="flex items-center justify-between mb-2">
                <span className="tech-label">TRACK 03</span>
                <span className="formula-text">∫ knowledge</span>
              </div>
              <CardTitle className="text-2xl">AI实践案例</CardTitle>
              <CardDescription>
                分享AI学习和应用中的知识与经验
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">内容方向</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• 技术研究：模型推理优化</li>
                  <li>• 工具对比：AI工具评测</li>
                  <li>• 提效案例：工作效率提升</li>
                </ul>
              </div>
              <Link href="/tracks/ai-practice">
                <Button variant="outline" className="w-full">
                  了解详情
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-20">
        <Card className="blueprint-card bg-accent/50">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl font-black mb-4">准备好展示你的AI创新了吗？</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              无论你是AI新手还是资深玩家，这里都是展示才华、交流学习的绝佳平台
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/register">
                <Button size="lg">
                  立即报名参赛
                </Button>
              </Link>
              <Link href="/awards">
                <Button size="lg" variant="outline">
                  查看奖项设置
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
