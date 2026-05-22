import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Loader2, AlertCircle } from "lucide-react";
import { toast } from "sonner";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [adminNotes, setAdminNotes] = useState("");
  const [deliveryStatus, setDeliveryStatus] = useState("");
  const [larkMeetingUrl, setLarkMeetingUrl] = useState("");

  const { data: writingOrders, isLoading: writingLoading } = trpc.admin.writingOrders.useQuery();
  const { data: interviewOrders, isLoading: interviewLoading } = trpc.admin.interviewOrders.useQuery();
  const updateWritingMutation = trpc.admin.updateWritingOrderStatus.useMutation();
  const updateInterviewMutation = trpc.admin.updateInterviewOrderStatus.useMutation();

  // Check admin access
  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="mx-auto max-w-4xl px-4">
          <Card className="p-12 text-center">
            <AlertCircle className="h-12 w-12 text-red-600 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">无权限访问</h1>
            <p className="text-gray-600">你没有权限访问后台管理页面</p>
          </Card>
        </div>
      </div>
    );
  }

  const handleUpdateOrder = async () => {
    if (!selectedOrder) return;

    try {
      if (selectedOrder.type === "writing") {
        await updateWritingMutation.mutateAsync({
          orderId: selectedOrder.id,
          status: selectedOrder.status,
          deliveryStatus: deliveryStatus as any,
          adminNotes,
        });
      } else {
        await updateInterviewMutation.mutateAsync({
          orderId: selectedOrder.id,
          status: selectedOrder.status,
          larkMeetingUrl,
          adminNotes,
        });
      }
      toast.success("订单已更新");
      setSelectedOrder(null);
      setAdminNotes("");
      setDeliveryStatus("");
      setLarkMeetingUrl("");
    } catch (error: any) {
      toast.error(error.message || "更新失败");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-7xl px-4">
        <h1 className="text-3xl font-bold text-gray-900">后台管理</h1>
        <p className="mt-2 text-gray-600">查看和处理所有订单</p>

        <Tabs defaultValue="writing" className="mt-8">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="writing">志望理由书修改订单</TabsTrigger>
            <TabsTrigger value="interview">面试辅导订单</TabsTrigger>
          </TabsList>

          {/* Writing Orders */}
          <TabsContent value="writing" className="space-y-6">
            {writingLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
              </div>
            ) : writingOrders && writingOrders.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">用户</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">院校</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">服务类型</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">状态</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">提交时间</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {writingOrders?.map((order: any) => (
                      <tr key={order.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 text-sm text-gray-900">{order.name}</td>
                        <td className="py-3 px-4 text-sm text-gray-900">
                          {order.university} - {order.faculty}
                        </td>
                        <td className="py-3 px-4 text-sm">
                          <Badge variant="outline">
                            {order.serviceType === "normal" ? "普通修改" : "加急修改"}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-sm">
                          <Badge>{order.status}</Badge>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedOrder({ ...order, type: "writing" });
                              setAdminNotes(order.adminNotes || "");
                              setDeliveryStatus(order.deliveryStatus || "");
                            }}
                          >
                            处理
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <Card className="p-12 text-center">
                <p className="text-gray-600">暂无志望理由书修改订单</p>
              </Card>
            )}
          </TabsContent>

          {/* Interview Orders */}
          <TabsContent value="interview" className="space-y-6">
            {interviewLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
              </div>
            ) : interviewOrders && interviewOrders.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">用户</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">院校</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">服务类型</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">面试方式</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">状态</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">提交时间</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-900">操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {interviewOrders?.map((order: any) => (
                      <tr key={order.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4 text-sm text-gray-900">{order.name}</td>
                        <td className="py-3 px-4 text-sm text-gray-900">
                          {order.university} - {order.faculty}
                        </td>
                        <td className="py-3 px-4 text-sm">
                          <Badge variant="outline">{order.serviceType}</Badge>
                        </td>
                        <td className="py-3 px-4 text-sm">
                          {order.interviewMode === "online" ? "线上" : "线下"}
                        </td>
                        <td className="py-3 px-4 text-sm">
                          <Badge>{order.status}</Badge>
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setSelectedOrder({ ...order, type: "interview" });
                              setAdminNotes(order.adminNotes || "");
                              setLarkMeetingUrl(order.larkMeetingUrl || "");
                            }}
                          >
                            处理
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <Card className="p-12 text-center">
                <p className="text-gray-600">暂无面试辅导订单</p>
              </Card>
            )}
          </TabsContent>
        </Tabs>

        {/* Order Details Dialog */}
        <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {selectedOrder?.type === "writing" ? "志望理由书修改" : "面试辅导"}订单详情
              </DialogTitle>
            </DialogHeader>
            {selectedOrder && (
              <div className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <p className="text-sm font-medium text-gray-500">用户名</p>
                    <p className="text-sm text-gray-900 mt-1">{selectedOrder.name}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">微信</p>
                    <p className="text-sm text-gray-900 mt-1">{selectedOrder.wechat}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">电话</p>
                    <p className="text-sm text-gray-900 mt-1">{selectedOrder.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">院校</p>
                    <p className="text-sm text-gray-900 mt-1">{selectedOrder.university}</p>
                  </div>
                </div>

                {selectedOrder.type === "writing" && (
                  <>
                    <div>
                      <p className="text-sm font-medium text-gray-500">志望理由书内容</p>
                      <p className="text-sm text-gray-900 mt-1 p-3 bg-gray-50 rounded max-h-40 overflow-y-auto">
                        {selectedOrder.essayContent}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">交付状态</label>
                      <select
                        value={deliveryStatus}
                        onChange={(e) => setDeliveryStatus(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                      >
                        <option value="">选择状态</option>
                        <option value="pending_payment">待付款</option>
                        <option value="pending_review">审批中</option>
                        <option value="approved">已通过</option>
                        <option value="in_progress">修改中</option>
                        <option value="delivered">已交付</option>
                      </select>
                    </div>
                  </>
                )}

                {selectedOrder.type === "interview" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Lark 会议链接</label>
                    <Input
                      value={larkMeetingUrl}
                      onChange={(e) => setLarkMeetingUrl(e.target.value)}
                      placeholder="输入 Lark 会议链接..."
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">管理员备注</label>
                  <Textarea
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                    placeholder="输入备注信息..."
                    rows={4}
                  />
                </div>

                <div className="flex gap-4">
                  <Button variant="outline" onClick={() => setSelectedOrder(null)}>
                    取消
                  </Button>
                  <Button
                    className="flex-grow bg-blue-600 hover:bg-blue-700"
                    onClick={handleUpdateOrder}
                    disabled={selectedOrder?.type === "writing" ? updateWritingMutation.isPending : updateInterviewMutation.isPending}
                  >
                    {(selectedOrder?.type === "writing" ? updateWritingMutation.isPending : updateInterviewMutation.isPending) ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        更新中...
                      </>
                    ) : (
                      "更新订单"
                    )}
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
