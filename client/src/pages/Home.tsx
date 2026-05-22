import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { BookOpen, Clock, Users, Target, Zap, CheckCircle2 } from "lucide-react";

const FEATURED_UNIVERSITIES = [
  { name: "东京大学", faculty: "工学部", difficulty: "难", year: 2026 },
  { name: "京都大学", faculty: "法学部", difficulty: "难", year: 2026 },
  { name: "大阪大学", faculty: "医学部", difficulty: "难", year: 2026 },
  { name: "东北大学", faculty: "理学部", difficulty: "中", year: 2026 },
];

const TIMELINE_MILESTONES = [
  { month: "1月", event: "EJU 考试", status: "进行中" },
  { month: "2月", event: "大学出愿开始", status: "即将开始" },
  { month: "3月", event: "入学考试", status: "即将开始" },
  { month: "4月", event: "合格发表", status: "待定" },
];

export default function Home() {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            赴日升学，从这里开始
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl">
            专为赴日留学生打造的一站式升学辅助平台。院校库、出愿时间表、志望理由书修改、面试辅导，一应俱全。
          </p>
          <div className="flex gap-4">
            <Link href="/universities">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                浏览院校库
              </Button>
            </Link>
            <Link href="/writing-service">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-blue-700">
                志望理由书修改
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-6 md:grid-cols-4">
            {[
              { icon: BookOpen, label: "院校库", value: "415所" },
              { icon: Target, label: "学部数据", value: "1410条" },
              { icon: Users, label: "活跃用户", value: "2000+" },
              { icon: CheckCircle2, label: "合格率", value: "92%" },
            ].map((stat, idx) => (
              <Card key={idx} className="p-6 text-center">
                <stat.icon className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">核心功能</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: "院校库",
                desc: "415所日本大学、1410条学部数据，支持多维度筛选",
                link: "/universities",
              },
              {
                icon: Clock,
                title: "出愿时间表",
                desc: "2026年度各院校出愿、考试、合格发表日期一览",
                link: "/application-timeline",
              },
              {
                icon: Target,
                title: "考试指南",
                desc: "EJU、JLPT 考试说明、日程、分数参考线",
                link: "/exam-guide",
              },
              {
                icon: CheckCircle2,
                title: "出愿清单",
                desc: "逐项核查出愿所需材料，确保万无一失",
                link: "/application-checklist",
              },
              {
                icon: Zap,
                title: "志望理由书修改",
                desc: "普通修改免费，加急修改¥5,000，专业团队把关",
                link: "/writing-service",
              },
              {
                icon: Users,
                title: "面试辅导",
                desc: "面试稿梳理 + 模拟面试，每校2次免费",
                link: "/interview-coaching",
              },
            ].map((feature, idx) => (
              <Link key={idx} href={feature.link}>
                <Card className="p-6 h-full hover:shadow-lg transition-shadow cursor-pointer">
                  <feature.icon className="h-8 w-8 text-blue-600 mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.desc}</p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Universities */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">热门院校</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {FEATURED_UNIVERSITIES.map((uni, idx) => (
              <Card key={idx} className="p-4">
                <p className="font-semibold text-gray-900">{uni.name}</p>
                <p className="text-sm text-gray-600 mt-1">{uni.faculty}</p>
                <div className="mt-3 flex items-center gap-2">
                  <Badge
                    variant="outline"
                    className={`text-xs ${
                      uni.difficulty === "难"
                        ? "bg-red-50 text-red-700 border-red-200"
                        : "bg-yellow-50 text-yellow-700 border-yellow-200"
                    }`}
                  >
                    难度：{uni.difficulty}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/universities">
              <Button variant="outline">查看全部院校</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">2026年度出愿时间轴</h2>
          <div className="space-y-4">
            {TIMELINE_MILESTONES.map((milestone, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-20 font-semibold text-blue-600 text-lg">{milestone.month}</div>
                <div className="flex-grow">
                  <Card className="p-4 flex items-center justify-between">
                    <span className="text-gray-900 font-medium">{milestone.event}</span>
                    <Badge
                      variant={
                        milestone.status === "进行中"
                          ? "default"
                          : milestone.status === "即将开始"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {milestone.status}
                    </Badge>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-50">
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">准备好开始了吗？</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            {isAuthenticated
              ? `欢迎回来，${user?.name}！继续你的升学之旅。`
              : "登录后即可使用志望理由书修改、面试辅导等付费服务。"}
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/universities">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                浏览院校库
              </Button>
            </Link>
            <Link href="/my-services">
              <Button size="lg" variant="outline">
                我的服务
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-4 mb-8">
            <div>
              <h3 className="text-white font-semibold mb-4">平台</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/universities"><span className="hover:text-white">院校库</span></Link></li>
                <li><Link href="/application-timeline"><span className="hover:text-white">出愿时间表</span></Link></li>
                <li><Link href="/exam-guide"><span className="hover:text-white">考试指南</span></Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">服务</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/writing-service"><span className="hover:text-white">志望理由书修改</span></Link></li>
                <li><Link href="/interview-coaching"><span className="hover:text-white">面试辅导</span></Link></li>
                <li><Link href="/my-services"><span className="hover:text-white">我的服务</span></Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">关于</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">关于我们</a></li>
                <li><a href="#" className="hover:text-white">联系方式</a></li>
                <li><a href="#" className="hover:text-white">隐私政策</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">联系</h3>
              <p className="text-sm">微信：xxx_service</p>
              <p className="text-sm">邮箱：support@example.com</p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2026 赴日升学OS. 版权所有。</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
