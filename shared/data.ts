/**
 * 共享数据常量
 * 包含院校类型、地区、难度等分类信息
 */

export const UNIVERSITY_TYPES = ["国立", "公立", "私立"] as const;
export const REGIONS = ["北海道", "东北", "关东", "中部", "关西", "中国", "四国", "九州"] as const;
export const ADMISSION_TIERS = ["顶尖", "高等级", "中位校", "保底校"] as const;

export const WRITING_SERVICE_PRICE = {
  normal: 0,
  urgent: 5000,
} as const;

export const FREE_LIMITS = {
  writing: 2,
  interview: 2,
} as const;

export const CHECKLIST_ITEMS = [
  { key: "passport", label: "护照" },
  { key: "visa", label: "签证" },
  { key: "transcript", label: "成绩单" },
  { key: "recommendation", label: "推荐信" },
  { key: "essay", label: "志望理由书" },
  { key: "health_certificate", label: "健康证明" },
  { key: "financial_proof", label: "资金证明" },
  { key: "language_certificate", label: "语言证书" },
] as const;

export const EJU_SUBJECTS = [
  { name: "日语", duration: 125, scoreRange: "0-400" },
  { name: "数学", duration: 80, scoreRange: "0-200" },
  { name: "综合科目", duration: 80, scoreRange: "0-200" },
] as const;

export const JLPT_LEVELS = [
  { level: "N1", description: "最高级别", vocabulary: "2500+", kanjiCount: "2136", passScore: "100/180", totalScore: "180" },
  { level: "N2", description: "高级", vocabulary: "1000-2500", kanjiCount: "1000", passScore: "90/180", totalScore: "180" },
  { level: "N3", description: "中级", vocabulary: "600-1000", kanjiCount: "600", passScore: "95/180", totalScore: "180" },
  { level: "N4", description: "初级", vocabulary: "300-600", kanjiCount: "300", passScore: "90/180", totalScore: "180" },
  { level: "N5", description: "最初级", vocabulary: "100-300", kanjiCount: "100", passScore: "80/180", totalScore: "180" },
] as const;
