import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, CheckCircle2 } from "lucide-react";
import { CHECKLIST_ITEMS } from "@shared/data";

export default function ApplicationChecklist() {
  const { user } = useAuth();
  const [university, setUniversity] = useState("");
  const [faculty, setFaculty] = useState("");
  const { data: progress, isLoading } = trpc.checklist.getProgress.useQuery(
    { university, faculty },
    { enabled: !!university && !!faculty }
  );
  const updateMutation = trpc.checklist.updateItem.useMutation();

  const handleToggle = (itemKey: string, checked: boolean) => {
    if (!university || !faculty) return;
    updateMutation.mutate({
      university,
      faculty,
      itemKey,
      checked: checked ? 1 : 0,
    });
  };

  const getItemStatus = (itemKey: string): boolean => {
    return progress?.some((p) => p.itemKey === itemKey && p.checked === 1) ?? false;
  };

  const completedCount = progress?.filter((p) => p.checked === 1).length ?? 0;
  const totalCount = CHECKLIST_ITEMS.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-4xl px-4">
        <h1 className="text-3xl font-bold text-gray-900">出愿准备清单</h1>
        <p className="mt-2 text-gray-600">逐项核查出愿所需材料，确保万无一失</p>

        {/* University & Faculty Selection */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">选择院校</label>
            <Input
              placeholder="输入院校名称..."
              value={university}
              onChange={(e) => setUniversity(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">选择学部</label>
            <Input
              placeholder="输入学部名称..."
              value={faculty}
              onChange={(e) => setFaculty(e.target.value)}
            />
          </div>
        </div>

        {/* Checklist */}
        {university && faculty && (
          <div className="mt-12">
            {/* Progress Bar */}
            <Card className="p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  {university} - {faculty}
                </h2>
                <span className="text-2xl font-bold text-blue-600">{progressPercent}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="mt-3 text-sm text-gray-600">
                已完成 {completedCount} / {totalCount} 项
              </p>
            </Card>

            {/* Checklist Items */}
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
              </div>
            ) : (
              <div className="space-y-3">
                {CHECKLIST_ITEMS.map((item) => {
                  const isChecked = getItemStatus(item.key);
                  return (
                    <Card
                      key={item.key}
                      className={`p-4 flex items-center gap-4 cursor-pointer transition-all ${
                        isChecked ? "bg-green-50" : "bg-white"
                      }`}
                      onClick={() => handleToggle(item.key, !isChecked)}
                    >
                      <Checkbox
                        checked={isChecked}
                        onCheckedChange={(checked) => handleToggle(item.key, checked === true)}
                      />
                      <span
                        className={`flex-grow ${
                          isChecked ? "text-green-700 line-through" : "text-gray-900"
                        }`}
                      >
                        {item.label}
                      </span>
                      {isChecked && <CheckCircle2 className="h-5 w-5 text-green-600" />}
                    </Card>
                  );
                })}
              </div>
            )}

            {/* Completion Message */}
            {progressPercent === 100 && (
              <Card className="mt-8 p-6 bg-green-50 border-green-200">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                  <div>
                    <p className="font-semibold text-green-900">恭喜！所有材料已准备完毕</p>
                    <p className="text-sm text-green-700 mt-1">你已准备好进行出愿，祝你合格！</p>
                  </div>
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
