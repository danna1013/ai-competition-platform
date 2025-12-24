import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Heart, Sparkles, Zap } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function Awards() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="py-12">
      <div className="container max-w-6xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-black mb-4">奖项设置</h1>
          <p className="text-xl text-muted-foreground">
            18个奖项名额，多维度评选，让每一份努力都被看见
          </p>
        </div>

        {/* 赛道卓越奖 */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Award className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-black">赛道卓越奖（9个名额）</h2>
          </div>
          <p className="text-muted-foreground mb-6">
            由外部专家评审，每个赛道评选前三名
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="blueprint-card">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="tech-label">TRACK 01</span>
                  <span className="text-2xl font-black text-primary">🥇🥈🥉</span>
                </div>
                <CardTitle>AI智能体卓越奖</CardTitle>
                <CardDescription>AI智能体应用赛道前三名</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">评审维度：</span>
                  </div>
                  <ul className="text-muted-foreground space-y-1">
                    <li>• 创新性与独特性</li>
                    <li>• 功能完整度与实用性</li>
                    <li>• 技术实现质量</li>
                    <li>• 用户体验设计</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="blueprint-card">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="tech-label">TRACK 02</span>
                  <span className="text-2xl font-black text-primary">🥇🥈🥉</span>
                </div>
                <CardTitle>AI创作卓越奖</CardTitle>
                <CardDescription>AI创意作品赛道前三名</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">评审维度：</span>
                  </div>
                  <ul className="text-muted-foreground space-y-1">
                    <li>• 创意性与艺术性</li>
                    <li>• AI工具应用能力</li>
                    <li>• 作品完成度</li>
                    <li>• 视觉/听觉表现力</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="blueprint-card">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <span className="tech-label">TRACK 03</span>
                  <span className="text-2xl font-black text-primary">🥇🥈🥉</span>
                </div>
                <CardTitle>AI实践卓越奖</CardTitle>
                <CardDescription>AI实践案例赛道前三名</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">评审维度：</span>
                  </div>
                  <ul className="text-muted-foreground space-y-1">
                    <li>• 内容深度与专业性</li>
                    <li>• 实用价值与可复制性</li>
                    <li>• 表达清晰度</li>
                    <li>• 创新性与启发性</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* AI应用价值奖 */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-black">AI应用价值奖（3个名额）</h2>
          </div>
          <p className="text-muted-foreground mb-6">
            由外部专家评审，不限赛道，评选最具工作提效价值的作品
          </p>

          <Card className="blueprint-card">
            <CardHeader>
              <CardTitle className="text-2xl">AI工作提效奖</CardTitle>
              <CardDescription>
                表彰在实际工作中显著提升效率、解决实际问题的AI应用
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2">评选标准</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• 实际应用价值高</li>
                    <li>• 效率提升显著</li>
                    <li>• 可推广性强</li>
                    <li>• 已在工作中落地使用</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">适用场景</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• 自动化工作流程</li>
                    <li>• 数据分析与报告生成</li>
                    <li>• 文档处理与内容创作</li>
                    <li>• 客户服务与沟通辅助</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 人气之星 */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Heart className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-black">人气之星（3个名额）</h2>
          </div>
          <p className="text-muted-foreground mb-6">
            由全员投票决定，不限赛道，票数最高的前三名
          </p>

          <Card className="blueprint-card">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-4xl font-black text-primary mb-2">TOP 1</div>
                  <div className="text-lg font-semibold mb-1">人气王</div>
                  <div className="text-sm text-muted-foreground">
                    投票数第一名
                  </div>
                </div>
                <div>
                  <div className="text-4xl font-black text-primary mb-2">TOP 2</div>
                  <div className="text-lg font-semibold mb-1">人气亚军</div>
                  <div className="text-sm text-muted-foreground">
                    投票数第二名
                  </div>
                </div>
                <div>
                  <div className="text-4xl font-black text-primary mb-2">TOP 3</div>
                  <div className="text-lg font-semibold mb-1">人气季军</div>
                  <div className="text-sm text-muted-foreground">
                    投票数第三名
                  </div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-accent/50 rounded-lg">
                <h4 className="font-semibold mb-2">投票规则</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• 每人每天最多投10票</li>
                  <li>• 每个作品只能投1票</li>
                  <li>• 投票时间：2026年1月26日-1月30日</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* AI彩蛋奖 */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-8 h-8 text-primary" />
            <h2 className="text-3xl font-black">AI彩蛋奖（3个名额）</h2>
          </div>
          <p className="text-muted-foreground mb-6">
            由AI评审，根据作品介绍的详略程度和质量评选
          </p>

          <Card className="blueprint-card">
            <CardHeader>
              <CardTitle className="text-2xl">AI之选</CardTitle>
              <CardDescription>
                AI评审员将综合评估作品介绍的完整性、清晰度和专业性
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">评审标准</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• 作品介绍的完整性和详细程度</li>
                    <li>• 内容的逻辑性和条理性</li>
                    <li>• 技术细节的准确性</li>
                    <li>• 表达的专业性和可读性</li>
                  </ul>
                </div>
                <div className="p-4 bg-accent/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    💡 <strong>提示：</strong>详细、清晰、结构化的作品介绍更容易获得AI评审的青睐。
                    建议包含：项目背景、技术方案、实现细节、使用效果等内容。
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
      </div>
    </div>
  );
}
