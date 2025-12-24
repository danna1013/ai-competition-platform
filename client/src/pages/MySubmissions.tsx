import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Loader2, Plus, Upload } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Link } from "wouter";

const trackNames = {
  ai_agent: "AI智能体应用",
  ai_creation: "AI创意作品",
  ai_practice: "AI实践案例",
};

export default function MySubmissions() {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const [showCreateDialog, setShowCreateDialog] = useState(false);

  const { data: registration, isLoading: loadingReg } = trpc.registration.my.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  const { data: submissions, isLoading: loadingSubs } = trpc.submission.my.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  if (authLoading || loadingReg) {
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
            <CardDescription>登录后查看您的作品</CardDescription>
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

  if (!registration) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="max-w-md">
          <CardHeader>
            <CardTitle>请先报名</CardTitle>
            <CardDescription>报名后才能提交作品</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/register">
              <Button className="w-full">前往报名</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-black mb-2">我的作品</h1>
            <p className="text-muted-foreground">
              参赛赛道：{trackNames[registration.trackType as keyof typeof trackNames]}
            </p>
          </div>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button size="lg">
                <Plus className="w-4 h-4 mr-2" />
                提交作品
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>提交新作品</DialogTitle>
                <DialogDescription>
                  填写作品信息并提交
                </DialogDescription>
              </DialogHeader>
              <CreateSubmissionForm
                registrationId={registration.id}
                trackType={registration.trackType}
                onSuccess={() => setShowCreateDialog(false)}
              />
            </DialogContent>
          </Dialog>
        </div>

        {loadingSubs ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : submissions && submissions.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {submissions.map((submission) => (
              <Card key={submission.id} className="blueprint-card">
                {submission.coverImageUrl && (
                  <div className="aspect-video w-full overflow-hidden rounded-t-lg">
                    <img
                      src={submission.coverImageUrl}
                      alt={submission.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <span className="tech-label">
                      {submission.status === "draft" ? "草稿" : 
                       submission.status === "submitted" ? "已提交" :
                       submission.status === "approved" ? "已通过" : "已拒绝"}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {submission.voteCount} 票
                    </span>
                  </div>
                  <CardTitle className="line-clamp-2">{submission.title}</CardTitle>
                  <CardDescription className="line-clamp-3">
                    {submission.summary}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={`/submission/${submission.id}`}>
                    <Button variant="outline" className="w-full">
                      查看详情
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="blueprint-card">
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground mb-4">您还没有提交任何作品</p>
              <Button onClick={() => setShowCreateDialog(true)}>
                <Plus className="w-4 h-4 mr-2" />
                提交第一个作品
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

function CreateSubmissionForm({ 
  registrationId, 
  trackType, 
  onSuccess 
}: { 
  registrationId: number; 
  trackType: string; 
  onSuccess: () => void;
}) {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [description, setDescription] = useState("");
  const [demoUrl, setDemoUrl] = useState("");
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [coverImagePreview, setCoverImagePreview] = useState<string>("");

  const utils = trpc.useUtils();
  const uploadMutation = trpc.submission.uploadImage.useMutation();
  const createMutation = trpc.submission.create.useMutation({
    onSuccess: () => {
      toast.success("作品提交成功！");
      utils.submission.my.invalidate();
      onSuccess();
    },
    onError: (error) => {
      toast.error(error.message || "提交失败");
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent, status: "draft" | "submitted") => {
    e.preventDefault();

    if (!title || !summary || !description) {
      toast.error("请填写必填项");
      return;
    }

    let coverImageUrl = "";
    let coverImageKey = "";

    if (coverImage) {
      try {
        const reader = new FileReader();
        const base64Promise = new Promise<string>((resolve) => {
          reader.onloadend = () => {
            const base64 = (reader.result as string).split(',')[1];
            resolve(base64);
          };
          reader.readAsDataURL(coverImage);
        });

        const base64 = await base64Promise;
        const result = await uploadMutation.mutateAsync({
          fileName: coverImage.name,
          fileData: base64,
          contentType: coverImage.type,
        });

        coverImageUrl = result.url;
        coverImageKey = result.key;
      } catch (error) {
        toast.error("图片上传失败");
        return;
      }
    }

    createMutation.mutate({
      registrationId,
      trackType: trackType as any,
      title,
      summary,
      description,
      coverImageUrl: coverImageUrl || undefined,
      coverImageKey: coverImageKey || undefined,
      demoUrl: demoUrl || undefined,
      status,
    });
  };

  const isSubmitting = createMutation.isPending || uploadMutation.isPending;

  return (
    <form className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="title">作品标题 *</Label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="输入作品标题"
          maxLength={200}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="summary">作品简介 * (最多500字)</Label>
        <Textarea
          id="summary"
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="简要描述你的作品"
          rows={3}
          maxLength={500}
        />
        <p className="text-xs text-muted-foreground text-right">
          {summary.length}/500
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">详细介绍 * (支持Markdown)</Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="详细介绍你的作品，支持Markdown格式"
          rows={10}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="coverImage">作品配图</Label>
        <div className="flex items-center gap-4">
          <Input
            id="coverImage"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => document.getElementById("coverImage")?.click()}
          >
            <Upload className="w-4 h-4 mr-2" />
            {coverImage ? "更换图片" : "上传图片"}
          </Button>
          {coverImagePreview && (
            <img
              src={coverImagePreview}
              alt="Preview"
              className="h-20 w-20 object-cover rounded border"
            />
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="demoUrl">演示链接（可选）</Label>
        <Input
          id="demoUrl"
          type="url"
          value={demoUrl}
          onChange={(e) => setDemoUrl(e.target.value)}
          placeholder="https://..."
        />
      </div>

      <div className="flex gap-4">
        <Button
          type="button"
          variant="outline"
          className="flex-1"
          onClick={(e) => handleSubmit(e, "draft")}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              处理中...
            </>
          ) : (
            "保存草稿"
          )}
        </Button>
        <Button
          type="button"
          className="flex-1"
          onClick={(e) => handleSubmit(e, "submitted")}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              处理中...
            </>
          ) : (
            "提交作品"
          )}
        </Button>
      </div>
    </form>
  );
}
