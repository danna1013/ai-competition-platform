import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Loader2, Plus, X } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";

export default function Register() {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  
  const [trackType, setTrackType] = useState<"ai_agent" | "ai_creation" | "ai_practice">("ai_agent");
  const [teamName, setTeamName] = useState("");
  const [teamMembers, setTeamMembers] = useState<string[]>([""]);
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");

  const { data: existingRegistration, isLoading: checkingRegistration } = trpc.registration.my.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  const createMutation = trpc.registration.create.useMutation({
    onSuccess: () => {
      toast.success("报名成功！");
      setLocation("/my-submissions");
    },
    onError: (error) => {
      toast.error(error.message || "报名失败");
    },
  });

  const addTeamMember = () => {
    if (teamMembers.length < 3) {
      setTeamMembers([...teamMembers, ""]);
    }
  };

  const removeTeamMember = (index: number) => {
    setTeamMembers(teamMembers.filter((_, i) => i !== index));
  };

  const updateTeamMember = (index: number, value: string) => {
    const newMembers = [...teamMembers];
    newMembers[index] = value;
    setTeamMembers(newMembers);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!contactEmail) {
      toast.error("请填写联系邮箱");
      return;
    }

    const filteredMembers = teamMembers.filter(m => m.trim());
    
    createMutation.mutate({
      trackType,
      teamName: teamName || undefined,
      teamMembers: filteredMembers.length > 0 ? filteredMembers : undefined,
      contactEmail,
      contactPhone: contactPhone || undefined,
    });
  };

  if (authLoading || checkingRegistration) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>请先登录</CardTitle>
            <CardDescription>登录后即可报名参赛</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <a href={getLoginUrl()}>登录</a>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (existingRegistration) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>您已报名</CardTitle>
            <CardDescription>
              赛道：{existingRegistration.trackType === "ai_agent" ? "AI智能体应用" : 
                    existingRegistration.trackType === "ai_creation" ? "AI创意作品" : "AI实践案例"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => setLocation("/my-submissions")} className="w-full">
              查看我的作品
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="py-12">
      <div className="container max-w-3xl">
        <div className="mb-8">
          <h1 className="text-4xl font-black mb-2">参赛报名</h1>
          <p className="text-muted-foreground">填写以下信息完成报名</p>
        </div>

        <Card className="blueprint-card">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Track Selection */}
              <div className="space-y-4">
                <Label className="text-lg font-semibold">选择参赛赛道 *</Label>
                <RadioGroup value={trackType} onValueChange={(v: any) => setTrackType(v)}>
                  <div className="flex items-start space-x-3 p-4 border-2 rounded-lg hover:border-primary/50 transition-colors">
                    <RadioGroupItem value="ai_agent" id="ai_agent" />
                    <div className="flex-1">
                      <Label htmlFor="ai_agent" className="cursor-pointer">
                        <div className="font-semibold">AI智能体应用</div>
                        <div className="text-sm text-muted-foreground">
                          构建具有创新性和实用性的AI Agent应用
                        </div>
                      </Label>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-4 border-2 rounded-lg hover:border-primary/50 transition-colors">
                    <RadioGroupItem value="ai_creation" id="ai_creation" />
                    <div className="flex-1">
                      <Label htmlFor="ai_creation" className="cursor-pointer">
                        <div className="font-semibold">AI创意作品</div>
                        <div className="text-sm text-muted-foreground">
                          展示利用AI工具创作的优秀作品
                        </div>
                      </Label>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-4 border-2 rounded-lg hover:border-primary/50 transition-colors">
                    <RadioGroupItem value="ai_practice" id="ai_practice" />
                    <div className="flex-1">
                      <Label htmlFor="ai_practice" className="cursor-pointer">
                        <div className="font-semibold">AI实践案例</div>
                        <div className="text-sm text-muted-foreground">
                          分享AI学习和应用中的知识与经验
                        </div>
                      </Label>
                    </div>
                  </div>
                </RadioGroup>
              </div>

              {/* Team Info */}
              <div className="space-y-4">
                <Label htmlFor="teamName" className="text-lg font-semibold">
                  团队名称（可选）
                </Label>
                <Input
                  id="teamName"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="如果是团队参赛，请填写团队名称"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-lg font-semibold">团队成员（可选，最多3人）</Label>
                  {teamMembers.length < 3 && (
                    <Button type="button" variant="outline" size="sm" onClick={addTeamMember}>
                      <Plus className="w-4 h-4 mr-1" />
                      添加成员
                    </Button>
                  )}
                </div>
                <div className="space-y-2">
                  {teamMembers.map((member, index) => (
                    <div key={index} className="flex gap-2">
                      <Input
                        value={member}
                        onChange={(e) => updateTeamMember(index, e.target.value)}
                        placeholder={`成员 ${index + 1} 姓名`}
                      />
                      {teamMembers.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={() => removeTeamMember(index)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Info */}
              <div className="space-y-4">
                <Label htmlFor="contactEmail" className="text-lg font-semibold">
                  联系邮箱 *
                </Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div className="space-y-4">
                <Label htmlFor="contactPhone" className="text-lg font-semibold">
                  联系电话（可选）
                </Label>
                <Input
                  id="contactPhone"
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="13800138000"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={createMutation.isPending}
              >
                {createMutation.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    提交中...
                  </>
                ) : (
                  "提交报名"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
      </div>
    </div>
  );
}
