import { useState, useMemo } from "react";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Calendar, ExternalLink } from "lucide-react";
import { REGIONS } from "@shared/data";

export default function ApplicationTimeline() {
  const { data: timeline, isLoading } = trpc.applicationTimeline.list.useQuery();
  const [searchTerm, setSearchTerm] = useState("");
  const [regionFilter, setRegionFilter] = useState<string>("all");

  const filteredTimeline = useMemo(() => {
    if (!timeline) return [];
    return timeline.filter((item) => {
      const matchesSearch = item.universityName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRegion = regionFilter === "all" || item.region === regionFilter;
      return matchesSearch && matchesRegion;
    });
  }, [timeline, searchTerm, regionFilter]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-3xl font-bold text-gray-900">2026年度出愿时间表</h1>
        <p className="mt-2 text-gray-600">各院校出愿、考试、合格发表关键日期一览</p>

        {/* Filters */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">搜索院校</label>
            <Input
              placeholder="输入院校名称..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">地区</label>
            <Select value={regionFilter} onValueChange={setRegionFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部</SelectItem>
                {REGIONS.map((region) => (
                  <SelectItem key={region} value={region}>
                    {region}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-12">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            </div>
          ) : (
            <>
              <p className="mb-6 text-sm text-gray-600">
                共找到 <span className="font-semibold">{filteredTimeline.length}</span> 条记录
              </p>
              <div className="space-y-6">
                {filteredTimeline.map((item) => (
                  <Card key={item.id} className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-grow">
                        <h3 className="text-lg font-semibold text-gray-900">{item.universityName}</h3>
                        {item.faculty && (
                          <p className="text-sm text-gray-600 mt-1">
                            {item.faculty} - {item.dept}
                          </p>
                        )}
                        <div className="mt-4 grid gap-4 md:grid-cols-3">
                          {item.applicationStartOnline && (
                            <div>
                              <p className="text-xs font-medium text-gray-500 uppercase">在线出愿</p>
                              <p className="text-sm text-gray-900 mt-1">
                                {item.applicationStartOnline} ~ {item.applicationEndOnline}
                              </p>
                            </div>
                          )}
                          {item.examDate && (
                            <div>
                              <p className="text-xs font-medium text-gray-500 uppercase">笔试日期</p>
                              <p className="text-sm text-gray-900 mt-1">{item.examDate}</p>
                            </div>
                          )}
                          {item.interviewDate && (
                            <div>
                              <p className="text-xs font-medium text-gray-500 uppercase">面试日期</p>
                              <p className="text-sm text-gray-900 mt-1">{item.interviewDate}</p>
                            </div>
                          )}
                          {item.resultDate && (
                            <div>
                              <p className="text-xs font-medium text-gray-500 uppercase">合格发表</p>
                              <p className="text-sm text-gray-900 mt-1">{item.resultDate}</p>
                            </div>
                          )}
                        </div>
                      </div>
                      {item.recruitmentUrl && (
                        <a
                          href={item.recruitmentUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-4 text-blue-600 hover:text-blue-700"
                        >
                          <ExternalLink className="h-5 w-5" />
                        </a>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
