import { useState, useMemo } from "react";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Search } from "lucide-react";
import { UNIVERSITY_TYPES, REGIONS, ADMISSION_TIERS } from "@shared/data";

export default function Universities() {
  const { data: universities, isLoading } = trpc.universities.list.useQuery();
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [regionFilter, setRegionFilter] = useState<string>("all");
  const [tierFilter, setTierFilter] = useState<string>("all");
  const [selectedUniversity, setSelectedUniversity] = useState<string | null>(null);
  const { data: departments } = trpc.universities.departments.useQuery(
    { universityName: selectedUniversity || "" },
    { enabled: !!selectedUniversity }
  );

  const filteredUniversities = useMemo(() => {
    if (!universities) return [];
    return universities.filter((uni) => {
      const matchesSearch = uni.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === "all" || uni.type === typeFilter;
      const matchesRegion = regionFilter === "all" || uni.region === regionFilter;
      const matchesTier = tierFilter === "all" || uni.tier === tierFilter;
      return matchesSearch && matchesType && matchesRegion && matchesTier;
    });
  }, [universities, searchTerm, typeFilter, regionFilter, tierFilter]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="text-3xl font-bold text-gray-900">院校库</h1>
        <p className="mt-2 text-gray-600">415所大学、1410条学部，找到适合你的院校</p>

        {/* Filters */}
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">搜索院校</label>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="输入院校名称..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">院校类型</label>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部</SelectItem>
                {UNIVERSITY_TYPES.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">难度等级</label>
            <Select value={tierFilter} onValueChange={setTierFilter}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部</SelectItem>
                {ADMISSION_TIERS.map((tier) => (
                  <SelectItem key={tier} value={tier}>
                    {tier}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results */}
        <div className="mt-12">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            </div>
          ) : (
            <>
              <p className="mb-6 text-sm text-gray-600">
                共找到 <span className="font-semibold">{filteredUniversities.length}</span> 所院校
              </p>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredUniversities.map((uni) => (
                  <Card
                    key={uni.id}
                    className="p-6 cursor-pointer transition-all hover:shadow-lg"
                    onClick={() => setSelectedUniversity(uni.name)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-grow">
                        <h3 className="font-semibold text-gray-900">{uni.name}</h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                            {uni.type}
                          </span>
                          <span className="inline-block bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                            {uni.region}
                          </span>
                          <span className="inline-block bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">
                            {uni.tier}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Department Details Modal */}
        {selectedUniversity && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="max-w-2xl w-full max-h-96 overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-900">{selectedUniversity} - 学部列表</h2>
                  <button
                    onClick={() => setSelectedUniversity(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>
                {departments && departments.length > 0 ? (
                  <div className="space-y-3">
                    {departments.map((dept) => (
                      <div key={dept.id} className="border-l-4 border-blue-600 pl-4 py-2">
                        <p className="font-medium text-gray-900">{dept.faculty}</p>
                        <p className="text-sm text-gray-600">{dept.dept}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600">暂无学部数据</p>
                )}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
