import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function InterviewCoaching() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: user?.name || "",
    wechat: "",
    phone: "",
    university: "",
    faculty: "",
    serviceType: "script",
    interviewMode: "online" as "online" | "offline",
    scriptContent: "",
    notes: "",
  });
  const [timeSlots, setTimeSlots] = useState<Array<{ date: string; period: string }>>([]);
  const [newSlot, setNewSlot] = useState({ date: "", period: "" });
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const submitMutation = trpc.interviewCoaching.submit.useMutation();
  const utils = trpc.useUtils();

  const handleAddSlot = () => {
    if (!newSlot.date || !newSlot.period) {
      toast.error("请输入日期和时间段");
      return;
    }
    setTimeSlots([...timeSlots, newSlot]);
    setNewSlot({ date: "", period: "" });
  };

  const handleRemoveSlot = (idx: number) => {
    setTimeSlots(timeSlots.filter((_, i) => i !== idx));
  };

  const handleSubmit = async () => {
    if (
      !formData.name ||
      !formData.wechat ||
      !formData.phone ||
      !formData.university ||
      !formData.faculty
    ) {
      toast.error("请填写所有必填项");
      return;
    }

    if (timeSlots.length < 4) {
      toast.error("请至少提供4个可用时间段");
      return;
    }

    try {
      await submitMutation.mutateAsync({
        ...formData,
        interviewDate: new Date().toISOString(),
        coachingDate: new Date().toISOString(),
        availableTimes: JSON.stringify(timeSlots),
      });
      toast.success("预约成功！我们会尽快与你联系");
      setShowConfirmDialog(false);
      setFormData({
        name: user?.name || "",
        wechat: "",
        phone: "",
        university: "",
        faculty: "",
        serviceType: "script",
        interviewMode: "online",
        scriptContent: "",
        notes: "",
      });
      setTimeSlots([]);
    } catch (error: any) {
      toast.error(error.message || "预约失败，请重试");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-4xl px-4">
        <h1 className="text-3xl font-bold text-gray-900">面试辅导服务</h1>
        <p className="mt-2 text-gray-600">面试稿梳理 + 模拟面试，每校2次免费</p>

        {/* Service Types */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {[
            {
              type: "script",
              title: "面试稿梳理",
              desc: "帮助你整理和优化面试自我介绍和回答思路",
            },
            {
              type: "mock",
              title: "模拟面试",
              desc: "真实模拟日本大学面试环节，提升临场表现",
            },
          ].map((service) => (
            <Card
              key={service.type}
              className={`p-6 cursor-pointer transition-all border-2 ${
                formData.serviceType === service.type
                  ? "border-blue-600 bg-blue-50"
                  : "border-gray-200"
              }`}
              onClick={() => setFormData({ ...formData, serviceType: service.type })}
            >
              <h3 className="text-lg font-semibold text-gray-900">{service.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{service.desc}</p>
              <p className="mt-4 text-2xl font-bold text-green-600">免费</p>
            </Card>
          ))}
        </div>

        {/* Interview Mode */}
        <Card className="mt-8 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">面试方式</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { mode: "online", label: "线上（Lark会议）" },
              { mode: "offline", label: "线下" },
            ].map((option) => (
              <Card
                key={option.mode}
                className={`p-4 cursor-pointer border-2 ${
                  formData.interviewMode === option.mode
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-200"
                }`}
                onClick={() =>
                  setFormData({
                    ...formData,
                    interviewMode: option.mode as "online" | "offline",
                  })
                }
              >
                <p className="font-medium text-gray-900">{option.label}</p>
              </Card>
            ))}
          </div>
        </Card>

        {/* Form */}
        <Card className="mt-8 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">提交预约</h2>
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">姓名 *</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="请输入姓名"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">微信号 *</label>
                <Input
                  value={formData.wechat}
                  onChange={(e) => setFormData({ ...formData, wechat: e.target.value })}
                  placeholder="请输入微信号"
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">电话 *</label>
                <Input
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="请输入电话号码"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">院校 *</label>
                <Input
                  value={formData.university}
                  onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                  placeholder="请输入院校名称"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">学部 *</label>
              <Input
                value={formData.faculty}
                onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                placeholder="请输入学部名称"
              />
            </div>

            {formData.serviceType === "script" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">面试稿内容</label>
                <Textarea
                  value={formData.scriptContent}
                  onChange={(e) => setFormData({ ...formData, scriptContent: e.target.value })}
                  placeholder="请输入你的面试稿..."
                  rows={6}
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">可用时间段 *（至少4个）</label>
              <div className="space-y-3 mb-4">
                {timeSlots.map((slot, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-blue-50 p-3 rounded-lg">
                    <span className="text-sm text-gray-700">
                      {slot.date} {slot.period}
                    </span>
                    <button
                      onClick={() => handleRemoveSlot(idx)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <Input
                  type="date"
                  value={newSlot.date}
                  onChange={(e) => setNewSlot({ ...newSlot, date: e.target.value })}
                  placeholder="日期"
                />
                <Input
                  value={newSlot.period}
                  onChange={(e) => setNewSlot({ ...newSlot, period: e.target.value })}
                  placeholder="时间段，如 09:00-11:00"
                />
                <Button onClick={handleAddSlot} variant="outline">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">备注</label>
              <Textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="例如：特别需要关注的问题、背景信息等"
                rows={4}
              />
            </div>

            <Button
              size="lg"
              className="w-full bg-blue-600 hover:bg-blue-700"
              onClick={() => setShowConfirmDialog(true)}
              disabled={submitMutation.isPending}
            >
              {submitMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  提交中...
                </>
              ) : (
                "提交预约"
              )}
            </Button>
          </div>
        </Card>

        {/* Confirm Dialog */}
        <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>确认预约</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-gray-700">
                服务类型：<span className="font-semibold">
                  {formData.serviceType === "script" ? "面试稿梳理" : "模拟面试"}
                </span>
              </p>
              <p className="text-gray-700">
                面试方式：<span className="font-semibold">
                  {formData.interviewMode === "online" ? "线上" : "线下"}
                </span>
              </p>
              <p className="text-gray-700">
                可用时间段：<span className="font-semibold">{timeSlots.length} 个</span>
              </p>
              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
                  取消
                </Button>
                <Button className="flex-grow bg-blue-600 hover:bg-blue-700" onClick={handleSubmit}>
                  确认预约
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
