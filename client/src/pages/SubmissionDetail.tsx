import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { Heart, ExternalLink, Loader2, Download } from "lucide-react";
import { Streamdown } from "streamdown";
import { toast } from "sonner";
import { useRoute } from "wouter";

const trackNames = {
  ai_agent: "AI智能体应用",
  ai_creation: "AI创意作品",
  ai_practice: "AI实践案例",
};

export default function SubmissionDetail() {
  const [, params] = useRoute("/submission/:id");
  const submissionId = params?.id ? parseInt(params.id) : 0;
  const { isAuthenticated } = useAuth();

  const { data: submission, isLoading } = trpc.submission.detail.useQuery(
    { id: submissionId },
    { enabled: submissionId > 0 }
  );

  const { data: hasVoted } = trpc.vote.checkVoted.useQuery(
    { submissionId },
    { enabled: isAuthenticated && submissionId > 0 }
  );

  const { data: myVotes } = trpc.vote.myVotesToday.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  const utils = trpc.useUtils();
  const voteMutation = trpc.vote.cast.useMutation({
    onSuccess: () => {
      toast.success("投票成功！");
      utils.submission.detail.invalidate({ id: submissionId });
      utils.vote.checkVoted.invalidate({ submissionId });
      utils.vote.myVotesToday.invalidate();
    },
    onError: (error) => {
      toast.error(error.message || "投票失败");
    },
  });

  const handleVote = () => {
    if (!isAuthenticated) {
      toast.error("请先登录");
      return;
    }
    voteMutation.mutate({ submissionId });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!submission) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">作品不存在</h2>
          <p className="text-muted-foreground">该作品可能已被删除或不存在</p>
        </div>
      </div>
    );
  }

  const remainingVotes = myVotes ? 10 - myVotes.length : 10;

  return (
    <div className="min-h-screen py-12">
      <div className="container max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="tech-label">
              {trackNames[submission.trackType as keyof typeof trackNames]}
            </span>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Heart className="w-5 h-5" />
              <span className="font-semibold">{submission.voteCount} 票</span>
            </div>
          </div>
          <h1 className="text-4xl font-black mb-4">{submission.title}</h1>
          <p className="text-xl text-muted-foreground">{submission.summary}</p>
        </div>

        {/* Cover Image */}
        {submission.coverImageUrl && (
          <div className="mb-8">
            <img
              src={submission.coverImageUrl}
              alt={submission.title}
              className="w-full rounded-lg border-2 border-border"
            />
          </div>
        )}

        {/* Vote Button */}
        <div className="mb-8">
          <Card className="blueprint-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold mb-1">为这个作品投票</h3>
                  <p className="text-sm text-muted-foreground">
                    {isAuthenticated ? (
                      hasVoted ? (
                        "您已为该作品投票"
                      ) : (
                        `今日剩余投票次数：${remainingVotes}/10`
                      )
                    ) : (
                      "请先登录后投票"
                    )}
                  </p>
                </div>
                <Button
                  size="lg"
                  onClick={handleVote}
                  disabled={!isAuthenticated || hasVoted || remainingVotes === 0 || voteMutation.isPending}
                >
                  {voteMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      投票中...
                    </>
                  ) : hasVoted ? (
                    <>
                      <Heart className="w-4 h-4 mr-2 fill-current" />
                      已投票
                    </>
                  ) : (
                    <>
                      <Heart className="w-4 h-4 mr-2" />
                      投票
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Description */}
        <Card className="blueprint-card mb-8">
          <CardHeader>
            <CardTitle>作品介绍</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-slate max-w-none">
            <Streamdown>{submission.description}</Streamdown>
          </CardContent>
        </Card>

        {/* Demo URL */}
        {submission.demoUrl && (
          <Card className="blueprint-card mb-8">
            <CardHeader>
              <CardTitle>体验链接</CardTitle>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline" className="w-full">
                <a href={submission.demoUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  访问演示
                </a>
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Attachments */}
        {submission.attachments && submission.attachments.length > 0 && (
          <Card className="blueprint-card">
            <CardHeader>
              <CardTitle>附件</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {submission.attachments.map((att: any, idx: number) => (
                  <Button key={idx} asChild variant="outline" className="w-full justify-start">
                    <a href={att.url} target="_blank" rel="noopener noreferrer">
                      <Download className="w-4 h-4 mr-2" />
                      {att.name}
                    </a>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
