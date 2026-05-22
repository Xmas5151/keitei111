import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EJU_SUBJECTS, JLPT_LEVELS } from "@shared/data";
import { BookOpen, Clock, Target } from "lucide-react";

export default function ExamGuide() {
  const [activeTab, setActiveTab] = useState("eju");

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="mx-auto max-w-4xl px-4">
        <h1 className="text-3xl font-bold text-gray-900">考试指南</h1>
        <p className="mt-2 text-gray-600">EJU 和 JLPT 考试详细信息</p>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-8">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="eju">EJU 考试</TabsTrigger>
            <TabsTrigger value="jlpt">JLPT 考试</TabsTrigger>
          </TabsList>

          {/* EJU Tab */}
          <TabsContent value="eju" className="space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">日本留学试验（EJU）</h2>
              <p className="text-gray-600 mb-6">
                EJU是日本国际教育协会（JASSO）为评估外国学生是否具备在日本的高等教育机构学习所需的日语能力和基础学术能力而实施的考试。
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">考试科目</h3>
                  <div className="grid gap-4 md:grid-cols-3">
                    {EJU_SUBJECTS.map((subject, idx) => (
                      <Card key={idx} className="p-4 bg-blue-50">
                        <h4 className="font-semibold text-gray-900">{subject.name}</h4>
                        <div className="mt-3 space-y-2 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>{subject.duration}分钟</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Target className="h-4 w-4" />
                            <span>{subject.scoreRange}分</span>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">2026年度考试日程</h3>
                  <div className="space-y-3">
                    <Card className="p-4">
                      <p className="font-semibold text-gray-900">第1回</p>
                      <p className="text-sm text-gray-600 mt-2">考试日期：2026年6月21日（周日）</p>
                      <p className="text-sm text-gray-600">报名期间：2026年2月16日 ~ 3月12日</p>
                    </Card>
                    <Card className="p-4">
                      <p className="font-semibold text-gray-900">第2回</p>
                      <p className="text-sm text-gray-600 mt-2">考试日期：2026年11月8日（周日）</p>
                      <p className="text-sm text-gray-600">报名期间：2026年7月6日 ~ 7月30日</p>
                    </Card>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">备考建议</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex gap-3">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>日语部分需要掌握日常用语和学术用语，建议达到 N2 以上水平</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>数学和综合科目需要高中水平的知识，建议提前复习</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>参加模拟考试，熟悉考试形式和时间管理</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* JLPT Tab */}
          <TabsContent value="jlpt" className="space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">日本语能力测试（JLPT）</h2>
              <p className="text-gray-600 mb-6">
                JLPT是由日本国际交流基金会和日本国际教育支援协会主办的日语能力考试，分为N1到N5五个等级。
              </p>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">等级说明</h3>
                  <div className="space-y-3">
                    {JLPT_LEVELS.map((level) => (
                      <Card key={level.level} className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-grow">
                            <h4 className="font-semibold text-gray-900">{level.level} - {level.description}</h4>
                            <div className="mt-3 grid gap-2 text-sm text-gray-600 md:grid-cols-3">
                              <div>
                                <p className="font-medium text-gray-700">词汇量</p>
                                <p>{level.vocabulary}</p>
                              </div>
                              <div>
                                <p className="font-medium text-gray-700">汉字数</p>
                                <p>{level.kanjiCount}</p>
                              </div>
                              <div>
                                <p className="font-medium text-gray-700">合格分数</p>
                                <p>{level.passScore}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">大学要求</h3>
                  <Card className="p-4 bg-green-50">
                    <p className="text-gray-700">
                      大多数日本大学要求国际学生至少达到 <span className="font-semibold">N2 水平</span>，
                      部分顶尖大学要求 <span className="font-semibold">N1 水平</span>。
                    </p>
                  </Card>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">考试日程</h3>
                  <Card className="p-4">
                    <p className="text-gray-600">
                      JLPT 每年举行两次（7月和12月），具体日期请查看官方网站。
                    </p>
                  </Card>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
