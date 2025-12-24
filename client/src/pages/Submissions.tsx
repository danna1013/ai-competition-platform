import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { trpc } from "@/lib/trpc";
import { Heart, Loader2, Search } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

const trackNames = {
  ai_agent: "AI智能体应用",
  ai_creation: "AI创意作品",
  ai_practice: "AI实践案例",
};

export default function Submissions() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTrack, setSelectedTrack] = useState<string>("all");
  
  const { data: submissions, isLoading } = trpc.submission.list.useQuery({
    trackType: selectedTrack === "all" ? undefined : selectedTrack as any,
    status: "submitted",
  });

  const filteredSubmissions = submissions?.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.summary.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  const submissionsByTrack = {
    ai_agent: filteredSubmissions.filter(s => s.trackType === "ai_agent"),
    ai_creation: filteredSubmissions.filter(s => s.trackType === "ai_creation"),
    ai_practice: filteredSubmissions.filter(s => s.trackType === "ai_practice"),
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-black mb-2">参赛作品展示</h1>
          <p className="text-muted-foreground">浏览所有参赛作品，为你喜欢的作品投票</p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="搜索作品标题或简介..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedTrack} onValueChange={setSelectedTrack}>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="选择赛道" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部赛道</SelectItem>
              <SelectItem value="ai_agent">AI智能体应用</SelectItem>
              <SelectItem value="ai_creation">AI创意作品</SelectItem>
              <SelectItem value="ai_practice">AI实践案例</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : selectedTrack === "all" ? (
          <Tabs defaultValue="ai_agent" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="ai_agent">
                AI智能体应用 ({submissionsByTrack.ai_agent.length})
              </TabsTrigger>
              <TabsTrigger value="ai_creation">
                AI创意作品 ({submissionsByTrack.ai_creation.length})
              </TabsTrigger>
              <TabsTrigger value="ai_practice">
                AI实践案例 ({submissionsByTrack.ai_practice.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="ai_agent" className="mt-8">
              <SubmissionGrid submissions={submissionsByTrack.ai_agent} />
            </TabsContent>

            <TabsContent value="ai_creation" className="mt-8">
              <SubmissionGrid submissions={submissionsByTrack.ai_creation} />
            </TabsContent>

            <TabsContent value="ai_practice" className="mt-8">
              <SubmissionGrid submissions={submissionsByTrack.ai_practice} />
            </TabsContent>
          </Tabs>
        ) : (
          <SubmissionGrid submissions={filteredSubmissions} />
        )}
      </div>
    </div>
  );
}

function SubmissionGrid({ submissions }: { submissions: any[] }) {
  if (submissions.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground">暂无作品</p>
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {submissions.map((submission) => (
        <Link key={submission.id} href={`/submission/${submission.id}`}>
          <Card className="blueprint-card h-full cursor-pointer">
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
                  {trackNames[submission.trackType as keyof typeof trackNames]}
                </span>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Heart className="w-4 h-4" />
                  {submission.voteCount}
                </div>
              </div>
              <CardTitle className="line-clamp-2">{submission.title}</CardTitle>
              <CardDescription className="line-clamp-3">
                {submission.summary}
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
      ))}
    </div>
  );
}
