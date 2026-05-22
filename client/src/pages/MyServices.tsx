import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Loader2, FileText, Mic } from "lucide-react";

const statusLabels: Record<string, { label: string; color: string }> = {
  pending: { label: "待处理", color: "bg-yellow-100 text-yellow-800" },
  reviewing: { label: "审核中", color: "bg-blue-100 text-blue-800" },
  done: { label: "已完成", color: "bg-green-100 text-green-800" },
};

const deliveryStatusLabels: Record<string, string> = {
  pending_payment: "待付款",
  pending_review: "审批中",
  approved: "已通过",
  in_progress: "修改中",
  delivered: "已交付",
};

export default function MyServices() {
  const { user } = useAuth();
  const { data: writingOrders, isLoading: writingLoading } = trpc.writingService.getMyOrders.useQuery();
  const { data: interviewOrders, isLoading: interviewLoading } = trpc.interviewCoaching.getMyOrders.useQuery();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-3xl font-bold text-gray-900">我的服务</h1>
        <p className="mt-2 text-gray-600">查看你已提交的志望理由书修改和面试辅导订单</p>

        <Tabs defaultValue="writing" className="mt-8">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="writing">志望理由书修改</TabsTrigger>
            <TabsTrigger value="interview">面试辅导</TabsTrigger>
          </TabsList>

          {/* Writing Service Orders */}
          <TabsContent value="writing" className="space-y-6">
            {writingLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
              </div>
            ) : writingOrders && writingOrders.length > 0 ? (
              writingOrders.map((order) => (
                <Card key={order.id} className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-grow">
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-blue-600" />
                        <h3 className="text-lg font-semibold text-gray-900">
                          {order.university} - {order.faculty}
                        </h3>
                      </div>
                      <div className="mt-4 grid gap-4 md:grid-cols-2">
                        <div>
                          <p className="text-xs font-medium text-gray-500 uppercase">服务类型</p>
                          <p className="text-sm text-gray-900 mt-1">
                            {order.serviceType === "normal" ? "普通修改" : "加急修改"}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-500 uppercase">提交时间</p>
                          <p className="text-sm text-gray-900 mt-1">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="ml-4 flex flex-col items-end gap-2">
                      <Badge className={statusLabels[order.status]?.color}>
                        {statusLabels[order.status]?.label}
                      </Badge>
                      <Badge variant="outline">
                        {deliveryStatusLabels[order.deliveryStatus]}
                      </Badge>
                    </div>
                  </div>
                  {order.adminNotes && (
                    <div className="mt-4 p-3 bg-gray-50 rounded text-sm text-gray-700">
                      <p className="font-medium mb-1">管理员备注：</p>
                      <p>{order.adminNotes}</p>
                    </div>
                  )}
                </Card>
              ))
            ) : (
              <Card className="p-12 text-center">
                <p className="text-gray-600">你还没有提交过志望理由书修改申请</p>
              </Card>
            )}
          </TabsContent>

          {/* Interview Coaching Orders */}
          <TabsContent value="interview" className="space-y-6">
            {interviewLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
              </div>
            ) : interviewOrders && interviewOrders.length > 0 ? (
              interviewOrders.map((order) => (
                <Card key={order.id} className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-grow">
                      <div className="flex items-center gap-3">
                        <Mic className="h-5 w-5 text-green-600" />
                        <h3 className="text-lg font-semibold text-gray-900">
                          {order.university} - {order.faculty}
                        </h3>
                      </div>
                      <div className="mt-4 grid gap-4 md:grid-cols-3">
                        <div>
                          <p className="text-xs font-medium text-gray-500 uppercase">服务类型</p>
                          <p className="text-sm text-gray-900 mt-1">{order.serviceType}</p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-500 uppercase">面试方式</p>
                          <p className="text-sm text-gray-900 mt-1">
                            {order.interviewMode === "online" ? "线上" : "线下"}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-gray-500 uppercase">提交时间</p>
                          <p className="text-sm text-gray-900 mt-1">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="ml-4 flex flex-col items-end gap-2">
                      <Badge className={statusLabels[order.status]?.color}>
                        {statusLabels[order.status]?.label}
                      </Badge>
                    </div>
                  </div>
                  {order.larkMeetingUrl && (
                    <div className="mt-4 p-3 bg-green-50 rounded text-sm">
                      <p className="font-medium text-green-900 mb-1">Lark 会议链接：</p>
                      <a
                        href={order.larkMeetingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-green-600 hover:text-green-700 break-all"
                      >
                        {order.larkMeetingUrl}
                      </a>
                    </div>
                  )}
                  {order.adminNotes && (
                    <div className="mt-4 p-3 bg-gray-50 rounded text-sm text-gray-700">
                      <p className="font-medium mb-1">管理员备注：</p>
                      <p>{order.adminNotes}</p>
                    </div>
                  )}
                </Card>
              ))
            ) : (
              <Card className="p-12 text-center">
                <p className="text-gray-600">你还没有提交过面试辅导预约</p>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
