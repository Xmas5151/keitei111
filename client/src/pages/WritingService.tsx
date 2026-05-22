import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2, AlertCircle, CheckCircle2, Upload, Zap } from "lucide-react";
import { toast } from "sonner";

export default function WritingService() {
  const { user } = useAuth();
  const [serviceType, setServiceType] = useState<"normal" | "urgent">("normal");
  const [formData, setFormData] = useState({
    name: user?.name || "",
    wechat: "",
    phone: "",
    university: "",
    faculty: "",
    essayContent: "",
    notes: "",
  });
  const [paymentScreenshot, setPaymentScreenshot] = useState<File | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const submitMutation = trpc.writingService.submit.useMutation();
  const uploadMutation = trpc.writingService.uploadPaymentScreenshot.useMutation();

  const handleSubmit = async () => {
    if (!formData.name || !formData.wechat || !formData.phone || !formData.university || !formData.faculty || !formData.essayContent) {
      toast.error("请填写所有必填项");
      return;
    }

    if (serviceType === "urgent" && !paymentScreenshot) {
      toast.error("加急修改需要上传缴费截图");
      return;
    }

    try {
      await submitMutation.mutateAsync({
        ...formData,
        serviceType,
        deadline: new Date().toISOString(),
      });

      toast.success("提交成功！我们会尽快处理你的申请");
      setShowConfirmDialog(false);
      setFormData({
        name: user?.name || "",
        wechat: "",
        phone: "",
        university: "",
        faculty: "",
        essayContent: "",
        notes: "",
      });
      setPaymentScreenshot(null);
    } catch (error: any) {
      toast.error(error.message || "提交失败，请重试");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-4xl px-4">
        <h1 className="text-3xl font-bold text-gray-900">志望理由书修改服务</h1>
        <p className="mt-2 text-gray-600">专业修改团队，助力你的日本升学梦想</p>

        {/* Service Options */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {/* Normal Service */}
          <Card
            className={`p-6 cursor-pointer transition-all border-2 ${
              serviceType === "normal" ? "border-blue-600 bg-blue-50" : "border-gray-200"
            }`}
            onClick={() => setServiceType("normal")}
          >
            <h3 className="text-lg font-semibold text-gray-900">普通修改</h3>
            <p className="mt-2 text-3xl font-bold text-green-600">免费</p>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              <li>• 每校2次免费修改</li>
              <li>• 7-10个工作日交付</li>
              <li>• 出愿截止前7天截止预约</li>
            </ul>
          </Card>

          {/* Urgent Service */}
          <Card
            className={`p-6 cursor-pointer transition-all border-2 ${
              serviceType === "urgent" ? "border-red-600 bg-red-50" : "border-gray-200"
            }`}
            onClick={() => setServiceType("urgent")}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">加急修改</h3>
              <Zap className="h-5 w-5 text-red-600" />
            </div>
            <p className="mt-2 text-3xl font-bold text-red-600">¥5,000</p>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              <li>• 不限次数</li>
              <li>• 3个工作日内交付</li>
              <li>• 出愿截止前3个工作日可预约</li>
            </ul>
          </Card>
        </div>

        {/* Form */}
        <Card className="mt-8 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">提交申请</h2>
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

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">志望理由书内容 *</label>
              <Textarea
                value={formData.essayContent}
                onChange={(e) => setFormData({ ...formData, essayContent: e.target.value })}
                placeholder="请粘贴你的志望理由书内容..."
                rows={8}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">备注</label>
              <Textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="例如：特别关注的修改点、背景信息等"
                rows={4}
              />
            </div>

            {/* Payment Screenshot Upload (for urgent) */}
            {serviceType === "urgent" && (
              <div className="border-2 border-dashed border-blue-300 rounded-lg p-6 bg-blue-50">
                <div className="flex items-center gap-3 mb-4">
                  <AlertCircle className="h-5 w-5 text-blue-600" />
                  <p className="text-sm text-blue-700">加急修改需要上传缴费截图以激活提交按钮</p>
                </div>
                <label className="flex flex-col items-center justify-center cursor-pointer">
                  <Upload className="h-8 w-8 text-blue-600 mb-2" />
                  <span className="text-sm font-medium text-blue-600">点击上传缴费截图</span>
                  <span className="text-xs text-gray-600 mt-1">支持 JPG、PNG 格式</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setPaymentScreenshot(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </label>
                {paymentScreenshot && (
                  <p className="mt-3 text-sm text-green-600 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    已上传：{paymentScreenshot.name}
                  </p>
                )}
              </div>
            )}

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
                "提交申请"
              )}
            </Button>
          </div>
        </Card>

        {/* Confirm Dialog */}
        <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>确认提交</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-gray-700">
                你选择的是 <span className="font-semibold">{serviceType === "normal" ? "普通修改" : "加急修改"}</span>
              </p>
              {serviceType === "urgent" && (
                <p className="text-gray-700">
                  费用：<span className="font-semibold text-red-600">¥5,000</span>
                </p>
              )}
              <div className="flex gap-4">
                <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
                  取消
                </Button>
                <Button className="flex-grow bg-blue-600 hover:bg-blue-700" onClick={handleSubmit}>
                  确认提交
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
