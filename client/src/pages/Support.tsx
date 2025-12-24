import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Code, Palette, Wrench } from "lucide-react";

export default function Support() {
  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-6xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-black mb-4">参赛支持</h1>
          <p className="text-xl text-muted-foreground">
            丰富的平台资源、技术指导和API支持，助力你的创作
          </p>
        </div>

        <Tabs defaultValue="platforms" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="platforms">
              <Wrench className="w-4 h-4 mr-2" />
              推荐平台
            </TabsTrigger>
            <TabsTrigger value="mentors">
              <BookOpen className="w-4 h-4 mr-2" />
              技术指导
            </TabsTrigger>
            <TabsTrigger value="resources">
              <Code className="w-4 h-4 mr-2" />
              资源支持
            </TabsTrigger>
          </TabsList>

          {/* 推荐平台 */}
          <TabsContent value="platforms" className="mt-8 space-y-8">
            <section>
              <h2 className="text-2xl font-black mb-4">公司内部平台</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="blueprint-card">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Code className="w-5 h-5 text-primary" />
                      <span className="tech-label">Agent搭建</span>
                    </div>
                    <CardTitle>低代码Agent平台</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">推荐平台</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• <strong>腾讯云智能体开发平台（ADP）</strong></li>
                        <li>• <strong>混元一站式平台</strong></li>
                        <li>• <strong>太极</strong></li>
                        <li>• <strong>Orcakit</strong></li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                <Card className="blueprint-card">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Palette className="w-5 h-5 text-primary" />
                      <span className="tech-label">创意工具</span>
                    </div>
                    <CardTitle>AI创作工具</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">推荐工具</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• <strong>Vedas</strong> - PPT制作</li>
                        <li>• <strong>With</strong> - 小游戏生成</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                <Card className="blueprint-card">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Code className="w-5 h-5 text-primary" />
                      <span className="tech-label">代码辅助</span>
                    </div>
                    <CardTitle>AI代码工具</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">推荐工具</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• <strong>CodeBuddy</strong></li>
                        <li>• <strong>Wally</strong> - 计算产品内部代码生成工具</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-black mb-4">外部优秀平台</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="blueprint-card">
                  <CardHeader>
                    <CardTitle>Agent开发平台</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• <strong>Coze</strong> - 字节跳动AI Bot开发平台</li>
                      <li>• <strong>Dify</strong> - 开源LLM应用开发平台</li>
                      <li>• <strong>Langraph</strong> - LangChain的图形化工作流</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="blueprint-card">
                  <CardHeader>
                    <CardTitle>AI创作工具</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• <strong>Sora</strong> - OpenAI视频生成</li>
                      <li>• <strong>Midjourney</strong> - AI图像生成</li>
                      <li>• <strong>Runway</strong> - AI视频编辑</li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="blueprint-card">
                  <CardHeader>
                    <CardTitle>代码开发工具</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• <strong>Cursor</strong> - AI代码编辑器</li>
                      <li>• <strong>GitHub Copilot</strong> - AI编程助手</li>
                      <li>• <strong>v0.dev</strong> - AI前端开发</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </section>
          </TabsContent>

          {/* 技术指导 */}
          <TabsContent value="mentors" className="mt-8">
            <Card className="blueprint-card">
              <CardHeader>
                <CardTitle className="text-2xl">技术指导团队</CardTitle>
                <CardDescription>
                  我们为参赛者提供专业的技术指导，帮助你解决开发过程中的问题
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 border-2 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2">Agent搭建指导</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      如果你在智能体开发过程中遇到问题，可以咨询A同学
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">指导范围：</span>
                      </div>
                      <ul className="text-muted-foreground space-y-1">
                        <li>• Agent架构设计</li>
                        <li>• 工具调用与集成</li>
                        <li>• Prompt工程优化</li>
                        <li>• 平台使用问题</li>
                      </ul>
                    </div>
                  </div>

                  <div className="p-6 border-2 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2">前端开发指导</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      如果你需要搭建前端界面，可以咨询B同学
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">指导范围：</span>
                      </div>
                      <ul className="text-muted-foreground space-y-1">
                        <li>• 页面布局与设计</li>
                        <li>• 交互功能实现</li>
                        <li>• 前端框架选择</li>
                        <li>• 部署与发布</li>
                      </ul>
                    </div>
                  </div>

                  <div className="p-6 border-2 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2">AI创作指导</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      如果你在AI创作过程中需要帮助，可以咨询C同学
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">指导范围：</span>
                      </div>
                      <ul className="text-muted-foreground space-y-1">
                        <li>• Prompt优化技巧</li>
                        <li>• 工具选择建议</li>
                        <li>• 创作流程指导</li>
                        <li>• 作品质量提升</li>
                      </ul>
                    </div>
                  </div>

                  <div className="p-6 border-2 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2">技术写作指导</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      如果你在撰写技术文章时需要建议，可以咨询D同学
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">指导范围：</span>
                      </div>
                      <ul className="text-muted-foreground space-y-1">
                        <li>• 文章结构规划</li>
                        <li>• 技术内容组织</li>
                        <li>• 案例呈现方式</li>
                        <li>• 写作技巧提升</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-accent/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    💡 <strong>联系方式：</strong>具体联系方式将在赛事启动后通过内部邮件和企业微信群公布
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* 资源支持 */}
          <TabsContent value="resources" className="mt-8">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="blueprint-card">
                <CardHeader>
                  <CardTitle className="text-2xl">免费API额度</CardTitle>
                  <CardDescription>
                    为参赛者提供腾讯云模型API调用额度
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">支持的模型</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• 腾讯混元大模型</li>
                      <li>• 文生图模型</li>
                      <li>• 语音识别与合成</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">申请方式</h4>
                    <p className="text-sm text-muted-foreground">
                      报名成功后，将通过邮件发送API密钥和使用文档
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="blueprint-card">
                <CardHeader>
                  <CardTitle className="text-2xl">技术文档</CardTitle>
                  <CardDescription>
                    完整的开发文档和示例代码
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">文档资源</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Agent开发指南</li>
                      <li>• API调用示例</li>
                      <li>• 最佳实践案例</li>
                      <li>• 常见问题解答</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">获取方式</h4>
                    <p className="text-sm text-muted-foreground">
                      文档库将在赛事启动后开放访问
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="blueprint-card">
                <CardHeader>
                  <CardTitle className="text-2xl">答疑论坛</CardTitle>
                  <CardDescription>
                    内部技术交流社区
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    我们将建立专门的答疑论坛和钉钉群，方便参赛者之间交流经验、互相学习
                  </p>
                  <div>
                    <h4 className="font-semibold mb-2">社区功能</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• 技术问题讨论</li>
                      <li>• 经验分享交流</li>
                      <li>• 资源推荐</li>
                      <li>• 组队协作</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="blueprint-card">
                <CardHeader>
                  <CardTitle className="text-2xl">云服务器资源</CardTitle>
                  <CardDescription>
                    有限的云服务器资源支持
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    如果你的项目需要部署服务，可以申请临时云服务器资源
                  </p>
                  <div>
                    <h4 className="font-semibold mb-2">申请条件</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• 项目需要服务器部署</li>
                      <li>• 提供详细的资源需求说明</li>
                      <li>• 资源有限，按需分配</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
