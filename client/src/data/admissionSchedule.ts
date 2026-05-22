// 出愿时间表数据 - 来源：2026年度学部文科学校升学信息一览
// 数据基准年度：2026年度（2025年出愿）
// 注意：2027年度募集要项尚未发布，以下日期为2026年度实绩，仅供参考

export type AdmissionTier = '顶尖' | '高等级' | '中位校' | '保底校';
export type UniversityType = '国立' | '公立' | '私立';
export type Region = '北海道' | '东北' | '关东' | '中部' | '关西' | '中国' | '四国' | '九州';

export interface FacultySchedule {
  faculty: string;
  dept: string;
  examDate: string;
  interviewDate: string;
  resultDate: string;
}

export interface AdmissionEvent {
  id: string;
  university: string;
  universityBase: string;
  type: UniversityType;
  region: Region;
  tier: AdmissionTier;
  applicationStartOnline: string;
  applicationEndOnline: string;
  applicationStartDoc: string;
  applicationEndDoc: string;
  faculties: FacultySchedule[];
  /** 募集要项 PDF 或官网链接，可选 */
  recruitmentUrl?: string;
  /** 募集要项年度标注，如 "2027年度" */
  recruitmentYear?: string;
}

export const admissionEvents: AdmissionEvent[] = [
  {
    "id": "早稻田大学",
    "university": "早稻田大学",
    "universityBase": "早稻田大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "recruitmentUrl": "https://www.waseda.jp/inst/admission/assets/uploads/2026/02/01_2027_gaikokugakusei_nyushiyoukou.pdf",
    "recruitmentYear": "2027年度",
    "applicationStartOnline": "2026-06-01",
    "applicationEndOnline": "2026-06-18",
    "applicationStartDoc": "2026-06-01",
    "applicationEndDoc": "2026-06-18",
    "faculties": [
      {
        "faculty": "政治経済学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2026-09-27",
        "resultDate": "2026-10-01"
      },
      {
        "faculty": "政治経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-09-27",
        "resultDate": "2026-10-01"
      },
      {
        "faculty": "政治経済学部",
        "dept": "国際政治経済学科",
        "examDate": "",
        "interviewDate": "2026-09-27",
        "resultDate": "2026-10-01"
      },
      {
        "faculty": "法学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-09-18",
        "resultDate": "2026-10-01"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科　教育学専攻　教育学専修",
        "examDate": "",
        "interviewDate": "2026-09-25",
        "resultDate": "2026-10-22"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科　教育学専攻　生涯教育学専修",
        "examDate": "",
        "interviewDate": "2026-09-25",
        "resultDate": "2026-10-22"
      },
      {
        "faculty": "教育学部",
        "dept": "英語英文学科",
        "examDate": "",
        "interviewDate": "2026-09-25",
        "resultDate": "2026-10-22"
      },
      {
        "faculty": "商学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-10-03",
        "resultDate": "2026-10-15"
      },
      {
        "faculty": "社会科学部",
        "dept": "社会科学科",
        "examDate": "",
        "interviewDate": "2026-09-18",
        "resultDate": "2026-10-09"
      },
      {
        "faculty": "文化構想学部",
        "dept": "文化構想学科",
        "examDate": "",
        "interviewDate": "2026-09-16",
        "resultDate": "2026-09-25"
      },
      {
        "faculty": "文学部",
        "dept": "文学科",
        "examDate": "",
        "interviewDate": "2026-09-16",
        "resultDate": "2026-09-25"
      },
      {
        "faculty": "人間科学部",
        "dept": "人間環境科学科",
        "examDate": "",
        "interviewDate": "2026-10-10",
        "resultDate": "2026-10-16"
      },
      {
        "faculty": "人間科学部",
        "dept": "健康福祉科学科",
        "examDate": "",
        "interviewDate": "2026-10-10",
        "resultDate": "2026-10-16"
      },
      {
        "faculty": "人間科学部",
        "dept": "人間情報科学科",
        "examDate": "",
        "interviewDate": "2026-10-10",
        "resultDate": "2026-10-16"
      },
      {
        "faculty": "スポーツ科学部",
        "dept": "スポーツ科学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      }
    ]
  },
  {
    "id": "明治大学_前期_",
    "university": "明治大学（前期）",
    "universityBase": "明治大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "recruitmentYear": "2027年度",
    "applicationStartOnline": "2026-08-25",
    "applicationEndOnline": "2026-09-01",
    "applicationStartDoc": "2026-08-25",
    "applicationEndDoc": "2026-09-01",
    "faculties": [
      {
        "faculty": "理工学部",
        "dept": "電気電子生命学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-12-05",
        "interviewDate": "2026-12-05",
        "resultDate": "2025-12-11"
      },
      {
        "faculty": "商学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2026-11-28",
        "resultDate": "2026-12-03"
      },
      {
        "faculty": "政治経済学部",
        "dept": "政治学科",
        "examDate": "2026-12-05",
        "interviewDate": "2026-12-05",
        "resultDate": "2026-12-11"
      },
      {
        "faculty": "政治経済学部",
        "dept": "経済学科",
        "examDate": "2026-12-05",
        "interviewDate": "2026-12-05",
        "resultDate": "2026-12-11"
      },
      {
        "faculty": "政治経済学部",
        "dept": "政策学科",
        "examDate": "2026-12-05",
        "interviewDate": "2026-12-05",
        "resultDate": "2026-12-11"
      },
      {
        "faculty": "文学部",
        "dept": "文学科",
        "examDate": "",
        "interviewDate": "2026-11-28",
        "resultDate": "2026-12-02"
      },
      {
        "faculty": "文学部",
        "dept": "史学地理学科",
        "examDate": "",
        "interviewDate": "2026-11-28",
        "resultDate": "2026-12-02"
      },
      {
        "faculty": "文学部",
        "dept": "心理社会学科",
        "examDate": "",
        "interviewDate": "2026-11-28",
        "resultDate": "2026-12-02"
      },
      {
        "faculty": "農学部",
        "dept": "食料環境政策学科",
        "examDate": "2026-11-28",
        "interviewDate": "2026-11-28",
        "resultDate": "2026-12-18"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-12-05",
        "resultDate": "2026-12-22"
      },
      {
        "faculty": "経営学部",
        "dept": "会計学科",
        "examDate": "",
        "interviewDate": "2026-12-05",
        "resultDate": "2026-12-22"
      },
      {
        "faculty": "経営学部",
        "dept": "公共経営学科",
        "examDate": "",
        "interviewDate": "2026-12-05",
        "resultDate": "2026-12-22"
      },
      {
        "faculty": "情報コミュニケーション学部",
        "dept": "情報コミュニケーション学科",
        "examDate": "2026-12-05",
        "interviewDate": "2026-12-05",
        "resultDate": "2025-12-15"
      },
      {
        "faculty": "国際日本学部",
        "dept": "国際日本学科",
        "examDate": "",
        "interviewDate": "2026-12-19",
        "resultDate": "2026-12-24"
      }
    ]
  },
  {
    "id": "明治大学_前期__国外在住者_",
    "university": "明治大学（前期）(国外在住者）",
    "universityBase": "明治大学(国外在住者）",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-08-27",
    "applicationEndOnline": "2025-09-03",
    "applicationStartDoc": "2025-08-27",
    "applicationEndDoc": "2025-09-03",
    "faculties": [
      {
        "faculty": "国際日本学部",
        "dept": "国際日本学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-12-23"
      }
    ]
  },
  {
    "id": "明治大学_后期__国外在住者_",
    "university": "明治大学（后期）(国外在住者）",
    "universityBase": "明治大学(国外在住者）",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-10-21",
    "applicationEndOnline": "2025-10-28",
    "applicationStartDoc": "2025-10-21",
    "applicationEndDoc": "2025-10-28",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-15"
      }
    ]
  },
  {
    "id": "上智大学",
    "university": "上智大学",
    "universityBase": "上智大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-07-23",
    "applicationEndOnline": "2025-08-05",
    "applicationStartDoc": "2025-07-23",
    "applicationEndDoc": "2025-08-06",
    "faculties": [
      {
        "faculty": "神学部",
        "dept": "神学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "文学部",
        "dept": "哲学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-27",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "文学部",
        "dept": "国文学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "文学部",
        "dept": "英文学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "文学部",
        "dept": "ドイツ文学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "文学部",
        "dept": "フランス文学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "文学部",
        "dept": "新聞学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-27",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "総合人間科学学部",
        "dept": "教育学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "総合人間科学学部",
        "dept": "心理学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "総合人間科学学部",
        "dept": "社会学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "総合人間科学学部",
        "dept": "社会福祉学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-27",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-27",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "法学部",
        "dept": "国際関係法学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-27",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "法学部",
        "dept": "地球環境法学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-27",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-27",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-27",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "英語学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "ドイツ語学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "フランス語学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "イスパニア語学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "ロシア語学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "ポルトガル語学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09"
      },
      {
        "faculty": "総合グローバル学部",
        "dept": "総合グローバル学科",
        "examDate": "2025-09-20",
        "interviewDate": "2025-09-20",
        "resultDate": "2025-10-09"
      }
    ]
  },
  {
    "id": "立教大学_纯文书型_",
    "university": "立教大学（纯文书型）",
    "universityBase": "立教大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "2025-11-01",
    "applicationEndOnline": "2025-11-10",
    "applicationStartDoc": "2025-11-01",
    "applicationEndDoc": "2025-11-13",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "キリスト教学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "文学部",
        "dept": "文学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "文学部",
        "dept": "教育学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "経済学部",
        "dept": "经济学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "経済学部",
        "dept": "会計ファイナンス学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "経済学部",
        "dept": "経済政策学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "社会学部",
        "dept": "現代文化学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "社会学部",
        "dept": "メデイア社会学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "法学部",
        "dept": "国際ビジネス法学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "観光学部",
        "dept": "観光学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "観光学部",
        "dept": "交流文化学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "コミュニティ福祉学部",
        "dept": "福祉学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "コミュニティ福祉学部",
        "dept": "コミュニティ政策学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "経営学部",
        "dept": "国際経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "現代心理学部",
        "dept": "心理学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "現代心理学部",
        "dept": "映像身体学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "スポーツウェルネス",
        "dept": "スポーツウェルネス学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "異文化コミュニケーション学部",
        "dept": "異文化コミュニケーション学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-19"
      }
    ]
  },
  {
    "id": "立教大学_校内考型_",
    "university": "立教大学（校内考型）",
    "universityBase": "立教大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "2025-09-26",
    "applicationEndOnline": "2025-10-03",
    "applicationStartDoc": "2025-09-26",
    "applicationEndDoc": "2025-10-06",
    "faculties": [
      {
        "faculty": "異文化コミュニケーション学部",
        "dept": "異文化コミュニケーション学科",
        "examDate": "2025-11-15",
        "interviewDate": "2025-11-15",
        "resultDate": "2026-12-08"
      }
    ]
  },
  {
    "id": "关西大学_前期_",
    "university": "关西大学（前期）",
    "universityBase": "关西大学",
    "type": "私立",
    "region": "关西",
    "tier": "高等级",
    "applicationStartOnline": "2025-09-01",
    "applicationEndOnline": "2025-09-08",
    "applicationStartDoc": "2025-09-01",
    "applicationEndDoc": "2025-09-08",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法学政治学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "文学部",
        "dept": "総合人文学科",
        "examDate": "",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "総合情報学部",
        "dept": "総合情報学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-01"
      }
    ]
  },
  {
    "id": "关西大学_后期_",
    "university": "关西大学（后期）",
    "universityBase": "关西大学",
    "type": "私立",
    "region": "关西",
    "tier": "高等级",
    "applicationStartOnline": "2025-11-18",
    "applicationEndOnline": "2025-11-25",
    "applicationStartDoc": "2025-11-18",
    "applicationEndDoc": "2025-11-25",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "政策創造学部",
        "dept": "政策学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "文学部",
        "dept": "総合人文学科",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "商学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "人間健康学部",
        "dept": "人間健康学科",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16"
      }
    ]
  },
  {
    "id": "关西学院大学_前期_",
    "university": "关西学院大学（前期）",
    "universityBase": "关西学院大学",
    "type": "私立",
    "region": "关西",
    "tier": "高等级",
    "applicationStartOnline": "2025-08-22",
    "applicationEndOnline": "2025-08-29",
    "applicationStartDoc": "2025-08-22",
    "applicationEndDoc": "2025-08-29",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "文化歴史学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14"
      },
      {
        "faculty": "文学部",
        "dept": "総合心理学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14"
      },
      {
        "faculty": "文学部",
        "dept": "文学言語学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14"
      },
      {
        "faculty": "経済学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14"
      },
      {
        "faculty": "商学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14"
      },
      {
        "faculty": "人間福祉学部",
        "dept": "社会福祉学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14"
      },
      {
        "faculty": "人間福祉学部",
        "dept": "社会企業学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14"
      },
      {
        "faculty": "人間福祉学部",
        "dept": "人間科学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科幼児教育コース",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科初等教育コース",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科教育科学コース",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14"
      },
      {
        "faculty": "総合政策学部",
        "dept": "総合政策学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14"
      },
      {
        "faculty": "総合政策学部",
        "dept": "メデイア情报学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14"
      },
      {
        "faculty": "総合政策学部",
        "dept": "都市政策学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14"
      },
      {
        "faculty": "総合政策学部",
        "dept": "国際政策学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-14"
      }
    ]
  },
  {
    "id": "关西学院大学_后期_",
    "university": "关西学院大学（后期）",
    "universityBase": "关西学院大学",
    "type": "私立",
    "region": "关西",
    "tier": "高等级",
    "applicationStartOnline": "2025-11-17",
    "applicationEndOnline": "2025-11-25",
    "applicationStartDoc": "2025-11-17",
    "applicationEndDoc": "2025-11-25",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2026-01-17",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2026-01-17",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2026-01-17",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "総合政策学部",
        "dept": "総合政策学科",
        "examDate": "",
        "interviewDate": "2026-01-17",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "総合政策学部",
        "dept": "メデイア情報学科",
        "examDate": "",
        "interviewDate": "2026-01-17",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "総合政策学部",
        "dept": "都市政策学科",
        "examDate": "",
        "interviewDate": "2026-01-17",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "総合政策学部",
        "dept": "国際政策学科",
        "examDate": "",
        "interviewDate": "2026-01-17",
        "resultDate": "2026-01-23"
      }
    ]
  },
  {
    "id": "同志社大学_前期_",
    "university": "同志社大学（前期）",
    "universityBase": "同志社大学",
    "type": "私立",
    "region": "关西",
    "tier": "高等级",
    "applicationStartOnline": "2025-08-19",
    "applicationEndOnline": "2025-08-29",
    "applicationStartDoc": "2025-08-19",
    "applicationEndDoc": "2025-08-29",
    "faculties": [
      {
        "faculty": "神学部",
        "dept": "神学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "文学部",
        "dept": "英文学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "文学部",
        "dept": "哲学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "文学部",
        "dept": "美学芸術学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "文学部",
        "dept": "文化史学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "文学部",
        "dept": "国文学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "社会学部",
        "dept": "社会福祉学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "社会学部",
        "dept": "メデイア学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "社会学部",
        "dept": "産業関係学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "社会学部",
        "dept": "教育文化学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "商学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "政策学部",
        "dept": "政策学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "文化情報学部",
        "dept": "文化情報学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "スポーツ健康科学部",
        "dept": "スポーツ健康科学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "グローバルコミュニケーション学部",
        "dept": "グローバルコミュニケーション学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "グローバル地域文化学部",
        "dept": "ヨーロッパコース",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "グローバル地域文化学部",
        "dept": "アジア・太平洋コース",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24"
      },
      {
        "faculty": "グローバル地域文化学部",
        "dept": "アメリカコース",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-24"
      }
    ]
  },
  {
    "id": "同志社大学_后期_",
    "university": "同志社大学（后期）",
    "universityBase": "同志社大学",
    "type": "私立",
    "region": "关西",
    "tier": "高等级",
    "applicationStartOnline": "2025-10-31",
    "applicationEndOnline": "2025-11-11",
    "applicationStartDoc": "2025-10-31",
    "applicationEndDoc": "2025-11-11",
    "faculties": [
      {
        "faculty": "神学部",
        "dept": "神学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "英文学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "哲学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "美学芸術学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "文化史学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "国文学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "社会学部",
        "dept": "社会福祉学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "社会学部",
        "dept": "メデイア学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "社会学部",
        "dept": "産業関係学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "社会学部",
        "dept": "教育文化学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "商学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "政策学部",
        "dept": "政策学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文化情报学部",
        "dept": "文化情報学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "スポーツ健康科学部",
        "dept": "スポーツ健康科学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "グローバルコミュニケーション学部",
        "dept": "グローバルコミュニケーション学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "グローバル地域文化学部",
        "dept": "ヨーロッパコース",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "グローバル地域文化学部",
        "dept": "アジア・太平洋コース",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "グローバル地域文化学部",
        "dept": "アメリカコース",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      }
    ]
  },
  {
    "id": "立命馆大学_前期_",
    "university": "立命馆大学（前期）",
    "universityBase": "立命馆大学",
    "type": "私立",
    "region": "关西",
    "tier": "高等级",
    "applicationStartOnline": "2025-08-20",
    "applicationEndOnline": "2025-08-29",
    "applicationStartDoc": "2025-08-20",
    "applicationEndDoc": "2025-08-29",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "産業社会学部",
        "dept": "現代社会専攻",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "産業社会学部",
        "dept": "メディア社会専攻",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "産業社会学部",
        "dept": "スポーツ社会専攻",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "産業社会学部",
        "dept": "人間福祉専攻",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際関係学専攻",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "文学部",
        "dept": "人間研究学域",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学研究学域",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "文学部",
        "dept": "日本史研究学域",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "文学部",
        "dept": "東アジア研究学域",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "文学部",
        "dept": "国際文化学域",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "文学部",
        "dept": "地域研究学域",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "文学部",
        "dept": "国際コミュニケーション学域",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "文学部",
        "dept": "言語コミュニケーション学域",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "経営学部",
        "dept": "国際経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "政策科学学部",
        "dept": "政策科学専攻",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "総合心理学部",
        "dept": "総合心理学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "映像学部",
        "dept": "映像学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "経済学部",
        "dept": "国際専攻",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "経済学部",
        "dept": "経済专攻",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "スポーツ健康科学学部",
        "dept": "スポーツ健康科学学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-20"
      },
      {
        "faculty": "食マネジメント学部",
        "dept": "食マネジメント学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-20"
      }
    ]
  },
  {
    "id": "立命馆大学_后期_",
    "university": "立命馆大学（后期）",
    "universityBase": "立命馆大学",
    "type": "私立",
    "region": "关西",
    "tier": "高等级",
    "applicationStartOnline": "2025-11-10",
    "applicationEndOnline": "2025-11-17",
    "applicationStartDoc": "2025-11-10",
    "applicationEndDoc": "2025-10-17",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "産業社会学部",
        "dept": "現代社会専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "産業社会学部",
        "dept": "メディア社会専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "産業社会学部",
        "dept": "スポーツ社会専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "産業社会学部",
        "dept": "人間福祉専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際関係学専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "文学部",
        "dept": "人間研究学域",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学研究学域",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "文学部",
        "dept": "日本史研究学域",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "文学部",
        "dept": "東アジア研究学域",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "文学部",
        "dept": "国際文化学域",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "文学部",
        "dept": "地域研究学域",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "文学部",
        "dept": "国際コミュニケーション学域",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "文学部",
        "dept": "言語コミュニケーション学域",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "経営学部",
        "dept": "国際経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "政策科学学部",
        "dept": "政策科学专攻",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "総合心理学部",
        "dept": "総合心理学科",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "映像学部",
        "dept": "映像学科",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "経済学部",
        "dept": "国際専攻",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "経済学部",
        "dept": "経済专攻",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "スポーツ健康科学学部",
        "dept": "スポーツ健康科学学科",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-21"
      },
      {
        "faculty": "食マネジメント学部",
        "dept": "食マネジメント学科",
        "examDate": "",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-21"
      }
    ]
  },
  {
    "id": "日本大学_前期_",
    "university": "日本大学（前期）",
    "universityBase": "日本大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-07-18",
    "applicationEndOnline": "2025-09-26",
    "applicationStartDoc": "2025-07-18",
    "applicationEndDoc": "2025-09-26",
    "faculties": [
      {
        "faculty": "法学部（前期）",
        "dept": "法律学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-10"
      },
      {
        "faculty": "法学部（前期）",
        "dept": "政治経済学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-10"
      },
      {
        "faculty": "法学部（前期）",
        "dept": "新聞学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-10"
      },
      {
        "faculty": "法学部（前期）",
        "dept": "経営法学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-10"
      },
      {
        "faculty": "法学部（前期）",
        "dept": "公共政策学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-10"
      },
      {
        "faculty": "文理学部（前期）",
        "dept": "哲学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文理学部（前期）",
        "dept": "史学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文理学部（前期）",
        "dept": "国文学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文理学部（前期）",
        "dept": "中国语中国文化学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文理学部（前期）",
        "dept": "英文学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文理学部（前期）",
        "dept": "ドイツ文学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文理学部（前期）",
        "dept": "社会学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文理学部（前期）",
        "dept": "社会福祉学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文理学部（前期）",
        "dept": "教育学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文理学部",
        "dept": "体育学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文理学部（前期）",
        "dept": "心理学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-04"
      },
      {
        "faculty": "経済学部",
        "dept": "産業経営学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-04"
      },
      {
        "faculty": "経済学部",
        "dept": "金融公共経済学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-04"
      },
      {
        "faculty": "経済学部（无校内考）",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-04"
      },
      {
        "faculty": "経済学部（无校内考）",
        "dept": "産業経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-04"
      },
      {
        "faculty": "経済学部（无校内考）",
        "dept": "金融公共経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-04"
      },
      {
        "faculty": "商学部（前期）",
        "dept": "商業学科",
        "examDate": "",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-15"
      },
      {
        "faculty": "商学部（前期）",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-15"
      },
      {
        "faculty": "商学部（前期）",
        "dept": "会計学科",
        "examDate": "",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-15"
      },
      {
        "faculty": "国際関係学部（前期）",
        "dept": "国際総合政策学科",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "国際関係学部（前期）",
        "dept": "国际教养学科",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "スポーツ科学部",
        "dept": "競技スポーツ学科",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "生物資源科学部",
        "dept": "食品ビジネス学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-21"
      },
      {
        "faculty": "生物資源科学部",
        "dept": "国際共生学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-21"
      }
    ]
  },
  {
    "id": "日本大学_後期_",
    "university": "日本大学（後期）",
    "universityBase": "日本大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-27",
    "applicationEndOnline": "2026-01-30",
    "applicationStartDoc": "2025-09-27",
    "applicationEndDoc": "2026-01-30",
    "faculties": [
      {
        "faculty": "法学部（後期）",
        "dept": "法律学科",
        "examDate": "2026-02-28",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-12"
      },
      {
        "faculty": "法学部（後期）",
        "dept": "政治経済学科",
        "examDate": "2026-02-28",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-12"
      },
      {
        "faculty": "法学部（後期）",
        "dept": "新聞学科",
        "examDate": "2026-02-28",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-12"
      },
      {
        "faculty": "法学部（後期）",
        "dept": "経営法学科",
        "examDate": "2026-02-28",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-12"
      },
      {
        "faculty": "法学部（後期）",
        "dept": "公共政策学科",
        "examDate": "2026-02-28",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-12"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "哲学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "史学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "国文学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "中国语中国文化学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "英文学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "ドイツ文学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "社会福祉学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "教育学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "体育学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24"
      },
      {
        "faculty": "文理学部（後期）",
        "dept": "心理学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-24"
      },
      {
        "faculty": "商学部（後期）",
        "dept": "商業学科",
        "examDate": "",
        "interviewDate": "2026-02-16",
        "resultDate": "2026-03-02"
      },
      {
        "faculty": "商学部（後期）",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-02-16",
        "resultDate": "2026-03-02"
      },
      {
        "faculty": "商学部（後期）",
        "dept": "会計学科",
        "examDate": "",
        "interviewDate": "2026-02-16",
        "resultDate": "2026-03-02"
      },
      {
        "faculty": "国際関係学部（後期）",
        "dept": "国際総合政策学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "国際関係学部（後期）",
        "dept": "国際教養学科",
        "examDate": "",
        "interviewDate": "2026-02-13",
        "resultDate": "2026-02-27"
      }
    ]
  },
  {
    "id": "京都产业大学_前期_",
    "university": "京都产业大学（前期）",
    "universityBase": "京都产业大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-01",
    "applicationEndOnline": "2025-09-08",
    "applicationStartDoc": "2025-09-01",
    "applicationEndDoc": "2025-09-08",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "经营学部",
        "dept": "マネジメント学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "法学部",
        "dept": "法政策学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "外国語学部",
        "dept": "英語学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "外国語学部",
        "dept": "ヨーロッパ 言語学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "外国語学部",
        "dept": "アジア言语学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "現代社会学部",
        "dept": "現代社会学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "現代社会学部",
        "dept": "健康スポーツ社会学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "国際关系学部",
        "dept": "国際关系学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "文化学部",
        "dept": "京都文化学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "文化学部",
        "dept": "文化構想学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "文化学部",
        "dept": "文化観光学科",
        "examDate": "2025-10-18",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01"
      }
    ]
  },
  {
    "id": "京都产业大学_后期_",
    "university": "京都产业大学（后期）",
    "universityBase": "京都产业大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-05",
    "applicationEndOnline": "2025-12-15",
    "applicationStartDoc": "2025-12-05",
    "applicationEndDoc": "2025-12-15",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "经营学部",
        "dept": "マネジメント学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "法学部",
        "dept": "法政策学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "外国語学部",
        "dept": "英语学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "外国語学部",
        "dept": "ヨーロッパ 言語学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "外国語学部",
        "dept": "アジア言語学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "現代社会学部",
        "dept": "現代社会学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "現代社会学部",
        "dept": "健康スポーツ社会学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "国際关系学部",
        "dept": "国際关系学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "文化学部",
        "dept": "京都文化学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "文化学部",
        "dept": "文化構想学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "文化学部",
        "dept": "文化観光学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-16"
      }
    ]
  },
  {
    "id": "甲南大学_前期_",
    "university": "甲南大学（前期）",
    "universityBase": "甲南大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-12",
    "applicationEndOnline": "2025-09-18",
    "applicationStartDoc": "2025-09-12",
    "applicationEndDoc": "2025-09-18",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "日本語日本文学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "文学部",
        "dept": "英語英米文学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "文学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "文学部",
        "dept": "人間科学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "文学部",
        "dept": "歴史文化学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "マネジメント創造学部",
        "dept": "マネジメント創造学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10"
      }
    ]
  },
  {
    "id": "甲南大学_后期_",
    "university": "甲南大学（后期）",
    "universityBase": "甲南大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-18",
    "applicationEndOnline": "2026-01-07",
    "applicationStartDoc": "2025-12-18",
    "applicationEndDoc": "2026-01-07",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-02-15",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "2026-02-15",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-02-15",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "マネジメント創造学部",
        "dept": "マネジメント創造学科",
        "examDate": "",
        "interviewDate": "2026-02-15",
        "resultDate": "2026-02-27"
      }
    ]
  },
  {
    "id": "青山学院大学",
    "university": "青山学院大学",
    "universityBase": "青山学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2025-09-08",
    "applicationEndDoc": "2025-09-12",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "英米文学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17"
      },
      {
        "faculty": "文学部",
        "dept": "フランス文学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17"
      },
      {
        "faculty": "文学部",
        "dept": "比較芸術学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17"
      },
      {
        "faculty": "教育人間科学部",
        "dept": "教育学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17"
      },
      {
        "faculty": "教育人間科学部",
        "dept": "心理学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17"
      },
      {
        "faculty": "経済学部",
        "dept": "現代経済デザイン学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17"
      },
      {
        "faculty": "法学部",
        "dept": "ヒューマンライン学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2025-10-25",
        "interviewDate": "",
        "resultDate": "2025-11-17"
      },
      {
        "faculty": "経営学部",
        "dept": "マーケティング学科",
        "examDate": "2025-10-25",
        "interviewDate": "",
        "resultDate": "2025-11-17"
      },
      {
        "faculty": "国際政治経済学部",
        "dept": "国際政治学科",
        "examDate": "",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17"
      },
      {
        "faculty": "国際政治経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17"
      },
      {
        "faculty": "国際政治経済学部",
        "dept": "国際コミュニケイション学科",
        "examDate": "",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17"
      },
      {
        "faculty": "総合文化政策学部",
        "dept": "総合文化政策学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17"
      },
      {
        "faculty": "社会情報学部",
        "dept": "社会情報学科",
        "examDate": "",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-11-17"
      }
    ]
  },
  {
    "id": "法政大学_前期_",
    "university": "法政大学（前期）",
    "universityBase": "法政大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "2025-09-09",
    "applicationEndOnline": "2025-09-19",
    "applicationStartDoc": "2025-09-09",
    "applicationEndDoc": "2025-09-19",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "法学部",
        "dept": "国際政治学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "文学部",
        "dept": "哲学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "文学部",
        "dept": "英文学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "文学部",
        "dept": "地理学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "文学部",
        "dept": "心理学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "経営学部",
        "dept": "経営戦略学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "経営学部",
        "dept": "市場経営学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "国際文化学部",
        "dept": "国際文化学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "人間環境学部",
        "dept": "人間環境学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "キャリアデザイン学部",
        "dept": "キャリアデザイン学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "経済学部",
        "dept": "現代ビジネス学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "社会学部",
        "dept": "社会政策科学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "社会学部",
        "dept": "メディア社会学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "現代福祉学部",
        "dept": "福祉コミュニティ学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "現代福祉学部",
        "dept": "臨床心理学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "スポーツ健康学部",
        "dept": "スポーツ健康学科",
        "examDate": "",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-16"
      }
    ]
  },
  {
    "id": "法政大学_后期_",
    "university": "法政大学（后期）",
    "universityBase": "法政大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "2025-11-04",
    "applicationEndOnline": "2025-11-14",
    "applicationStartDoc": "2025-11-04",
    "applicationEndDoc": "2025-11-14",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "法学部",
        "dept": "国際政治学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "経営学部",
        "dept": "経営戦略学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "経営学部",
        "dept": "市場経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "経済学部",
        "dept": "現代ビジネス学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "社会学部",
        "dept": "社会政策科学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "社会学部",
        "dept": "メディア社会学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "人間環境学部",
        "dept": "人間環境学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "キャリアデザイン学部",
        "dept": "キャリアデザイン学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      }
    ]
  },
  {
    "id": "神奈川大学",
    "university": "神奈川大学",
    "universityBase": "神奈川大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-26",
    "applicationEndOnline": "2025-12-04",
    "applicationStartDoc": "2025-12-01",
    "applicationEndDoc": "2025-12-04",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30"
      },
      {
        "faculty": "法学部",
        "dept": "自治行政学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科（現代経済専攻）",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30"
      },
      {
        "faculty": "経済学部",
        "dept": "現代ビジネス学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30"
      },
      {
        "faculty": "経営学部",
        "dept": "国際経営学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30"
      },
      {
        "faculty": "外国語学部",
        "dept": "英語英文学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30"
      },
      {
        "faculty": "外国語学部",
        "dept": "スペイン語学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30"
      },
      {
        "faculty": "国際日本学部",
        "dept": "国際文化交流学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30"
      },
      {
        "faculty": "国際日本学部",
        "dept": "日本文化学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30"
      },
      {
        "faculty": "国際日本学部",
        "dept": "歴史民俗学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30"
      },
      {
        "faculty": "人間科学部",
        "dept": "人間科学科",
        "examDate": "2026-01-25",
        "interviewDate": "2026-01-25",
        "resultDate": "2026-01-30"
      }
    ]
  },
  {
    "id": "东京都市大学",
    "university": "东京都市大学",
    "universityBase": "东京都市大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-07",
    "applicationEndOnline": "2025-10-14",
    "applicationStartDoc": "2025-10-07",
    "applicationEndDoc": "2025-10-14",
    "faculties": [
      {
        "faculty": "環境学部",
        "dept": "環境創生学科",
        "examDate": "",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "環境学部",
        "dept": "環境経営システム学科",
        "examDate": "",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "メディア情報学部",
        "dept": "社会メディア学科",
        "examDate": "",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "メディア情報学部",
        "dept": "情報システム学科",
        "examDate": "",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "デザイン・データ科学部",
        "dept": "デザイン・データ科学科",
        "examDate": "",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-16"
      },
      {
        "faculty": "都市生活学部",
        "dept": "都市生活学科",
        "examDate": "",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-16"
      }
    ]
  },
  {
    "id": "庆应义塾大学",
    "university": "庆应义塾大学",
    "universityBase": "庆应义塾大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-10-15",
    "applicationEndOnline": "2025-10-29",
    "applicationStartDoc": "2025-10-15",
    "applicationEndDoc": "2025-10-30",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-14",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "経済学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "商学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "総合政策学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-21",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "環境情報学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-21",
        "resultDate": "2026-01-23"
      }
    ]
  },
  {
    "id": "近畿大学_前期_",
    "university": "近畿大学（前期）",
    "universityBase": "近畿大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "2025-08-25",
    "applicationEndOnline": "2025-08-28",
    "applicationStartDoc": "2025-08-25",
    "applicationEndDoc": "2025-08-28",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07"
      },
      {
        "faculty": "法学部",
        "dept": "政策法学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07"
      },
      {
        "faculty": "経済学部",
        "dept": "総合経済政策学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07"
      },
      {
        "faculty": "文芸学部",
        "dept": "文学科日本文学专攻",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07"
      },
      {
        "faculty": "文芸学部",
        "dept": "文学科英语英美文学专攻",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07"
      },
      {
        "faculty": "文芸学部",
        "dept": "芸術学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07"
      },
      {
        "faculty": "文芸学部",
        "dept": "文化デザイン学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07"
      },
      {
        "faculty": "文芸学部",
        "dept": "文化・歴史学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07"
      },
      {
        "faculty": "経営学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07"
      },
      {
        "faculty": "経営学部",
        "dept": "会計学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07"
      },
      {
        "faculty": "経営学部",
        "dept": "キャリア・マネジメント学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07"
      },
      {
        "faculty": "総合社会学部",
        "dept": "総合社会",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07"
      },
      {
        "faculty": "産業理工学部",
        "dept": "経営ビジネス学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-11-07"
      }
    ]
  },
  {
    "id": "近畿大学_后期_",
    "university": "近畿大学（后期）",
    "universityBase": "近畿大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-08",
    "applicationEndOnline": "2026-01-15",
    "applicationStartDoc": "2026-01-08",
    "applicationEndDoc": "2026-01-15",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "法学部",
        "dept": "政策法学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "経済学部",
        "dept": "総合経済政策学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "文芸学部",
        "dept": "文学科日本文学专攻",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "文芸学部",
        "dept": "文学科英语英美文学专攻",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "文芸学部",
        "dept": "芸術学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "文芸学部",
        "dept": "文化デザイン学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "文芸学部",
        "dept": "文化・歴史学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "経営学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "経営学部",
        "dept": "会計学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "経営学部",
        "dept": "キャリア・マネジメント学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "総合社会学部",
        "dept": "総合社会",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "産業理工学部",
        "dept": "経営ビジネス学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-03-10"
      }
    ]
  },
  {
    "id": "中央大学",
    "university": "中央大学",
    "universityBase": "中央大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "2025-10-27",
    "applicationEndOnline": "2025-10-31",
    "applicationStartDoc": "2025-10-27",
    "applicationEndDoc": "2025-10-31",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2026-01-14",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "法学部",
        "dept": "国際企業関係法学科",
        "examDate": "",
        "interviewDate": "2026-01-14",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2026-01-14",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "文学部",
        "dept": "国文学専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "文学部",
        "dept": "英語文学文化専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "文学部",
        "dept": "ドイツ語文学文化専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "文学部",
        "dept": "フランス語文学文化専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "文学部",
        "dept": "日本史学専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "文学部",
        "dept": "東洋史学専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "文学部",
        "dept": "西洋史学専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "文学部",
        "dept": "哲学専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "文学部",
        "dept": "社会学専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "文学部",
        "dept": "社会情報学専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "文学部",
        "dept": "教育学専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "文学部",
        "dept": "心理学専攻",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "文学部",
        "dept": "まなびのパスポートプログラム",
        "examDate": "",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "総合政策学部",
        "dept": "政策科学科",
        "examDate": "2026-01-16",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "総合政策学部",
        "dept": "国際政策文化学科",
        "examDate": "2026-01-16",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      }
    ]
  },
  {
    "id": "中央大学_A方式_",
    "university": "中央大学（A方式）",
    "universityBase": "中央大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "2025-11-13",
    "applicationEndOnline": "2025-11-19",
    "applicationStartDoc": "2025-11-13",
    "applicationEndDoc": "2025-11-19",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2026-01-15",
        "interviewDate": "2026-01-15",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "経済学部",
        "dept": "経済情報システム学科",
        "examDate": "2026-01-15",
        "interviewDate": "2026-01-15",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "2026-01-15",
        "interviewDate": "2026-01-15",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "経済学部",
        "dept": "公共·環境経済学科",
        "examDate": "2026-01-15",
        "interviewDate": "2026-01-15",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "商学部",
        "dept": "経営学科フレックスコース",
        "examDate": "2026-01-16",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "商学部",
        "dept": "会計学科フレックスコース",
        "examDate": "2026-01-16",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "商学部",
        "dept": "国際マーケティング学科フレックスコース",
        "examDate": "2026-01-16",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "商学部",
        "dept": "金融学科フレックスコース",
        "examDate": "2026-01-16",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "国際経営学部",
        "dept": "国際経営学科",
        "examDate": "2026-01-16",
        "interviewDate": "2026-01-16",
        "resultDate": "2026-01-27"
      }
    ]
  },
  {
    "id": "中央大学_B方式_",
    "university": "中央大学（B方式）",
    "universityBase": "中央大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "2025-11-13",
    "applicationEndOnline": "2025-11-19",
    "applicationStartDoc": "2025-11-13",
    "applicationEndDoc": "2025-11-19",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科フレックスコース",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "商学部",
        "dept": "会計学科フレックスコース",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "商学部",
        "dept": "国際マーケティング学科フレックスコース",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "商学部",
        "dept": "金融学科フレックスコース",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "経済学部",
        "dept": "経済情報システム学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      },
      {
        "faculty": "経済学部",
        "dept": "公共·環境経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-27"
      }
    ]
  },
  {
    "id": "学习院大学",
    "university": "学习院大学",
    "universityBase": "学习院大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "2025-07-28",
    "applicationEndOnline": "2025-08-06",
    "applicationStartDoc": "2025-08-04",
    "applicationEndDoc": "2025-08-06",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "文学部",
        "dept": "哲学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "文学部",
        "dept": "日本語日本文学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10"
      }
    ]
  },
  {
    "id": "东海大学_前期_",
    "university": "东海大学（前期）",
    "universityBase": "东海大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-01",
    "applicationEndOnline": "2025-09-09",
    "applicationStartDoc": "2025-09-01",
    "applicationEndDoc": "2025-09-11",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "文明学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科日本史専攻",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科西洋史専攻",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科考古学専攻",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "文学部",
        "dept": "英語文化コミュニケーション学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "文化社会学部",
        "dept": "アジア学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "文化社会学部",
        "dept": "ヨーロッパ・アメリカ学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "文化社会学部",
        "dept": "北欧学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "文化社会学部",
        "dept": "文芸創作学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "文化社会学部",
        "dept": "広報メディア学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "文化社会学部",
        "dept": "心理・社会学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "教養学部",
        "dept": "人間環境学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "教養学部",
        "dept": "芸術学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "児童教育学部",
        "dept": "児童教育学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "体育学部",
        "dept": "体育学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "体育学部",
        "dept": "競技スポーツ学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "体育学部",
        "dept": "武道学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "体育学部",
        "dept": "生涯スポーツ学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "体育学部",
        "dept": "スポーツ・レジャーマネジメント学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "健康学部",
        "dept": "健康マネジメント学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "政治経済学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "政治経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "観光学部",
        "dept": "観光学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "人文学部",
        "dept": "人文学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "文理融合学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "文理融合学部",
        "dept": "地域社会学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "国際文化学部",
        "dept": "地域創造学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      },
      {
        "faculty": "国際文化学部",
        "dept": "国際コミュニケーション学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-15"
      }
    ]
  },
  {
    "id": "武藏野大学_1期_",
    "university": "武藏野大学（1期）",
    "universityBase": "武藏野大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-08-27",
    "applicationEndOnline": "2025-09-05",
    "applicationStartDoc": "2025-08-27",
    "applicationEndDoc": "2025-09-05",
    "faculties": [
      {
        "faculty": "グローバル学部",
        "dept": "グローバルコミュニケイション学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "グローバル学部",
        "dept": "日本語コミュニケイション学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "グローバル学部",
        "dept": "グローバルビジネス学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学文化学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "経営学部",
        "dept": "会計ガバナンス学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "アントレプレナーシップ学部",
        "dept": "アントレプレナーシップ学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "人間科学部",
        "dept": "人間科学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "人間科学部",
        "dept": "社会福祉学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "ウェルビーイング学部",
        "dept": "ウェルビーイング学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-10"
      }
    ]
  },
  {
    "id": "武藏野大学_3期_",
    "university": "武藏野大学（3期）",
    "universityBase": "武藏野大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-14",
    "applicationEndOnline": "2026-01-23",
    "applicationStartDoc": "2026-01-14",
    "applicationEndDoc": "2026-01-23",
    "faculties": [
      {
        "faculty": "グローバル学部",
        "dept": "グローバルコミュニケイション学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28"
      },
      {
        "faculty": "グローバル学部",
        "dept": "日本語コミュニケイション学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28"
      },
      {
        "faculty": "グローバル学部",
        "dept": "グローバルビジネス学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学文化学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28"
      },
      {
        "faculty": "経営学部",
        "dept": "会計ガバナンス学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28"
      },
      {
        "faculty": "アントレプレナーシップ学部",
        "dept": "アントレプレナーシップ学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28"
      },
      {
        "faculty": "人間科学部",
        "dept": "人間科学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28"
      },
      {
        "faculty": "人間科学部",
        "dept": "社会福祉学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28"
      },
      {
        "faculty": "ウェルビーイング学部",
        "dept": "ウェルビーイング学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-28"
      }
    ]
  },
  {
    "id": "武藏野大学_2期_",
    "university": "武藏野大学（2期）",
    "universityBase": "武藏野大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-14",
    "applicationEndOnline": "2025-10-23",
    "applicationStartDoc": "2025-10-14",
    "applicationEndDoc": "2025-10-23",
    "faculties": [
      {
        "faculty": "グローバル学部",
        "dept": "グローバルコミュニケイション学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-11-23"
      },
      {
        "faculty": "グローバル学部",
        "dept": "日本語コミュニケイション学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-11-23"
      },
      {
        "faculty": "グローバル学部",
        "dept": "グローバルビジネス学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-11-23"
      }
    ]
  },
  {
    "id": "东海大学_后期_",
    "university": "东海大学（后期）",
    "universityBase": "东海大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-22",
    "applicationEndOnline": "2026-01-06",
    "applicationStartDoc": "2025-12-22",
    "applicationEndDoc": "2026-01-08",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "文明学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科日本史専攻",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科西洋史専攻",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科考古学専攻",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "文学部",
        "dept": "英語文化コミュニケーション学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "文化社会学部",
        "dept": "アジア学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "文化社会学部",
        "dept": "ヨーロッパ・アメリカ学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "文化社会学部",
        "dept": "北欧学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "文化社会学部",
        "dept": "文芸創作学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "文化社会学部",
        "dept": "広報メディア学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "文化社会学部",
        "dept": "心理・社会学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "教養学部",
        "dept": "人間環境学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "教養学部",
        "dept": "芸術学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "児童教育学部",
        "dept": "児童教育学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "体育学部",
        "dept": "体育学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "体育学部",
        "dept": "競技スポーツ学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "体育学部",
        "dept": "武道学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "体育学部",
        "dept": "生涯スポーツ学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "体育学部",
        "dept": "スポーツ・レジャーマネジメント学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "健康学部",
        "dept": "健康マネジメント学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "政治経済学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "政治経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "観光学部",
        "dept": "観光学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "人文学部",
        "dept": "人文学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "文理融合学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "文理融合学部",
        "dept": "地域社会学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "国際文化学部",
        "dept": "地域創造学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      },
      {
        "faculty": "国際文化学部",
        "dept": "国際コミュニケーション学科",
        "examDate": "",
        "interviewDate": "2026-02-05",
        "resultDate": "2026-02-09"
      }
    ]
  },
  {
    "id": "筑波大学_前期_",
    "university": "筑波大学（前期）",
    "universityBase": "筑波大学",
    "type": "公立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "2025-09-12",
    "applicationEndOnline": "2025-10-02",
    "applicationStartDoc": "2025-10-03",
    "applicationEndDoc": "2025-10-09",
    "faculties": [
      {
        "faculty": "人文・文化学群",
        "dept": "人文学類",
        "examDate": "2025-10-27",
        "interviewDate": "2025-10-27",
        "resultDate": "2025-12-10"
      },
      {
        "faculty": "人文・文化学群",
        "dept": "比較文化学類",
        "examDate": "2025-10-27",
        "interviewDate": "2025-10-27",
        "resultDate": "2025-12-10"
      },
      {
        "faculty": "生命環境学群",
        "dept": "生物資源学類",
        "examDate": "2025-10-27",
        "interviewDate": "2025-10-27",
        "resultDate": "2025-10-31"
      }
    ]
  },
  {
    "id": "筑波大学_后期_",
    "university": "筑波大学（后期）",
    "universityBase": "筑波大学",
    "type": "公立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "2026-01-05",
    "applicationEndOnline": "2026-01-13",
    "applicationStartDoc": "2026-01-14",
    "applicationEndDoc": "2026-01-20",
    "faculties": [
      {
        "faculty": "人間学群",
        "dept": "教育学類",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-08"
      },
      {
        "faculty": "人間学群",
        "dept": "心理学類",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-08"
      },
      {
        "faculty": "人間学群",
        "dept": "障害科学類",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-08"
      }
    ]
  },
  {
    "id": "国士馆大学_前期_",
    "university": "国士馆大学（前期）",
    "universityBase": "国士馆大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2025-09-20",
    "applicationEndOnline": "2025-09-28",
    "applicationStartDoc": "2025-09-20",
    "applicationEndDoc": "2025-09-28",
    "faculties": [
      {
        "faculty": "政経学部",
        "dept": "政治行政学科",
        "examDate": "2025-11-21",
        "interviewDate": "2025-11-21",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "2025-11-21",
        "interviewDate": "2025-11-21",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "体育学部",
        "dept": "体育学科",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "体育学部",
        "dept": "武道学科",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "体育学部",
        "dept": "こどもスポーツ教育学科",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "法学部",
        "dept": "現代ビジネス法学科",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文学部",
        "dept": "教育学科中等教育課程（教育学コース）",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文学部",
        "dept": "教育学科初等教育課程（初等教育コース）",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文学部",
        "dept": "史学地理学科考古日本史学コース",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文学部",
        "dept": "史学地理学科地理環境コース",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文学部",
        "dept": "文学科日本文学文化コース",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "21世紀アジア学部",
        "dept": "21世紀アジア学科",
        "examDate": "2025-11-20",
        "interviewDate": "2025-11-20",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2025-11-21",
        "interviewDate": "2025-11-21",
        "resultDate": "2025-12-01"
      }
    ]
  },
  {
    "id": "国士馆大学_后期_",
    "university": "国士馆大学（后期）",
    "universityBase": "国士馆大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2025-12-02",
    "applicationEndOnline": "2025-12-09",
    "applicationStartDoc": "2025-12-02",
    "applicationEndDoc": "2025-12-09",
    "faculties": [
      {
        "faculty": "政経学部",
        "dept": "政治行政学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "体育学部",
        "dept": "体育学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "体育学部",
        "dept": "武道学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "体育学部",
        "dept": "こどもスポーツ教育学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-02-02",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "法学部",
        "dept": "現代ビジネス法学科",
        "examDate": "2026-02-02",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "文学部",
        "dept": "教育学科中等教育課程（教育学コース）",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "文学部",
        "dept": "教育学科初等教育課程（初等教育コース）",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "文学部",
        "dept": "史学地理学科考古日本史学コース",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "文学部",
        "dept": "史学地理学科地理環境コース",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "文学部",
        "dept": "文学科日本文学文化コース",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "21世紀アジア学部",
        "dept": "21世紀アジア学科",
        "examDate": "2026-01-31",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2026-01-31",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12"
      }
    ]
  },
  {
    "id": "驹泽大学",
    "university": "驹泽大学",
    "universityBase": "驹泽大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-06",
    "applicationEndOnline": "2025-10-10",
    "applicationStartDoc": "2025-11-17",
    "applicationEndDoc": "2025-11-27",
    "faculties": [
      {
        "faculty": "仏教学部",
        "dept": "",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "国文学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "英米文学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "地理学科 地域文化研究専攻",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "地理学科 地域環境研究専攻",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科 日本史学専攻",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科 外国史学専攻",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科 考古学専攻",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "社会学科 社会学専攻",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "社会学科 社会福祉学専攻",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "心理学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "経済学部",
        "dept": "商学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "経済学部",
        "dept": "現代応用経済学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "経営学部",
        "dept": "市場戦略学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "グローバル・メディア・スタディーズ学部",
        "dept": "グローバル・メディア学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-23"
      }
    ]
  },
  {
    "id": "东京国际大学",
    "university": "东京国际大学",
    "universityBase": "东京国际大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-23",
    "applicationEndOnline": "2025-10-30",
    "applicationStartDoc": "2025-10-23",
    "applicationEndDoc": "2025-10-30",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "マーケティング学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "商学部",
        "dept": "データサイエンス コース／グローバル データサイエンス コース",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科 現代経済専攻",
        "examDate": "",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科 ビジネスエコノ ミクス専攻",
        "examDate": "",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "言語コミ ュニケー ション",
        "dept": "英語コミュニ ケーション学科",
        "examDate": "",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "言語コミ ュニケー ション",
        "dept": "グローバルビジネス コース",
        "examDate": "",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "国際関係",
        "dept": "国際関係学科",
        "examDate": "",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "国際関係",
        "dept": "国際メディア学科",
        "examDate": "",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "人間社会",
        "dept": "福祉心理学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "人間社会",
        "dept": "人間スポーツ学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "人間社会",
        "dept": "スポーツ科学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01"
      }
    ]
  },
  {
    "id": "目白大学_后期_",
    "university": "目白大学（后期）",
    "universityBase": "目白大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2026-01-06",
    "applicationEndOnline": "2026-01-09",
    "applicationStartDoc": "2026-01-06",
    "applicationEndDoc": "2026-01-09",
    "faculties": [
      {
        "faculty": "心理学部",
        "dept": "心理カウンセリング学科",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "人間学部",
        "dept": "児童教育学科",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "社会学部",
        "dept": "社会情報学科",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12"
      }
    ]
  },
  {
    "id": "目白大学_前期_",
    "university": "目白大学（前期）",
    "universityBase": "目白大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2025-10-20",
    "applicationEndOnline": "2025-10-24",
    "applicationStartDoc": "2025-10-20",
    "applicationEndDoc": "2025-10-24",
    "faculties": [
      {
        "faculty": "外国語学部",
        "dept": "日本語・日本語教育学科",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-01"
      }
    ]
  },
  {
    "id": "目白大学_后期_目白大学_后期_",
    "university": "目白大学（后期）目白大学（后期）",
    "universityBase": "目白大学目白大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-06",
    "applicationEndOnline": "2026-01-09",
    "applicationStartDoc": "2026-01-06",
    "applicationEndDoc": "2026-01-09",
    "faculties": [
      {
        "faculty": "社会学部",
        "dept": "地域社会学科",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "メディア学部",
        "dept": "メディア学科",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "外国語学部",
        "dept": "韓国語学科",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "外国語学部",
        "dept": "日本語・日本語教育学科",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-12"
      }
    ]
  },
  {
    "id": "东洋大学_前期_",
    "university": "东洋大学（前期）",
    "universityBase": "东洋大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-01",
    "applicationEndOnline": "2025-09-03",
    "applicationStartDoc": "2025-09-01",
    "applicationEndDoc": "2025-09-03",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "哲学",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "文学部",
        "dept": "東洋思想文化",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学文化",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "文学部",
        "dept": "英米文学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "文学部",
        "dept": "教育学科（人間発達）",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "文学部",
        "dept": "国際文化コミュニケーション",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "経済学部",
        "dept": "総合政策学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "法学部",
        "dept": "企業法学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "社会学部",
        "dept": "国際社会学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "社会学部",
        "dept": "メディアコミュニケーション",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "社会学部",
        "dept": "社会心理",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "国際学部",
        "dept": "国際地域",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "国際観光学部",
        "dept": "国際観光",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "福祉社会デザイン学部",
        "dept": "社会福祉",
        "examDate": "2025-10-19",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-10-27"
      }
    ]
  },
  {
    "id": "东洋大学_10月11月实施_",
    "university": "东洋大学（10月11月实施）",
    "universityBase": "东洋大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-01",
    "applicationEndOnline": "2025-09-03",
    "applicationStartDoc": "2025-09-01",
    "applicationEndDoc": "2025-09-03",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2025-10-19",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "経営学部",
        "dept": "マーケティング",
        "examDate": "2025-10-19",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "経営学部",
        "dept": "会計ファイナンス",
        "examDate": "2025-10-19",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-01"
      }
    ]
  },
  {
    "id": "东洋大学_后期_",
    "university": "东洋大学（后期）",
    "universityBase": "东洋大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-24",
    "applicationEndOnline": "2025-10-28",
    "applicationStartDoc": "2025-10-24",
    "applicationEndDoc": "2025-10-28",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "哲学",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "文学部",
        "dept": "東洋思想文化",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学文化",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "文学部",
        "dept": "英米文学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "文学部",
        "dept": "教育学科（人間発達）",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "文学部",
        "dept": "国際文化コミュニケーション",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "経営学部",
        "dept": "会計ファイナス",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "法学部",
        "dept": "企業法学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "社会学部",
        "dept": "国際社会学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "社会学部",
        "dept": "メディアコミュニケーション",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "社会学部",
        "dept": "社会心理",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "国際学部",
        "dept": "国際地域",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "国際観光学部",
        "dept": "国際観光",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "福祉社会デザイン学部",
        "dept": "社会福祉",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2026-01-09"
      }
    ]
  },
  {
    "id": "明治学院大学_A私费_",
    "university": "明治学院大学（A私费）",
    "universityBase": "明治学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-18",
    "applicationEndOnline": "2025-09-26",
    "applicationStartDoc": "2025-09-19",
    "applicationEndDoc": "2025-09-26",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "芸術学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経営学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14"
      },
      {
        "faculty": "社会学部",
        "dept": "社会福祉学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14"
      },
      {
        "faculty": "法学部",
        "dept": "消費情報環境法学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14"
      },
      {
        "faculty": "法学部",
        "dept": "グローバル法学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2026-01-14"
      }
    ]
  },
  {
    "id": "明治学院大学_B私费4月入学_",
    "university": "明治学院大学（B私费4月入学）",
    "universityBase": "明治学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2025-09-15",
    "applicationEndDoc": "2025-09-19",
    "faculties": [
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-12-05"
      }
    ]
  },
  {
    "id": "明治学院大学_B私费9月入学_",
    "university": "明治学院大学（B私费9月入学）",
    "universityBase": "明治学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2026-03-09",
    "applicationEndDoc": "2026-03-18",
    "faculties": [
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2026-04-11",
        "resultDate": "2026-04-21"
      }
    ]
  },
  {
    "id": "东京工科大学",
    "university": "东京工科大学",
    "universityBase": "东京工科大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2025-09-29",
    "applicationEndDoc": "2025-10-03",
    "faculties": [
      {
        "faculty": "メディア学部",
        "dept": "メディア学科",
        "examDate": "",
        "interviewDate": "2025-11-29",
        "resultDate": "2025-12-08"
      },
      {
        "faculty": "デザイン学部",
        "dept": "デザイン学科",
        "examDate": "",
        "interviewDate": "2025-11-29",
        "resultDate": "2025-12-08"
      }
    ]
  },
  {
    "id": "琦玉工业大学",
    "university": "琦玉工业大学",
    "universityBase": "琦玉工业大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-01",
    "applicationEndOnline": "2025-11-05",
    "applicationStartDoc": "2025-10-01",
    "applicationEndDoc": "2025-11-07",
    "faculties": [
      {
        "faculty": "人間社会学部",
        "dept": "IT経営専攻",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "人間社会学部",
        "dept": "メディアデザイン専攻",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "人間社会学部",
        "dept": "ビジネス心理専攻",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "人間社会学部",
        "dept": "臨床心理専攻",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      }
    ]
  },
  {
    "id": "大东文化大学_前期_",
    "university": "大东文化大学（前期）",
    "universityBase": "大东文化大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-27",
    "applicationEndOnline": "2025-11-07",
    "applicationStartDoc": "2025-10-27",
    "applicationEndDoc": "2025-11-07",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "日本文学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "文学部",
        "dept": "中国文学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "文学部",
        "dept": "英米文学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "文学部",
        "dept": "教育学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "文学部",
        "dept": "歴史文化学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "経済学部",
        "dept": "社会経済学科Ａ",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "経済学部",
        "dept": "社会経済学科Ｂ",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "経済学部",
        "dept": "現代経済学科Ａ",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "経済学部",
        "dept": "現代経済学科Ｂ",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "外国語学部",
        "dept": "英語学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "外国語学部",
        "dept": "日本語学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際関係学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際文化学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "スポーツ・ 健康科学部",
        "dept": "スポーツ科学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "スポーツ・ 健康科学部",
        "dept": "健康科学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      }
    ]
  },
  {
    "id": "大东文化大学_后期_",
    "university": "大东文化大学（后期）",
    "universityBase": "大东文化大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-22",
    "applicationEndOnline": "2026-01-16",
    "applicationStartDoc": "2025-12-22",
    "applicationEndDoc": "2026-01-16",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "日本文学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "文学部",
        "dept": "中国文学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "文学部",
        "dept": "英米文学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "文学部",
        "dept": "教育学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "文学部",
        "dept": "歴史文化学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "経済学部",
        "dept": "社会経済学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "経済学部",
        "dept": "現代経済学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "外国語学部",
        "dept": "英語学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "外国語学部",
        "dept": "日本語学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際関係学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際文化学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "スポーツ・ 健康科学部",
        "dept": "スポーツ科学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "スポーツ・ 健康科学部",
        "dept": "健康科学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "2026-02-01",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-10"
      }
    ]
  },
  {
    "id": "大东文化大学_渡日前入试_",
    "university": "大东文化大学（渡日前入试）",
    "universityBase": "大东文化大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-27",
    "applicationEndOnline": "2025-11-07",
    "applicationStartDoc": "2025-10-27",
    "applicationEndDoc": "2025-11-07",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "中国文学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "文学部",
        "dept": "英米文学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "経済学部",
        "dept": "社会経済学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "経済学部",
        "dept": "現代経済学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "外国語学部",
        "dept": "英語学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "外国語学部",
        "dept": "日本語学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際関係学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際文化学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-03"
      }
    ]
  },
  {
    "id": "帝京大学_1期A方式_",
    "university": "帝京大学（1期A方式）",
    "universityBase": "帝京大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2025-10-08",
    "applicationEndOnline": "2025-10-16",
    "applicationStartDoc": "2025-10-08",
    "applicationEndDoc": "2025-10-16",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "経済学部",
        "dept": "地域経済学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "経済学部",
        "dept": "観光経営学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文学部",
        "dept": "日本文化学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文学部",
        "dept": "社会学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文学部",
        "dept": "心理学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "外国語学部",
        "dept": "国際日本学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "教育学部",
        "dept": "教育文化学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      }
    ]
  },
  {
    "id": "帝京大学_1期B方式_",
    "university": "帝京大学（1期B方式）",
    "universityBase": "帝京大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2025-10-08",
    "applicationEndOnline": "2025-10-16",
    "applicationStartDoc": "2025-10-08",
    "applicationEndDoc": "2025-10-16",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "経済学部",
        "dept": "地域経済学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "経済学部",
        "dept": "観光経営学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文学部",
        "dept": "日本文化学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "文学部",
        "dept": "心理学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "外国語学部",
        "dept": "国際日本学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "教育学部",
        "dept": "教育文化学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      }
    ]
  },
  {
    "id": "帝京大学_2期A方式_",
    "university": "帝京大学（2期A方式）",
    "universityBase": "帝京大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2026-01-06",
    "applicationEndOnline": "2026-01-13",
    "applicationStartDoc": "2026-01-06",
    "applicationEndDoc": "2026-01-13",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "経済学部",
        "dept": "地域経済学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "経済学部",
        "dept": "観光経営学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "文学部",
        "dept": "日本文化学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "文学部",
        "dept": "社会学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "文学部",
        "dept": "心理学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "外国語学部",
        "dept": "国際日本学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "教育学部",
        "dept": "教育文化学科",
        "examDate": "2026-02-22",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      }
    ]
  },
  {
    "id": "帝京大学_2期B方式_",
    "university": "帝京大学（2期B方式）",
    "universityBase": "帝京大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2026-01-06",
    "applicationEndOnline": "2026-01-13",
    "applicationStartDoc": "2026-01-06",
    "applicationEndDoc": "2026-01-13",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "経済学部",
        "dept": "地域経済学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "経済学部",
        "dept": "観光経営学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "文学部",
        "dept": "日本文化学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "文学部",
        "dept": "史学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "文学部",
        "dept": "社会学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "文学部",
        "dept": "心理学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "外国語学部",
        "dept": "国際日本学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "教育学部",
        "dept": "教育文化学科",
        "examDate": "",
        "interviewDate": "2026-02-22",
        "resultDate": "2026-02-27"
      }
    ]
  },
  {
    "id": "拓殖大学_自己推荐第一回_",
    "university": "拓殖大学（自己推荐第一回）",
    "universityBase": "拓殖大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2025-09-10",
    "applicationEndOnline": "2025-09-16",
    "applicationStartDoc": "2025-09-10",
    "applicationEndDoc": "2025-09-16",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "商学部",
        "dept": "国際ビジネス学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "政経学部",
        "dept": "法律政治学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "政経学部",
        "dept": "社会安全学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "外国語学部",
        "dept": "国際日本語学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      }
    ]
  },
  {
    "id": "拓殖大学_自己推荐第二回_",
    "university": "拓殖大学（自己推荐第二回）",
    "universityBase": "拓殖大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2026-01-13",
    "applicationEndOnline": "2026-01-19",
    "applicationStartDoc": "2026-01-13",
    "applicationEndDoc": "2026-01-19",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "商学部",
        "dept": "国際ビジネス学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "政経学部",
        "dept": "法律政治学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "政経学部",
        "dept": "社会安全学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "外国語学部",
        "dept": "国際日本語学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      }
    ]
  },
  {
    "id": "拓殖大学_A方式第一回_",
    "university": "拓殖大学（A方式第一回）",
    "universityBase": "拓殖大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2025-09-10",
    "applicationEndOnline": "2025-09-16",
    "applicationStartDoc": "2025-09-10",
    "applicationEndDoc": "2025-09-16",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "商学部",
        "dept": "国際ビジネス学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "商学部",
        "dept": "会計学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "政経学部",
        "dept": "法律政治学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "政経学部",
        "dept": "社会安全学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "外国語学部",
        "dept": "英米語学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "外国語学部",
        "dept": "スペイン語学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "外国語学部",
        "dept": "国際日本語学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      }
    ]
  },
  {
    "id": "拓殖大学_A方式第二回_",
    "university": "拓殖大学（A方式第二回）",
    "universityBase": "拓殖大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2026-01-13",
    "applicationEndOnline": "2026-01-17",
    "applicationStartDoc": "2026-01-13",
    "applicationEndDoc": "2026-01-17",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "商学部",
        "dept": "国際ビジネス学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "商学部",
        "dept": "会計学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "政経学部",
        "dept": "法律政治学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "政経学部",
        "dept": "社会安全学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "外国語学部",
        "dept": "英米語学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "外国語学部",
        "dept": "スペイン語学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "外国語学部",
        "dept": "国際日本語学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      }
    ]
  },
  {
    "id": "拓殖大学_B方式第一回_",
    "university": "拓殖大学（B方式第一回）",
    "universityBase": "拓殖大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2025-09-10",
    "applicationEndOnline": "2025-09-16",
    "applicationStartDoc": "2025-09-10",
    "applicationEndDoc": "2025-09-16",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "商学部",
        "dept": "国際ビジネス学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "政経学部",
        "dept": "法律政治学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "政経学部",
        "dept": "社会安全学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "外国語学部",
        "dept": "英米語学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "外国語学部",
        "dept": "スペイン語学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "2025-10-05",
        "interviewDate": "2025-10-05",
        "resultDate": "2025-10-11"
      }
    ]
  },
  {
    "id": "拓殖大学_B方式第二回_",
    "university": "拓殖大学（B方式第二回）",
    "universityBase": "拓殖大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2026-01-13",
    "applicationEndOnline": "2026-01-17",
    "applicationStartDoc": "2026-01-13",
    "applicationEndDoc": "2026-01-17",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "商学部",
        "dept": "国際ビジネス学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "政経学部",
        "dept": "法律政治学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "政経学部",
        "dept": "社会安全学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "外国語学部",
        "dept": "英米語学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "外国語学部",
        "dept": "スペイン語学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "国際学部",
        "dept": "国際学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      }
    ]
  },
  {
    "id": "拓殖大学_C方式第一回_",
    "university": "拓殖大学（C方式第一回）",
    "universityBase": "拓殖大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2025-10-30",
    "applicationEndOnline": "2025-11-04",
    "applicationStartDoc": "2025-10-30",
    "applicationEndDoc": "2025-11-04",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-02"
      },
      {
        "faculty": "商学部",
        "dept": "国際ビジネス学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-02"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "2025-11-23",
        "interviewDate": "2025-11-23",
        "resultDate": "2025-12-02"
      }
    ]
  },
  {
    "id": "拓殖大学_C方式第二回_",
    "university": "拓殖大学（C方式第二回）",
    "universityBase": "拓殖大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2026-01-13",
    "applicationEndOnline": "2026-01-17",
    "applicationStartDoc": "2026-01-13",
    "applicationEndDoc": "2026-01-17",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "商学部",
        "dept": "国際ビジネス学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "政経学部",
        "dept": "経済学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      }
    ]
  },
  {
    "id": "亚细亚大学_A方式_",
    "university": "亚细亚大学（A方式）",
    "universityBase": "亚细亚大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-03",
    "applicationEndOnline": "2025-09-12",
    "applicationStartDoc": "2025-09-03",
    "applicationEndDoc": "2025-09-12",
    "faculties": [
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-11-25"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-11-25"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-11-25"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際関係学科",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-11-25"
      },
      {
        "faculty": "国際関係学部",
        "dept": "多文化コミュニケーション学科",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-11-25"
      },
      {
        "faculty": "社会学部",
        "dept": "現代社会学科",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-11-25"
      }
    ]
  },
  {
    "id": "亚细亚大学_B方式_",
    "university": "亚细亚大学（B方式）",
    "universityBase": "亚细亚大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-05",
    "applicationEndOnline": "2025-11-12",
    "applicationStartDoc": "2025-11-05",
    "applicationEndDoc": "2025-11-12",
    "faculties": [
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際関係学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "国際関係学部",
        "dept": "多文化コミュニケーション学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "社会学部",
        "dept": "現代社会学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-19"
      },
      {
        "faculty": "経営学部",
        "dept": "ホスピタリティ・マネジメント学科",
        "examDate": "2026-01-11",
        "interviewDate": "2026-01-11",
        "resultDate": "2026-01-19"
      }
    ]
  },
  {
    "id": "亚细亚大学_C方式_",
    "university": "亚细亚大学（C方式）",
    "universityBase": "亚细亚大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-03",
    "applicationEndOnline": "2025-09-12",
    "applicationStartDoc": "2025-09-03",
    "applicationEndDoc": "2025-09-12",
    "faculties": [
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "国際関係学部",
        "dept": "国際関係学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "国際関係学部",
        "dept": "多文化コミュニケーション学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-27"
      },
      {
        "faculty": "社会学部",
        "dept": "現代社会学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-27"
      }
    ]
  },
  {
    "id": "龙谷大学_前期_",
    "university": "龙谷大学（前期）",
    "universityBase": "龙谷大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-26",
    "applicationEndOnline": "2025-10-03",
    "applicationStartDoc": "2025-09-26",
    "applicationEndDoc": "2025-10-03",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "真宗学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "文学部",
        "dept": "仏教学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "文学部",
        "dept": "哲学科哲学専攻",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "文学部",
        "dept": "哲学科教育学専攻",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科日本史学専攻",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科東洋史学専攻",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科仏教史学専攻",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科文化遺産学専攻",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "文学部",
        "dept": "日本語日本文学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "文学部",
        "dept": "英語英米文学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "経済学部",
        "dept": "現代経済学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "経営学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "政策学部",
        "dept": "政策学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "国際学部",
        "dept": "国際文化学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "国際学部",
        "dept": "グローバルスタディーズ学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "社会学部",
        "dept": "総合社会学科現代社会領域",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "社会学部",
        "dept": "総合社会学科文化・メディア領域",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "社会学部",
        "dept": "総合社会学科健康・スポーツ社会領域",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "社会学部",
        "dept": "総合社会学科現代福祉領域",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      },
      {
        "faculty": "農学部",
        "dept": "食料農業システム学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-15"
      }
    ]
  },
  {
    "id": "龙谷大学_后期_",
    "university": "龙谷大学（后期）",
    "universityBase": "龙谷大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-08",
    "applicationEndOnline": "2025-12-12",
    "applicationStartDoc": "2025-12-08",
    "applicationEndDoc": "2025-12-12",
    "faculties": [
      {
        "faculty": "農学部",
        "dept": "食料農業システム学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "文学部",
        "dept": "真宗学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "文学部",
        "dept": "仏教学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "文学部",
        "dept": "哲学科哲学専攻",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "文学部",
        "dept": "哲学科教育学専攻",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科日本史学専攻",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科東洋史学専攻",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科仏教史学専攻",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科文化遺産学専攻",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "文学部",
        "dept": "日本語日本文学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "文学部",
        "dept": "英語英米文学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "政策学部",
        "dept": "政策学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "社会学部",
        "dept": "総合社会学科現代社会領域",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "社会学部",
        "dept": "総合社会学科文化・メディア領域",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "社会学部",
        "dept": "総合社会学科健康・スポーツ社会領域",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "社会学部",
        "dept": "総合社会学科現代福祉領域",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      }
    ]
  },
  {
    "id": "明海大学A日程",
    "university": "明海大学A日程",
    "universityBase": "明海大学A日程",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-01",
    "applicationEndOnline": "2025-10-10",
    "applicationStartDoc": "2025-10-01",
    "applicationEndDoc": "2025-10-10",
    "faculties": [
      {
        "faculty": "外国語学部",
        "dept": "日本語学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-13"
      },
      {
        "faculty": "外国語学部",
        "dept": "英米語学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-13"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-13"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-13"
      },
      {
        "faculty": "不動産学部",
        "dept": "不動産学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-13"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム学部",
        "dept": "ホスピタリティ・ツーリズム（観光）学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-13"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム学部",
        "dept": "ホスピタリティ・ツーリズム（経営情報）学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-13"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム学部",
        "dept": "部ホスピタリティ・ツーリズム学科グローバル・マネジメント専攻",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-13"
      }
    ]
  },
  {
    "id": "明海大学A日程_渡日前_",
    "university": "明海大学A日程（渡日前）",
    "universityBase": "明海大学A日程",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-01",
    "applicationEndOnline": "2025-10-10",
    "applicationStartDoc": "2025-10-01",
    "applicationEndDoc": "2025-10-10",
    "faculties": [
      {
        "faculty": "外国語学部",
        "dept": "日本語学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-13"
      }
    ]
  },
  {
    "id": "明海大学A日程_渡日前__",
    "university": "明海大学A日程（渡日前））",
    "universityBase": "明海大学A日程）",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-01",
    "applicationEndOnline": "2025-10-10",
    "applicationStartDoc": "2025-10-01",
    "applicationEndDoc": "2025-10-10",
    "faculties": [
      {
        "faculty": "外国語学部",
        "dept": "英米語学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-13"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-13"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-13"
      },
      {
        "faculty": "不動産学部",
        "dept": "不動産学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-13"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム学部",
        "dept": "ホスピタリティ・ツーリズム（観光）学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-13"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム学部",
        "dept": "ホスピタリティ・ツーリズム（経営情報）学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-11-13"
      }
    ]
  },
  {
    "id": "明海大学B日程",
    "university": "明海大学B日程",
    "universityBase": "明海大学B日程",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-31",
    "applicationEndOnline": "2026-02-09",
    "applicationStartDoc": "2026-01-31",
    "applicationEndDoc": "2026-02-09",
    "faculties": [
      {
        "faculty": "外国語学部",
        "dept": "日本語学科",
        "examDate": "",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "外国語学部",
        "dept": "英米語学科",
        "examDate": "",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "不動産学部",
        "dept": "不動産学科",
        "examDate": "",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム学部",
        "dept": "ホスピタリティ・ツーリズム（観光）学科",
        "examDate": "",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム学部",
        "dept": "ホスピタリティ・ツーリズム（経営情報）学科",
        "examDate": "",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム学部",
        "dept": "部ホスピタリティ・ツーリズム学科グローバル・マネジメント専攻",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06"
      }
    ]
  },
  {
    "id": "二松学舍大学",
    "university": "二松学舍大学",
    "universityBase": "二松学舍大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-17",
    "applicationEndOnline": "2025-11-28",
    "applicationStartDoc": "2025-11-17",
    "applicationEndDoc": "2025-11-28",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "国文学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2025-12-22"
      },
      {
        "faculty": "文学部",
        "dept": "中国文学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2025-12-22"
      },
      {
        "faculty": "文学部",
        "dept": "都市文化デザイン学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2025-12-22"
      },
      {
        "faculty": "文学部",
        "dept": "歴史文化学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2025-12-22"
      },
      {
        "faculty": "国際政治経済学部（秋季試験）",
        "dept": "国際政治経済学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2025-12-22"
      },
      {
        "faculty": "国際政治経済学部（秋季試験）",
        "dept": "国際経営学科",
        "examDate": "2025-12-14",
        "interviewDate": "2025-12-14",
        "resultDate": "2025-12-22"
      },
      {
        "faculty": "国際政治経済学部（春季試験）",
        "dept": "国際政治経済学科",
        "examDate": "2026-02-20",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-03-02"
      },
      {
        "faculty": "国際政治経済学部（春季試験）",
        "dept": "国際経営学科",
        "examDate": "2026-02-20",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-03-02"
      }
    ]
  },
  {
    "id": "骏河台大学_10月_",
    "university": "骏河台大学(10月)",
    "universityBase": "骏河台大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-16",
    "applicationEndOnline": "2025-09-25",
    "applicationStartDoc": "2025-09-16",
    "applicationEndDoc": "2025-09-25",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-16"
      },
      {
        "faculty": "経済経営学部",
        "dept": "経済経営学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-16"
      },
      {
        "faculty": "メディア情報学部",
        "dept": "メディア情報学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-16"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-16"
      }
    ]
  },
  {
    "id": "骏河台大学_12月_",
    "university": "骏河台大学(12月)",
    "universityBase": "骏河台大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-24",
    "applicationEndOnline": "2025-12-04",
    "applicationStartDoc": "2025-11-24",
    "applicationEndDoc": "2025-12-04",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-12-20",
        "interviewDate": "2025-12-20",
        "resultDate": "2025-12-24"
      },
      {
        "faculty": "経済経営学部",
        "dept": "経済経営学科",
        "examDate": "2025-12-20",
        "interviewDate": "2025-12-20",
        "resultDate": "2025-12-24"
      },
      {
        "faculty": "メディア情報学部",
        "dept": "メディア情報学科",
        "examDate": "2025-12-20",
        "interviewDate": "2025-12-20",
        "resultDate": "2025-12-24"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2025-12-20",
        "interviewDate": "2025-12-20",
        "resultDate": "2025-12-24"
      }
    ]
  },
  {
    "id": "骏河台大学_2月_",
    "university": "骏河台大学(2月)",
    "universityBase": "骏河台大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-13",
    "applicationEndOnline": "2026-01-22",
    "applicationStartDoc": "2026-01-13",
    "applicationEndDoc": "2026-01-22",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "経済経営学部",
        "dept": "経済経営学科",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "メディア情報学部",
        "dept": "メディア情報学科",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2026-02-12"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2026-02-12"
      }
    ]
  },
  {
    "id": "樱美林大学_第1回_",
    "university": "樱美林大学（第1回）",
    "universityBase": "樱美林大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-25",
    "applicationEndOnline": "2025-10-08",
    "applicationStartDoc": "2025-09-25",
    "applicationEndDoc": "2025-10-08",
    "faculties": [
      {
        "faculty": "リベラルアーツ学群",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      },
      {
        "faculty": "グローバル・コミュニケーション学群（Ｊ方式）",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      },
      {
        "faculty": "グローバル・コミュニケーション学群（E方式）",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      },
      {
        "faculty": "ビジネスマネジメント学群",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "健康科学専攻",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "スポーツ科学専攻",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "社会福祉専攻",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "精神保健福祉学専攻",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "実践心理学専攻",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      },
      {
        "faculty": "教育探究科学群",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      }
    ]
  },
  {
    "id": "樱美林大学_第2回_",
    "university": "樱美林大学（第2回）",
    "universityBase": "樱美林大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-18",
    "applicationEndOnline": "2025-11-28",
    "applicationStartDoc": "2025-11-18",
    "applicationEndDoc": "2025-11-28",
    "faculties": [
      {
        "faculty": "リベラルアーツ学群",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "グローバル・コミュニケーション学群（Ｊ方式）",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "グローバル・コミュニケーション学群（E方式）",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "ビジネスマネジメント学群",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "健康科学専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "スポーツ科学専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "社会福祉専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "精神保健福祉学専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "健康福祉学群",
        "dept": "実践心理学専攻",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16"
      },
      {
        "faculty": "教育探究科学群",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-16"
      }
    ]
  },
  {
    "id": "圣学院大学_第1回_",
    "university": "圣学院大学（第1回）",
    "universityBase": "圣学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2025-09-16",
    "applicationEndOnline": "2025-10-15",
    "applicationStartDoc": "2025-09-16",
    "applicationEndDoc": "2025-10-15",
    "faculties": [
      {
        "faculty": "政治経済学部",
        "dept": "政治経済学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-10-29"
      },
      {
        "faculty": "人文学部",
        "dept": "欧米文化学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-10-29"
      },
      {
        "faculty": "人文学部",
        "dept": "日本文化学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-10-29"
      },
      {
        "faculty": "人文学部",
        "dept": "子ども教育学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-10-29"
      },
      {
        "faculty": "心理福祉学部",
        "dept": "心理福祉学科",
        "examDate": "2025-10-25",
        "interviewDate": "2025-10-25",
        "resultDate": "2025-10-29"
      }
    ]
  },
  {
    "id": "圣学院大学_第2回_",
    "university": "圣学院大学（第2回）",
    "universityBase": "圣学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2025-11-10",
    "applicationEndOnline": "2025-11-26",
    "applicationStartDoc": "2025-11-10",
    "applicationEndDoc": "2025-11-26",
    "faculties": [
      {
        "faculty": "政治経済学部",
        "dept": "政治経済学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10"
      },
      {
        "faculty": "人文学部",
        "dept": "欧米文化学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10"
      },
      {
        "faculty": "人文学部",
        "dept": "日本文化学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10"
      },
      {
        "faculty": "人文学部",
        "dept": "子ども教育学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10"
      },
      {
        "faculty": "心理福祉学部",
        "dept": "心理福祉学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10"
      }
    ]
  },
  {
    "id": "圣学院大学_第3回_",
    "university": "圣学院大学（第3回）",
    "universityBase": "圣学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2026-01-20",
    "applicationEndOnline": "2026-02-12",
    "applicationStartDoc": "2026-01-20",
    "applicationEndDoc": "2026-02-12",
    "faculties": [
      {
        "faculty": "政治経済学部",
        "dept": "政治経済学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-25"
      },
      {
        "faculty": "人文学部",
        "dept": "欧米文化学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-25"
      },
      {
        "faculty": "人文学部",
        "dept": "日本文化学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-25"
      },
      {
        "faculty": "人文学部",
        "dept": "子ども教育学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-25"
      },
      {
        "faculty": "心理福祉学部",
        "dept": "心理福祉学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-25"
      }
    ]
  },
  {
    "id": "圣学院大学_第4回_",
    "university": "圣学院大学（第4回）",
    "universityBase": "圣学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2026-02-24",
    "applicationEndOnline": "2026-03-10",
    "applicationStartDoc": "2026-02-24",
    "applicationEndDoc": "2026-03-10",
    "faculties": [
      {
        "faculty": "政治経済学部",
        "dept": "政治経済学科",
        "examDate": "2026-03-17",
        "interviewDate": "2026-03-17",
        "resultDate": "2026-03-19"
      },
      {
        "faculty": "人文学部",
        "dept": "欧米文化学科",
        "examDate": "2026-03-17",
        "interviewDate": "2026-03-17",
        "resultDate": "2026-03-19"
      },
      {
        "faculty": "人文学部",
        "dept": "日本文化学科",
        "examDate": "2026-03-17",
        "interviewDate": "2026-03-17",
        "resultDate": "2026-03-19"
      },
      {
        "faculty": "人文学部",
        "dept": "子ども教育学科",
        "examDate": "2026-03-17",
        "interviewDate": "2026-03-17",
        "resultDate": "2026-03-19"
      },
      {
        "faculty": "心理福祉学部",
        "dept": "心理福祉学科",
        "examDate": "2026-03-17",
        "interviewDate": "2026-03-17",
        "resultDate": "2026-03-19"
      }
    ]
  },
  {
    "id": "千叶商科大学_10月期_",
    "university": "千叶商科大学（10月期）",
    "universityBase": "千叶商科大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2025-09-16",
    "applicationEndOnline": "2025-09-25",
    "applicationStartDoc": "2025-09-16",
    "applicationEndDoc": "2025-09-25",
    "faculties": [
      {
        "faculty": "商経学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "商経学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "総合政策学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "総合政策学部",
        "dept": "政策情報学科",
        "examDate": "",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "サービス創造学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "人間社会学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-10-18",
        "resultDate": "2025-11-01"
      }
    ]
  },
  {
    "id": "千叶商科大学_12月期_",
    "university": "千叶商科大学（12月期）",
    "universityBase": "千叶商科大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2025-11-25",
    "applicationEndOnline": "2025-12-03",
    "applicationStartDoc": "2025-11-25",
    "applicationEndDoc": "2025-12-03",
    "faculties": [
      {
        "faculty": "商経学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "商経学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "総合政策学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "総合政策学部",
        "dept": "政策情報学科",
        "examDate": "",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "サービス創造学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "人間社会学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      }
    ]
  },
  {
    "id": "千叶商科大学_2月期_",
    "university": "千叶商科大学（2月期）",
    "universityBase": "千叶商科大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2026-01-26",
    "applicationEndOnline": "2026-02-06",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-02-06",
    "faculties": [
      {
        "faculty": "商経学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "商経学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "総合政策学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "総合政策学部",
        "dept": "政策情報学科",
        "examDate": "",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "サービス創造学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "人間社会学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-02-28",
        "resultDate": "2026-03-07"
      }
    ]
  },
  {
    "id": "横滨商科大学_A日程_",
    "university": "横滨商科大学（A日程）",
    "universityBase": "横滨商科大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2025-09-01",
    "applicationEndOnline": "2025-10-07",
    "applicationStartDoc": "2025-09-01",
    "applicationEndDoc": "2025-10-08",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "商学部",
        "dept": "観光マネジメント学科",
        "examDate": "",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "商学部",
        "dept": "経営情報学科スポーツマネジメントコース",
        "examDate": "",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-01"
      },
      {
        "faculty": "商学部",
        "dept": "経営情報学科情報マネジメントコース",
        "examDate": "",
        "interviewDate": "2025-10-19",
        "resultDate": "2025-11-01"
      }
    ]
  },
  {
    "id": "横滨商科大学_B日程_",
    "university": "横滨商科大学（B日程）",
    "universityBase": "横滨商科大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2026-01-05",
    "applicationEndOnline": "2026-01-15",
    "applicationStartDoc": "2026-01-05",
    "applicationEndDoc": "2026-01-16",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-06"
      },
      {
        "faculty": "商学部",
        "dept": "観光マネジメント学科",
        "examDate": "",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-06"
      },
      {
        "faculty": "商学部",
        "dept": "経営情報学科スポーツマネジメントコース",
        "examDate": "",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-06"
      },
      {
        "faculty": "商学部",
        "dept": "経営情報学科情報マネジメントコース",
        "examDate": "",
        "interviewDate": "2026-02-01",
        "resultDate": "2026-02-06"
      }
    ]
  },
  {
    "id": "武藏大学_前期_",
    "university": "武藏大学（前期）",
    "universityBase": "武藏大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-01",
    "applicationEndOnline": "2025-09-10",
    "applicationStartDoc": "2025-09-01",
    "applicationEndDoc": "2025-09-10",
    "faculties": [
      {
        "faculty": "人文学部",
        "dept": "日本・東アジア文化学科",
        "examDate": "2025-10-12",
        "interviewDate": "2025-10-12",
        "resultDate": "2025-10-29"
      }
    ]
  },
  {
    "id": "武藏大学_后期_",
    "university": "武藏大学（后期）",
    "universityBase": "武藏大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-05",
    "applicationEndOnline": "2026-01-23",
    "applicationStartDoc": "2026-01-05",
    "applicationEndDoc": "2026-01-23",
    "faculties": [
      {
        "faculty": "人文学部",
        "dept": "日本・東アジア文化学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-02-16"
      }
    ]
  },
  {
    "id": "独协大学",
    "university": "独协大学",
    "universityBase": "独协大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-01",
    "applicationEndOnline": "2025-10-07",
    "applicationStartDoc": "2025-10-01",
    "applicationEndDoc": "2025-10-07",
    "faculties": [
      {
        "faculty": "外国語学部",
        "dept": "ドイツ語学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04"
      },
      {
        "faculty": "外国語学部",
        "dept": "英語学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04"
      },
      {
        "faculty": "外国語学部",
        "dept": "フランス語学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04"
      },
      {
        "faculty": "外国語学部",
        "dept": "交流文化学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04"
      },
      {
        "faculty": "国際教養学部",
        "dept": "言語文化学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04"
      },
      {
        "faculty": "経済学部",
        "dept": "国際環境経済学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04"
      },
      {
        "faculty": "法学部",
        "dept": "国際関係法学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04"
      },
      {
        "faculty": "法学部",
        "dept": "総合政策学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04"
      }
    ]
  },
  {
    "id": "独协大学_日本高中在读_",
    "university": "独协大学（日本高中在读）",
    "universityBase": "独协大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-01",
    "applicationEndOnline": "2025-10-07",
    "applicationStartDoc": "2025-10-01",
    "applicationEndDoc": "2025-10-07",
    "faculties": [
      {
        "faculty": "外国語学部",
        "dept": "ドイツ語学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04"
      },
      {
        "faculty": "外国語学部",
        "dept": "英語学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04"
      },
      {
        "faculty": "外国語学部",
        "dept": "フランス語学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04"
      },
      {
        "faculty": "外国語学部",
        "dept": "交流文化学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04"
      },
      {
        "faculty": "国際教養学部",
        "dept": "言語文化学科",
        "examDate": "2025-11-22",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-04"
      }
    ]
  },
  {
    "id": "东京大学",
    "university": "东京大学",
    "universityBase": "东京大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-12-01",
    "applicationEndOnline": "2025-12-05",
    "applicationStartDoc": "2025-12-01",
    "applicationEndDoc": "2025-12-05",
    "faculties": [
      {
        "faculty": "文科一類",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-03-04",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "文科二類",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-03-04",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "文科三類",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-03-04",
        "resultDate": "2026-03-10"
      }
    ]
  },
  {
    "id": "京都大学",
    "university": "京都大学",
    "universityBase": "京都大学",
    "type": "私立",
    "region": "关西",
    "tier": "顶尖",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2026-01-06",
    "applicationEndDoc": "2026-01-13",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "経済学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-10"
      }
    ]
  },
  {
    "id": "专修大学_EJU利用_",
    "university": "专修大学（EJU利用）",
    "universityBase": "专修大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-29",
    "applicationEndOnline": "2025-11-04",
    "applicationStartDoc": "2025-11-05",
    "applicationEndDoc": "2025-11-07",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "現代経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "経済学部",
        "dept": "生活環境経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-01-23"
      }
    ]
  },
  {
    "id": "专修大学_EJU_校内考_",
    "university": "专修大学（EJU+校内考）",
    "universityBase": "专修大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-29",
    "applicationEndOnline": "2025-11-04",
    "applicationStartDoc": "2025-11-05",
    "applicationEndDoc": "2025-11-07",
    "faculties": [
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "2026-01-10",
        "interviewDate": "",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "経営学部",
        "dept": "ビジネスデザイン学科",
        "examDate": "2026-01-10",
        "interviewDate": "",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "商学部",
        "dept": "マーケティング学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "商学部",
        "dept": "会計学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学文化学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "英語英米文学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "哲学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "環境地理学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "文学部",
        "dept": "ジャーナリズム学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "人間科学部",
        "dept": "心理学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "人間科学部",
        "dept": "社会学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "国際コミュニケーション学部",
        "dept": "日本語学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      },
      {
        "faculty": "国際コミュニケーション学部",
        "dept": "異文化コミュニケーション学科",
        "examDate": "2026-01-10",
        "interviewDate": "2026-01-10",
        "resultDate": "2026-01-23"
      }
    ]
  },
  {
    "id": "城西大学_本学独自试验_",
    "university": "城西大学（本学独自试验）",
    "universityBase": "城西大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2025-10-20",
    "applicationEndOnline": "2025-11-07",
    "applicationStartDoc": "2025-10-20",
    "applicationEndDoc": "2025-11-07",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2025-11-15",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      },
      {
        "faculty": "現代政策学部",
        "dept": "社会経済システム学科",
        "examDate": "2025-11-15",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      },
      {
        "faculty": "経営学部",
        "dept": "マネジメント総合学科",
        "examDate": "2025-11-15",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      }
    ]
  },
  {
    "id": "城西大学_1期EJU利用_",
    "university": "城西大学（1期EJU利用）",
    "universityBase": "城西大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2025-11-25",
    "applicationEndOnline": "2025-12-05",
    "applicationStartDoc": "2025-11-25",
    "applicationEndDoc": "2025-12-05",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-12-13",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "現代政策学部",
        "dept": "社会経済システム学科",
        "examDate": "",
        "interviewDate": "2025-12-13",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "経営学部",
        "dept": "マネジメント総合学科",
        "examDate": "",
        "interviewDate": "2025-12-13",
        "resultDate": "2026-01-09"
      }
    ]
  },
  {
    "id": "城西大学_2期EJU利用_",
    "university": "城西大学（2期EJU利用）",
    "universityBase": "城西大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2026-02-05",
    "applicationEndOnline": "2026-02-13",
    "applicationStartDoc": "2026-02-05",
    "applicationEndDoc": "2026-02-13",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-02-19",
        "resultDate": "2026-03-02"
      },
      {
        "faculty": "現代政策学部",
        "dept": "社会経済システム学科",
        "examDate": "",
        "interviewDate": "2026-02-19",
        "resultDate": "2026-03-02"
      },
      {
        "faculty": "経営学部",
        "dept": "マネジメント総合学科",
        "examDate": "",
        "interviewDate": "2026-02-19",
        "resultDate": "2026-03-02"
      }
    ]
  },
  {
    "id": "山口大学",
    "university": "山口大学",
    "universityBase": "山口大学",
    "type": "私立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "2025-08-20",
    "applicationEndOnline": "2025-09-02",
    "applicationStartDoc": "2025-08-20",
    "applicationEndDoc": "2025-09-02",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-03"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-03"
      },
      {
        "faculty": "経済学部",
        "dept": "観光政策学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-10-03"
      },
      {
        "faculty": "人文学部",
        "dept": "人文学科",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "教育学部",
        "dept": "学校教育教員養成課程",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      }
    ]
  },
  {
    "id": "江户川大学_1期_",
    "university": "江户川大学（1期）",
    "universityBase": "江户川大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2025-11-24",
    "applicationEndOnline": "2025-11-28",
    "applicationStartDoc": "2025-11-24",
    "applicationEndDoc": "2025-11-28",
    "faculties": [
      {
        "faculty": "社会学部",
        "dept": "人間心理学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10"
      },
      {
        "faculty": "社会学部",
        "dept": "現代社会学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10"
      },
      {
        "faculty": "社会学部",
        "dept": "経営社会学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10"
      },
      {
        "faculty": "メディアコミュニケーション学部",
        "dept": "マス・コミュニケーション学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10"
      },
      {
        "faculty": "メディアコミュニケーション学部",
        "dept": "情報文化学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10"
      }
    ]
  },
  {
    "id": "江户川大学_2期_",
    "university": "江户川大学（2期）",
    "universityBase": "江户川大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2026-02-09",
    "applicationEndOnline": "2026-02-16",
    "applicationStartDoc": "2026-02-09",
    "applicationEndDoc": "2026-02-16",
    "faculties": [
      {
        "faculty": "社会学部",
        "dept": "人間心理学科",
        "examDate": "2026-02-20",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-02-26"
      },
      {
        "faculty": "社会学部",
        "dept": "現代社会学科",
        "examDate": "2026-02-20",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-02-26"
      },
      {
        "faculty": "社会学部",
        "dept": "経営社会学科",
        "examDate": "2026-02-20",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-02-26"
      },
      {
        "faculty": "メディアコミュニケーション学部",
        "dept": "マス・コミュニケーション学科",
        "examDate": "2026-02-20",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-02-26"
      },
      {
        "faculty": "メディアコミュニケーション学部",
        "dept": "情報文化学科",
        "examDate": "2026-02-20",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-02-26"
      }
    ]
  },
  {
    "id": "大阪大学",
    "university": "大阪大学",
    "universityBase": "大阪大学",
    "type": "私立",
    "region": "关西",
    "tier": "顶尖",
    "applicationStartOnline": "2025-12-15",
    "applicationEndOnline": "2026-01-08",
    "applicationStartDoc": "2026-01-05",
    "applicationEndDoc": "2026-01-09",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "人文学科",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "人間科学部",
        "dept": "人間科学科",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科中国語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科朝鮮語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科モンゴル語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科インドネシア語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科フィリピン語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科タイ語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科ベトナム語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科ビルマ語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科ヒンディー語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科ウルドゥー語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科アラビア語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科ペルシア語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科トルコ語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科スワヒリ語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科ロシア語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科ハンガリー語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科デンマーク語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科スウェーデン語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科ドイツ語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科英語語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科フランス語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科イタリア語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科スペイン語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科ポルトガル語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "外国語学部",
        "dept": "外国語学科日本語専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "法学部",
        "dept": "国際公共政策学科",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "経済学部",
        "dept": "経済・経営学部",
        "examDate": "2026-02-25",
        "interviewDate": "2026-03-03",
        "resultDate": "2026-03-09"
      }
    ]
  },
  {
    "id": "北海道大学",
    "university": "北海道大学",
    "universityBase": "北海道大学",
    "type": "公立",
    "region": "北海道",
    "tier": "顶尖",
    "applicationStartOnline": "2025-09-10",
    "applicationEndOnline": "2025-09-25",
    "applicationStartDoc": "2025-09-16",
    "applicationEndDoc": "2025-09-25",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-09"
      },
      {
        "faculty": "教育学部",
        "dept": "",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-09"
      },
      {
        "faculty": "法学部",
        "dept": "",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-09"
      },
      {
        "faculty": "経済学部",
        "dept": "",
        "examDate": "2025-11-16",
        "interviewDate": "2025-11-16",
        "resultDate": "2025-12-09"
      }
    ]
  },
  {
    "id": "横滨市立大学_第一期_",
    "university": "横滨市立大学（第一期）",
    "universityBase": "横滨市立大学",
    "type": "公立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "2025-09-04",
    "applicationEndOnline": "2025-09-08",
    "applicationStartDoc": "2025-09-04",
    "applicationEndDoc": "2025-09-08",
    "faculties": [
      {
        "faculty": "国際教養学部",
        "dept": "教養学系・都市学系",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-11-04"
      },
      {
        "faculty": "国際商学部",
        "dept": "国際商学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-11-04"
      },
      {
        "faculty": "データサイエンス学部",
        "dept": "データサイエンス学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-11-04"
      }
    ]
  },
  {
    "id": "横滨市立大学_第二期_",
    "university": "横滨市立大学（第二期）",
    "universityBase": "横滨市立大学",
    "type": "公立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "2026-01-26",
    "applicationEndOnline": "2026-01-28",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-01-28",
    "faculties": [
      {
        "faculty": "国際教養学部",
        "dept": "教養学系・都市学系",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "国際商学部",
        "dept": "国際商学科",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-10"
      }
    ]
  },
  {
    "id": "东京外国语大学",
    "university": "东京外国语大学",
    "universityBase": "东京外国语大学",
    "type": "公立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-14",
    "applicationEndOnline": "2025-10-17",
    "applicationStartDoc": "2025-10-14",
    "applicationEndDoc": "2025-10-17",
    "faculties": [
      {
        "faculty": "言語文化学部",
        "dept": "",
        "examDate": "2025-11-29",
        "interviewDate": "2025-11-29",
        "resultDate": "2025-12-17"
      },
      {
        "faculty": "国际日语学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-07-29",
        "resultDate": "2025-12-17"
      },
      {
        "faculty": "国際社会学部",
        "dept": "",
        "examDate": "2025-11-30",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-17"
      },
      {
        "faculty": "言語文化学部",
        "dept": "",
        "examDate": "2025-11-29",
        "interviewDate": "2025-11-29",
        "resultDate": "2025-12-17"
      },
      {
        "faculty": "国際社会学部",
        "dept": "",
        "examDate": "2025-11-30",
        "interviewDate": "2025-11-30",
        "resultDate": "2025-12-17"
      }
    ]
  },
  {
    "id": "东京经济大学",
    "university": "东京经济大学",
    "universityBase": "东京经济大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-10",
    "applicationEndOnline": "2025-11-14",
    "applicationStartDoc": "2025-11-10",
    "applicationEndDoc": "2025-11-14",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "経営学部",
        "dept": "流通マーケティング学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "コミュニケーション学部",
        "dept": "メディア社会学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "コミュニケーション学部",
        "dept": "国際コミュニケーション学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "現代法学部",
        "dept": "現代法学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09"
      }
    ]
  },
  {
    "id": "大正大学",
    "university": "大正大学",
    "universityBase": "大正大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-01",
    "applicationEndOnline": "2025-12-08",
    "applicationStartDoc": "2025-12-01",
    "applicationEndDoc": "2025-12-09",
    "faculties": [
      {
        "faculty": "仏教学部",
        "dept": "仏教学科仏教学",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "仏教学部",
        "dept": "仏教学科仏教文化遺産",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "仏教学部",
        "dept": "仏教学科宗学",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学科",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "文学部",
        "dept": "人文学科哲学・宗教文化",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "文学部",
        "dept": "人文学科国際文化",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科日本史",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科東洋史",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "文学部",
        "dept": "歴史学科文化財・考古学",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "表現学部",
        "dept": "表現文化学科ライフデザイン",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "表現学部",
        "dept": "表現文化学科クリエイティブライティング",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "表現学部",
        "dept": "表現文化学科情報文化でサイン",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "表現学部",
        "dept": "メディア表現学科放送・映像メディア",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "表現学部",
        "dept": "メディア表現学科アート＆エンターテインメントワーク",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "人間学部",
        "dept": "人間科学科",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "人間学部",
        "dept": "社会福祉学科",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "臨床心理学部",
        "dept": "臨床心理学科",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "地域創生学部",
        "dept": "地域創生学科",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      },
      {
        "faculty": "地域創生学部",
        "dept": "公共政策学科",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-19"
      }
    ]
  },
  {
    "id": "九州大学",
    "university": "九州大学",
    "universityBase": "九州大学",
    "type": "私立",
    "region": "九州",
    "tier": "顶尖",
    "applicationStartOnline": "2025-10-27",
    "applicationEndOnline": "2025-11-07",
    "applicationStartDoc": "2025-11-04",
    "applicationEndDoc": "2025-11-14",
    "faculties": [
      {
        "faculty": "共創学部",
        "dept": "",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-27",
        "resultDate": "2026-03-03"
      },
      {
        "faculty": "文学部",
        "dept": "",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-27",
        "resultDate": "2026-03-03"
      },
      {
        "faculty": "法学部",
        "dept": "",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-27",
        "resultDate": "2026-03-03"
      },
      {
        "faculty": "経済学部",
        "dept": "経済・経営学科",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-27",
        "resultDate": "2026-03-03"
      }
    ]
  },
  {
    "id": "名古屋大学",
    "university": "名古屋大学",
    "universityBase": "名古屋大学",
    "type": "私立",
    "region": "中部",
    "tier": "顶尖",
    "applicationStartOnline": "2025-11-24",
    "applicationEndOnline": "2025-12-04",
    "applicationStartDoc": "2025-12-01",
    "applicationEndDoc": "2025-12-05",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "",
        "examDate": "2026-01-30",
        "interviewDate": "2026-01-30",
        "resultDate": "2026-02-11"
      },
      {
        "faculty": "教育学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-30",
        "resultDate": "2026-02-11"
      },
      {
        "faculty": "法学部",
        "dept": "",
        "examDate": "2026-01-29",
        "interviewDate": "2026-01-29",
        "resultDate": "2026-02-11"
      },
      {
        "faculty": "経済学部",
        "dept": "",
        "examDate": "2026-01-29",
        "interviewDate": "2026-01-29",
        "resultDate": "2026-02-11"
      }
    ]
  },
  {
    "id": "东北大学",
    "university": "东北大学",
    "universityBase": "东北大学",
    "type": "私立",
    "region": "东北",
    "tier": "顶尖",
    "applicationStartOnline": "2026-01-03",
    "applicationEndOnline": "2025-11-07",
    "applicationStartDoc": "2026-02-02",
    "applicationEndDoc": "2026-02-05",
    "faculties": [
      {
        "faculty": "文学部",
        "dept": "人文社会学科",
        "examDate": "",
        "interviewDate": "2026-03-10",
        "resultDate": "2026-03-18"
      },
      {
        "faculty": "教育学部",
        "dept": "教育科学科",
        "examDate": "",
        "interviewDate": "2026-03-10",
        "resultDate": "2026-03-18"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "2026-03-10",
        "resultDate": "2026-03-18"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2026-03-10",
        "resultDate": "2026-03-18"
      },
      {
        "faculty": "経済学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2026-03-10",
        "resultDate": "2026-03-18"
      }
    ]
  },
  {
    "id": "一桥大学",
    "university": "一桥大学",
    "universityBase": "一桥大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-11-10",
    "applicationEndOnline": "2025-11-19",
    "applicationStartDoc": "2025-11-10",
    "applicationEndDoc": "2025-11-19",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "経営学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "商学部",
        "dept": "商学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-27"
      },
      {
        "faculty": "社会学部",
        "dept": "社会学科",
        "examDate": "2026-02-02",
        "interviewDate": "2026-02-02",
        "resultDate": "2026-02-27"
      }
    ]
  },
  {
    "id": "东京都立大学",
    "university": "东京都立大学",
    "universityBase": "东京都立大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "2025-12-04",
    "applicationEndOnline": "2025-12-08",
    "applicationStartDoc": "2025-12-04",
    "applicationEndDoc": "2025-12-08",
    "faculties": [
      {
        "faculty": "人文社会学部",
        "dept": "人文社会学科",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-08"
      },
      {
        "faculty": "人文社会学部",
        "dept": "人文学科",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-08"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-08"
      }
    ]
  },
  {
    "id": "广岛大学_2月募集_",
    "university": "广岛大学（2月募集）",
    "universityBase": "广岛大学",
    "type": "私立",
    "region": "中国",
    "tier": "高等级",
    "applicationStartOnline": "2025-12-22",
    "applicationEndOnline": "2026-01-08",
    "applicationStartDoc": "2025-12-22",
    "applicationEndDoc": "2026-01-08",
    "faculties": [
      {
        "faculty": "総合科学部",
        "dept": "総合科学科",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-08"
      },
      {
        "faculty": "総合科学部",
        "dept": "国際共創学科",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-08"
      },
      {
        "faculty": "文学部",
        "dept": "人文学科",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-08"
      },
      {
        "faculty": "教育学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-08"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-08"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-08"
      },
      {
        "faculty": "医学部",
        "dept": "保健学科",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-08"
      }
    ]
  },
  {
    "id": "广岛大学_3月募集_",
    "university": "广岛大学（3月募集）",
    "universityBase": "广岛大学",
    "type": "私立",
    "region": "中国",
    "tier": "高等级",
    "applicationStartOnline": "2025-12-22",
    "applicationEndOnline": "2026-01-08",
    "applicationStartDoc": "2025-12-22",
    "applicationEndDoc": "2026-01-08",
    "faculties": [
      {
        "faculty": "総合科学部",
        "dept": "総合科学科",
        "examDate": "",
        "interviewDate": "2026-03-12",
        "resultDate": "2026-03-20"
      },
      {
        "faculty": "文学部",
        "dept": "人文学科",
        "examDate": "",
        "interviewDate": "2026-03-12",
        "resultDate": "2026-03-20"
      },
      {
        "faculty": "教育学部",
        "dept": "",
        "examDate": "2026-03-12",
        "interviewDate": "2026-03-12",
        "resultDate": "2026-03-20"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "2026-03-12",
        "resultDate": "2026-03-20"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2026-03-12",
        "interviewDate": "2026-03-12",
        "resultDate": "2026-03-20"
      }
    ]
  },
  {
    "id": "大阪公立大学",
    "university": "大阪公立大学",
    "universityBase": "大阪公立大学",
    "type": "私立",
    "region": "关西",
    "tier": "高等级",
    "applicationStartOnline": "2025-12-10",
    "applicationEndOnline": "",
    "applicationStartDoc": "2025-12-17",
    "applicationEndDoc": "2025-12-22",
    "faculties": [
      {
        "faculty": "現代システム科学域",
        "dept": "環境社会システム学類",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "現代システム科学域",
        "dept": "教育福祉学類",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "現代システム科学域",
        "dept": "心理学類",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "文学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "法学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "経済学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "商学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-09"
      }
    ]
  },
  {
    "id": "御茶水女子大学",
    "university": "御茶水女子大学",
    "universityBase": "御茶水女子大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "2025-12-09",
    "applicationEndOnline": "2025-12-11",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-02-04",
    "faculties": [
      {
        "faculty": "文教育学部",
        "dept": "人文科学科",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "文教育学部",
        "dept": "言語文化学科",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "文教育学部",
        "dept": "人間社会科学科",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "生活科学部",
        "dept": "人間生活学科",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "生活科学部",
        "dept": "心理学科",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-09"
      },
      {
        "faculty": "共創工学部",
        "dept": "文化情報工学科",
        "examDate": "2026-02-25",
        "interviewDate": "",
        "resultDate": "2026-03-09"
      }
    ]
  },
  {
    "id": "埼玉大学",
    "university": "埼玉大学",
    "universityBase": "埼玉大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "2026-01-19",
    "applicationEndOnline": "2026-01-26",
    "applicationStartDoc": "2026-01-19",
    "applicationEndDoc": "2026-01-26",
    "faculties": [
      {
        "faculty": "教養学部",
        "dept": "教養学科",
        "examDate": "",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科（昼間コース）",
        "examDate": "2026-02-17",
        "interviewDate": "2026-02-19",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "教育学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-24",
        "resultDate": "2026-03-06"
      }
    ]
  },
  {
    "id": "城西国际大学",
    "university": "城西国际大学",
    "universityBase": "城西国际大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2025-12-17",
    "applicationEndOnline": "2026-01-28",
    "applicationStartDoc": "2026-01-14",
    "applicationEndDoc": "2026-01-29",
    "faculties": [
      {
        "faculty": "国際人文学部",
        "dept": "国際文化学部",
        "examDate": "",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-03-03"
      },
      {
        "faculty": "国際人文学部",
        "dept": "国際交流学科",
        "examDate": "",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-03-03"
      },
      {
        "faculty": "観光学部",
        "dept": "観光学科",
        "examDate": "",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-03-03"
      },
      {
        "faculty": "経営情報学部",
        "dept": "総合経営学科",
        "examDate": "",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-03-03"
      },
      {
        "faculty": "メディア学部",
        "dept": "メディア情報学科",
        "examDate": "",
        "interviewDate": "2026-02-20",
        "resultDate": "2026-03-03"
      }
    ]
  },
  {
    "id": "横滨国立大学",
    "university": "横滨国立大学",
    "universityBase": "横滨国立大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2026-01-16",
    "applicationEndDoc": "2026-01-21",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "経営学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-05"
      }
    ]
  },
  {
    "id": "静冈大学",
    "university": "静冈大学",
    "universityBase": "静冈大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2025-12-18",
    "applicationEndDoc": "2025-12-24",
    "faculties": [
      {
        "faculty": "人文社会科",
        "dept": "経済学部",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "人文社会科",
        "dept": "言語文化学部",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "人文社会科",
        "dept": "法学部",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "人文社会科",
        "dept": "社会学部",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "教育学部",
        "dept": "",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      }
    ]
  },
  {
    "id": "中央学院大学_2期_",
    "university": "中央学院大学（2期）",
    "universityBase": "中央学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2026-01-20",
    "applicationEndDoc": "2026-02-06",
    "faculties": [
      {
        "faculty": "商学部",
        "dept": "商学科",
        "examDate": "",
        "interviewDate": "2026-02-14",
        "resultDate": "2026-02-17"
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "2026-02-14",
        "resultDate": "2026-02-17"
      },
      {
        "faculty": "現代教養学部",
        "dept": "現代教養学科",
        "examDate": "",
        "interviewDate": "2026-02-14",
        "resultDate": "2026-02-17"
      }
    ]
  },
  {
    "id": "多摩大学_1期_",
    "university": "多摩大学（1期）",
    "universityBase": "多摩大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2025-12-19",
    "applicationEndDoc": "2026-01-24",
    "faculties": [
      {
        "faculty": "グローバルスタディーズ学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-01-29",
        "resultDate": "2026-02-06"
      }
    ]
  },
  {
    "id": "多摩大学_2期_",
    "university": "多摩大学（2期）",
    "universityBase": "多摩大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2025-11-27",
    "applicationEndDoc": "2025-12-15",
    "faculties": [
      {
        "faculty": "経営情報学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2025-12-21",
        "resultDate": "2025-12-24"
      },
      {
        "faculty": "グローバルスタディーズ学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-06"
      }
    ]
  },
  {
    "id": "多摩大学_3期_",
    "university": "多摩大学（3期）",
    "universityBase": "多摩大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2026-01-22",
    "applicationEndDoc": "2026-02-12",
    "faculties": [
      {
        "faculty": "経営情報学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-02-19",
        "resultDate": "2026-02-21"
      },
      {
        "faculty": "グローバルスタディーズ学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-03-18",
        "resultDate": "2026-03-20"
      }
    ]
  },
  {
    "id": "多摩大学_４期_",
    "university": "多摩大学（４期）",
    "universityBase": "多摩大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2026-02-13",
    "applicationEndDoc": "2026-02-27",
    "faculties": [
      {
        "faculty": "経営情報学部",
        "dept": "",
        "examDate": "",
        "interviewDate": "2026-03-05",
        "resultDate": "2026-03-07"
      }
    ]
  },
  {
    "id": "東京富士大学_二次_",
    "university": "東京富士大学（二次）",
    "universityBase": "東京富士大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-02-10",
    "applicationEndOnline": "2026-02-19",
    "applicationStartDoc": "2026-02-10",
    "applicationEndDoc": "2026-02-19",
    "faculties": [
      {
        "faculty": "経営学科",
        "dept": "",
        "examDate": "2026-02-27",
        "interviewDate": "2026-02-27",
        "resultDate": "2026-03-02"
      },
      {
        "faculty": "イベントプロデュース学科",
        "dept": "",
        "examDate": "2026-02-27",
        "interviewDate": "2026-02-27",
        "resultDate": "2026-03-02"
      }
    ]
  },
  {
    "id": "明海大学_2期_",
    "university": "明海大学(2期）",
    "universityBase": "明海大学(2期）",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-31",
    "applicationEndOnline": "2026-02-09",
    "applicationStartDoc": "2026-01-31",
    "applicationEndDoc": "2026-02-09",
    "faculties": [
      {
        "faculty": "外国語学部",
        "dept": "日本語学科",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "外国語学部",
        "dept": "英米語学科",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "外国語学部",
        "dept": "中国語学科",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "不動産学部",
        "dept": "不動産学科",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム 学部",
        "dept": "ホスピタリティ・ツーリズム学科観光専攻",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム 学部",
        "dept": "ホスピタリティ・ツーリズム学科経営情報専攻",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "ホスピタリティ・ツーリズム学科",
        "dept": "グローバル・マネジメント専攻",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "歯学部",
        "dept": "",
        "examDate": "2026-03-02",
        "interviewDate": "2026-03-02",
        "resultDate": "2026-03-06"
      }
    ]
  },
  {
    "id": "埼玉工业大学_1期_",
    "university": "埼玉工业大学（1期）",
    "universityBase": "埼玉工业大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2025-10-01",
    "applicationEndOnline": "2025-11-05",
    "applicationStartDoc": "2025-10-01",
    "applicationEndDoc": "2025-11-07",
    "faculties": [
      {
        "faculty": "人间社会学部",
        "dept": "情报社会学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      },
      {
        "faculty": "人间社会学部",
        "dept": "心理学科",
        "examDate": "",
        "interviewDate": "2025-11-22",
        "resultDate": "2025-12-01"
      }
    ]
  },
  {
    "id": "琦玉工业大学_2期_",
    "university": "琦玉工业大学（2期）",
    "universityBase": "琦玉工业大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-06",
    "applicationEndOnline": "2026-02-03",
    "applicationStartDoc": "2026-01-06",
    "applicationEndDoc": "2026-02-06",
    "faculties": [
      {
        "faculty": "人间社会学部",
        "dept": "情报社会学科",
        "examDate": "",
        "interviewDate": "2026-02-19",
        "resultDate": "2026-02-27"
      }
    ]
  },
  {
    "id": "埼玉工业大学__2期_",
    "university": "埼玉工业大学 （2期）",
    "universityBase": "埼玉工业大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2026-01-06",
    "applicationEndOnline": "2026-02-03",
    "applicationStartDoc": "2026-01-06",
    "applicationEndDoc": "2026-02-06",
    "faculties": [
      {
        "faculty": "人间社会学部",
        "dept": "心理学科",
        "examDate": "",
        "interviewDate": "2026-02-19",
        "resultDate": "2026-02-27"
      }
    ]
  },
  {
    "id": "东京情报大学_1期_",
    "university": "东京情报大学(1期）",
    "universityBase": "东京情报大学(1期）",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-11",
    "applicationEndOnline": "2025-11-25",
    "applicationStartDoc": "2025-11-11",
    "applicationEndDoc": "2025-11-25",
    "faculties": [
      {
        "faculty": "综合情报学部",
        "dept": "综合情报学科",
        "examDate": "2025-12-13",
        "interviewDate": "2025-12-13",
        "resultDate": "2025-12-17"
      }
    ]
  },
  {
    "id": "东京情报大学_2期_",
    "university": "东京情报大学（2期）",
    "universityBase": "东京情报大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-21",
    "applicationEndOnline": "2026-02-09",
    "applicationStartDoc": "2026-01-21",
    "applicationEndDoc": "2026-02-09",
    "faculties": [
      {
        "faculty": "综合情报学部",
        "dept": "综合情报学科",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-04"
      }
    ]
  },
  {
    "id": "创价大学",
    "university": "创价大学",
    "universityBase": "创价大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-15",
    "applicationEndOnline": "2025-10-15",
    "applicationStartDoc": "2025-09-15",
    "applicationEndDoc": "2025-10-15",
    "faculties": [
      {
        "faculty": "経 済 経 営 学 部",
        "dept": "ビ ジ ネ ス 学 科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-12-05"
      },
      {
        "faculty": "法 学 部",
        "dept": "法 律 政 治 学 科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-12-05"
      },
      {
        "faculty": "文 学 部",
        "dept": "人 間 学 科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-12-05"
      },
      {
        "faculty": "教育学部",
        "dept": "心 理 ・ 教 育 学 科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-12-05"
      },
      {
        "faculty": "教育学部",
        "dept": "児 童 教 育 学 科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2025-12-05"
      },
      {
        "faculty": "国 際 教 養 学 部",
        "dept": "国 際 教 養 学 科",
        "examDate": "",
        "interviewDate": "2025-10-24",
        "resultDate": "2025-12-05"
      }
    ]
  },
  {
    "id": "千叶大学",
    "university": "千叶大学",
    "universityBase": "千叶大学",
    "type": "公立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": [
      {
        "faculty": "国际教养学部",
        "dept": "国际教养学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "文学部",
        "dept": "人文学科",
        "examDate": "",
        "interviewDate": "2025-11-29",
        "resultDate": "2025-12-12"
      },
      {
        "faculty": "法政经学部",
        "dept": "法政経学科",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-12-17"
      },
      {
        "faculty": "教育学部",
        "dept": "中学校コース・国語科教育分野",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "教育学部",
        "dept": "中学校コース・社会科教育分野",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "教育学部",
        "dept": "英語教育コース",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "教育学部",
        "dept": "特別支援教育コース",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "教育学部",
        "dept": "乳幼児教育コース",
        "examDate": "",
        "interviewDate": "",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "园艺学部",
        "dept": "食料資源経済学科",
        "examDate": "",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-12-05"
      }
    ]
  },
  {
    "id": "国际基督教大学_4月入学_",
    "university": "国际基督教大学（4月入学）",
    "universityBase": "国际基督教大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-12-01",
    "applicationEndOnline": "2025-12-09",
    "applicationStartDoc": "2025-12-01",
    "applicationEndDoc": "2025-12-10",
    "faculties": [
      {
        "faculty": "教養学部",
        "dept": "アーツ・サイエンス学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      }
    ]
  },
  {
    "id": "国际基督教大学_9月入学_",
    "university": "国际基督教大学（9月入学）",
    "universityBase": "国际基督教大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "2025-12-01",
    "applicationEndOnline": "2025-12-09",
    "applicationStartDoc": "2025-12-01",
    "applicationEndDoc": "2025-12-10",
    "faculties": [
      {
        "faculty": "教養学部",
        "dept": "アーツ・サイエンス学科",
        "examDate": "",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-27"
      }
    ]
  },
  {
    "id": "帝京平成大学_1期_",
    "university": "帝京平成大学（1期）",
    "universityBase": "帝京平成大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2025-10-20",
    "applicationEndDoc": "2025-11-05",
    "faculties": [
      {
        "faculty": "人文社会学部",
        "dept": "人间文化学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10"
      },
      {
        "faculty": "人文社会学部",
        "dept": "经营学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10"
      },
      {
        "faculty": "人文社会学部",
        "dept": "观光经营学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-10"
      }
    ]
  },
  {
    "id": "帝京平成大学_2期_",
    "university": "帝京平成大学（2期）",
    "universityBase": "帝京平成大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "2026-01-19",
    "applicationEndDoc": "2026-02-02",
    "faculties": [
      {
        "faculty": "人文社会学部",
        "dept": "人间文化学科",
        "examDate": "2026-03-06",
        "interviewDate": "2026-03-06",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "人文社会学部",
        "dept": "经营学科",
        "examDate": "2026-03-06",
        "interviewDate": "2026-03-06",
        "resultDate": "2026-03-10"
      },
      {
        "faculty": "人文社会学部",
        "dept": "观光经营学科",
        "examDate": "2026-03-06",
        "interviewDate": "2026-03-06",
        "resultDate": "2026-03-10"
      }
    ]
  },
  {
    "id": "西武文理大学_1期_",
    "university": "西武文理大学（1期）",
    "universityBase": "西武文理大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2026-01-05",
    "applicationEndOnline": "2026-01-13",
    "applicationStartDoc": "2026-01-05",
    "applicationEndDoc": "2026-01-13",
    "faculties": [
      {
        "faculty": "サービス経営学部",
        "dept": "サービス経営学科",
        "examDate": "2026-01-17",
        "interviewDate": "2026-01-17",
        "resultDate": "2026-01-28"
      }
    ]
  },
  {
    "id": "西武文理大学_2期_",
    "university": "西武文理大学（2期）",
    "universityBase": "西武文理大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "2026-02-16",
    "applicationEndOnline": "2026-02-25",
    "applicationStartDoc": "2026-02-16",
    "applicationEndDoc": "2026-02-25",
    "faculties": [
      {
        "faculty": "サービス経営学部",
        "dept": "サービス経営学科",
        "examDate": "2026-03-05",
        "interviewDate": "2026-03-05",
        "resultDate": "2026-03-09"
      }
    ]
  },
  {
    "id": "山梨学院大学_1期_中文项目",
    "university": "山梨学院大学（1期）中文项目",
    "universityBase": "山梨学院大学中文项目",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-08",
    "applicationEndOnline": "2025-09-24",
    "applicationStartDoc": "2025-09-08",
    "applicationEndDoc": "2025-09-26",
    "faculties": [
      {
        "faculty": "经营学部",
        "dept": "经营学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10"
      }
    ]
  },
  {
    "id": "山梨学院大学_2期_中文项目",
    "university": "山梨学院大学（2期）中文项目",
    "universityBase": "山梨学院大学中文项目",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-10",
    "applicationEndOnline": "2025-11-26",
    "applicationStartDoc": "2025-11-10",
    "applicationEndDoc": "2025-11-28",
    "faculties": [
      {
        "faculty": "经营学部",
        "dept": "经营学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-12"
      }
    ]
  },
  {
    "id": "山梨学院大学_3期_中文项目",
    "university": "山梨学院大学（3期）中文项目",
    "universityBase": "山梨学院大学中文项目",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-13",
    "applicationEndOnline": "2026-01-28",
    "applicationStartDoc": "2026-01-13",
    "applicationEndDoc": "2026-01-30",
    "faculties": [
      {
        "faculty": "经营学部",
        "dept": "经营学科",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2026-02-13"
      }
    ]
  },
  {
    "id": "山梨学院大学_1期_日语项目",
    "university": "山梨学院大学（1期）日语项目",
    "universityBase": "山梨学院大学日语项目",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-08",
    "applicationEndOnline": "2025-09-24",
    "applicationStartDoc": "2025-09-08",
    "applicationEndDoc": "2025-09-26",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10"
      },
      {
        "faculty": "经营学部",
        "dept": "经营学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-10"
      }
    ]
  },
  {
    "id": "山梨学院大学_2期_日语项目",
    "university": "山梨学院大学（2期）日语项目",
    "universityBase": "山梨学院大学日语项目",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-10",
    "applicationEndOnline": "2025-11-26",
    "applicationStartDoc": "2025-11-10",
    "applicationEndDoc": "2025-11-28",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-12"
      },
      {
        "faculty": "经营学部",
        "dept": "经营学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-12"
      }
    ]
  },
  {
    "id": "山梨学院大学_3期_日语项目",
    "university": "山梨学院大学（3期）日语项目",
    "universityBase": "山梨学院大学日语项目",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-13",
    "applicationEndOnline": "2026-01-28",
    "applicationStartDoc": "2026-01-13",
    "applicationEndDoc": "2026-01-30",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2025-02-13"
      },
      {
        "faculty": "经营学部",
        "dept": "经营学科",
        "examDate": "2026-02-07",
        "interviewDate": "2026-02-07",
        "resultDate": "2025-02-13"
      }
    ]
  },
  {
    "id": "山梨学院大学_4期_日语项目",
    "university": "山梨学院大学（4期）日语项目",
    "universityBase": "山梨学院大学日语项目",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-02-02",
    "applicationEndOnline": "2026-02-18",
    "applicationStartDoc": "2026-02-02",
    "applicationEndDoc": "2026-02-20",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "2026-02-27",
        "interviewDate": "2026-02-27",
        "resultDate": "2025-03-06"
      },
      {
        "faculty": "经营学部",
        "dept": "经营学科",
        "examDate": "2026-02-27",
        "interviewDate": "2026-02-27",
        "resultDate": "2025-03-06"
      }
    ]
  },
  {
    "id": "山梨学院大学_5期_日语项目",
    "university": "山梨学院大学（5期）日语项目",
    "universityBase": "山梨学院大学日语项目",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-02-23",
    "applicationEndOnline": "2026-03-07",
    "applicationStartDoc": "2026-02-23",
    "applicationEndDoc": "2026-03-09",
    "faculties": [
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "2026-03-11",
        "interviewDate": "2026-03-11",
        "resultDate": "2025-03-18"
      },
      {
        "faculty": "经营学部",
        "dept": "经营学科",
        "examDate": "2026-03-11",
        "interviewDate": "2026-03-11",
        "resultDate": "2025-03-18"
      }
    ]
  },
  {
    "id": "至诚馆大学_1期_",
    "university": "至诚馆大学（1期）",
    "universityBase": "至诚馆大学",
    "type": "私立",
    "region": "中国",
    "tier": "保底校",
    "applicationStartOnline": "2025-09-19",
    "applicationEndOnline": "2025-10-01",
    "applicationStartDoc": "2025-09-19",
    "applicationEndDoc": "2025-10-01",
    "faculties": [
      {
        "faculty": "现代社会学部",
        "dept": "现代社会学科",
        "examDate": "2025-10-11",
        "interviewDate": "2025-10-11",
        "resultDate": "2025-10-21"
      }
    ]
  },
  {
    "id": "至诚馆大学_2期_",
    "university": "至诚馆大学（2期）",
    "universityBase": "至诚馆大学",
    "type": "私立",
    "region": "中国",
    "tier": "保底校",
    "applicationStartOnline": "2025-10-17",
    "applicationEndOnline": "2025-10-29",
    "applicationStartDoc": "2025-10-17",
    "applicationEndDoc": "2025-10-29",
    "faculties": [
      {
        "faculty": "现代社会学部",
        "dept": "现代社会学科",
        "examDate": "2025-11-08",
        "interviewDate": "2025-11-08",
        "resultDate": "2025-11-18"
      }
    ]
  },
  {
    "id": "至诚馆大学_3期_",
    "university": "至诚馆大学（3期）",
    "universityBase": "至诚馆大学",
    "type": "私立",
    "region": "中国",
    "tier": "保底校",
    "applicationStartOnline": "2025-11-14",
    "applicationEndOnline": "2025-11-26",
    "applicationStartDoc": "2025-11-14",
    "applicationEndDoc": "2025-11-26",
    "faculties": [
      {
        "faculty": "现代社会学部",
        "dept": "现代社会学科",
        "examDate": "2025-12-06",
        "interviewDate": "2025-12-06",
        "resultDate": "2025-12-16"
      }
    ]
  },
  {
    "id": "至诚馆大学_4期_",
    "university": "至诚馆大学（4期）",
    "universityBase": "至诚馆大学",
    "type": "私立",
    "region": "中国",
    "tier": "保底校",
    "applicationStartOnline": "2025-12-22",
    "applicationEndOnline": "2026-01-14",
    "applicationStartDoc": "2025-12-22",
    "applicationEndDoc": "2026-01-14",
    "faculties": [
      {
        "faculty": "现代社会学部",
        "dept": "现代社会学科",
        "examDate": "2026-01-24",
        "interviewDate": "2026-01-24",
        "resultDate": "2026-02-03"
      }
    ]
  },
  {
    "id": "至诚馆大学_5期_",
    "university": "至诚馆大学（5期）",
    "universityBase": "至诚馆大学",
    "type": "私立",
    "region": "中国",
    "tier": "保底校",
    "applicationStartOnline": "2026-01-26",
    "applicationEndOnline": "2026-02-06",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-02-06",
    "faculties": [
      {
        "faculty": "现代社会学部",
        "dept": "现代社会学科",
        "examDate": "2026-02-14",
        "interviewDate": "2026-02-14",
        "resultDate": "2026-02-24"
      },
      {
        "faculty": "现代社会学部",
        "dept": "现代社会学科",
        "examDate": "2026-03-07",
        "interviewDate": "2026-03-07",
        "resultDate": "2026-03-13"
      }
    ]
  },
  {
    "id": "东京福祉大学_1期_",
    "university": "东京福祉大学（1期）",
    "universityBase": "东京福祉大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-08",
    "applicationEndOnline": "2025-09-24",
    "applicationStartDoc": "2025-09-08",
    "applicationEndDoc": "2025-09-24",
    "faculties": [
      {
        "faculty": "社会福祉学部",
        "dept": "社会福祉学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-11"
      },
      {
        "faculty": "保育儿童学部",
        "dept": "保育儿童学科",
        "examDate": "2025-10-04",
        "interviewDate": "2025-10-04",
        "resultDate": "2025-10-11"
      }
    ]
  },
  {
    "id": "东京福祉大学_2期_",
    "university": "东京福祉大学（2期）",
    "universityBase": "东京福祉大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-29",
    "applicationEndOnline": "2025-10-22",
    "applicationStartDoc": "2025-09-29",
    "applicationEndDoc": "2025-10-22",
    "faculties": [
      {
        "faculty": "社会福祉学部",
        "dept": "社会福祉学科",
        "examDate": "2025-11-01",
        "interviewDate": "2025-11-01",
        "resultDate": "2025-11-08"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科",
        "examDate": "2025-11-01",
        "interviewDate": "2025-11-01",
        "resultDate": "2025-11-08"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2025-11-01",
        "interviewDate": "2025-11-01",
        "resultDate": "2025-11-08"
      },
      {
        "faculty": "保育儿童学部",
        "dept": "保育儿童学科",
        "examDate": "2025-11-01",
        "interviewDate": "2025-11-01",
        "resultDate": "2025-11-08"
      }
    ]
  },
  {
    "id": "东京福祉大学_3期_",
    "university": "东京福祉大学（3期）",
    "universityBase": "东京福祉大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-10-27",
    "applicationEndOnline": "2025-11-19",
    "applicationStartDoc": "2025-10-27",
    "applicationEndDoc": "2025-11-19",
    "faculties": [
      {
        "faculty": "社会福祉学部",
        "dept": "社会福祉学科",
        "examDate": "2025-11-29",
        "interviewDate": "2025-11-29",
        "resultDate": "2025-12-06"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科",
        "examDate": "2025-11-29",
        "interviewDate": "2025-11-29",
        "resultDate": "2025-12-06"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2025-11-29",
        "interviewDate": "2025-11-29",
        "resultDate": "2025-12-06"
      },
      {
        "faculty": "保育儿童学部",
        "dept": "保育儿童学科",
        "examDate": "2025-11-29",
        "interviewDate": "2025-11-29",
        "resultDate": "2025-12-06"
      }
    ]
  },
  {
    "id": "东京福祉大学_4期_",
    "university": "东京福祉大学（4期）",
    "universityBase": "东京福祉大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-25",
    "applicationEndOnline": "2026-01-21",
    "applicationStartDoc": "2025-11-25",
    "applicationEndDoc": "2026-01-21",
    "faculties": [
      {
        "faculty": "社会福祉学部",
        "dept": "社会福祉学科",
        "examDate": "2026-01-31",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-07"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科",
        "examDate": "2026-01-31",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-07"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2026-01-31",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-07"
      },
      {
        "faculty": "保育儿童学部",
        "dept": "保育儿童学科",
        "examDate": "2026-01-31",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-07"
      }
    ]
  },
  {
    "id": "东京福祉大学_5期_",
    "university": "东京福祉大学（5期）",
    "universityBase": "东京福祉大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-26",
    "applicationEndOnline": "2026-02-10",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-02-10",
    "faculties": [
      {
        "faculty": "社会福祉学部",
        "dept": "社会福祉学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-28"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-28"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-28"
      },
      {
        "faculty": "保育儿童学部",
        "dept": "保育儿童学科",
        "examDate": "2026-02-21",
        "interviewDate": "2026-02-21",
        "resultDate": "2026-02-28"
      }
    ]
  },
  {
    "id": "东京福祉大学_6期_",
    "university": "东京福祉大学（6期）",
    "universityBase": "东京福祉大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-02-16",
    "applicationEndOnline": "2026-02-25",
    "applicationStartDoc": "2026-02-16",
    "applicationEndDoc": "2026-02-25",
    "faculties": [
      {
        "faculty": "社会福祉学部",
        "dept": "社会福祉学科",
        "examDate": "2026-03-07",
        "interviewDate": "2026-03-07",
        "resultDate": "2026-03-14"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科",
        "examDate": "2026-03-07",
        "interviewDate": "2026-03-07",
        "resultDate": "2026-03-14"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2026-03-07",
        "interviewDate": "2026-03-07",
        "resultDate": "2026-03-14"
      },
      {
        "faculty": "保育儿童学部",
        "dept": "保育儿童学科",
        "examDate": "2026-03-07",
        "interviewDate": "2026-03-07",
        "resultDate": "2026-03-14"
      }
    ]
  },
  {
    "id": "东京福祉大学_7期_",
    "university": "东京福祉大学（7期）",
    "universityBase": "东京福祉大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-03-02",
    "applicationEndOnline": "2026-03-10",
    "applicationStartDoc": "2026-03-02",
    "applicationEndDoc": "2026-03-10",
    "faculties": [
      {
        "faculty": "社会福祉学部",
        "dept": "社会福祉学科",
        "examDate": "2026-03-18",
        "interviewDate": "2026-03-18",
        "resultDate": "2026-03-21"
      },
      {
        "faculty": "教育学部",
        "dept": "教育学科",
        "examDate": "2026-03-18",
        "interviewDate": "2026-03-18",
        "resultDate": "2026-03-21"
      },
      {
        "faculty": "心理学部",
        "dept": "心理学科",
        "examDate": "2026-03-18",
        "interviewDate": "2026-03-18",
        "resultDate": "2026-03-21"
      },
      {
        "faculty": "保育儿童学部",
        "dept": "保育儿童学科",
        "examDate": "2026-03-18",
        "interviewDate": "2026-03-18",
        "resultDate": "2026-03-21"
      }
    ]
  },
  {
    "id": "東京経済大学",
    "university": "東京経済大学",
    "universityBase": "東京経済大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-10",
    "applicationEndOnline": "2025-11-14",
    "applicationStartDoc": "2025-11-10",
    "applicationEndDoc": "2025-11-14",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "経済学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "経済学部",
        "dept": "国際経済学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "経営学部",
        "dept": "経営学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "経営学部",
        "dept": "流通マーケティング学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "コミュニケーション学部",
        "dept": "メーデイア社会学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "コミュニケーション学部",
        "dept": "国際コミュニケーション学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09"
      },
      {
        "faculty": "現代法学部",
        "dept": "現代法学科",
        "examDate": "",
        "interviewDate": "2025-12-07",
        "resultDate": "2026-01-09"
      }
    ]
  },
  {
    "id": "成蹊大学",
    "university": "成蹊大学",
    "universityBase": "成蹊大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-09-24",
    "applicationEndOnline": "2025-10-08",
    "applicationStartDoc": "2025-09-24",
    "applicationEndDoc": "2025-10-08",
    "faculties": [
      {
        "faculty": "経済学部",
        "dept": "現代経済学科",
        "examDate": "2025-11-15",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      },
      {
        "faculty": "経営学部",
        "dept": "総合経営学科",
        "examDate": "2025-11-15",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      },
      {
        "faculty": "法学部",
        "dept": "法律学科",
        "examDate": "2025-11-15",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      },
      {
        "faculty": "法学部",
        "dept": "政治学科",
        "examDate": "2025-11-15",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      },
      {
        "faculty": "文学部",
        "dept": "英語英米文学科",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      },
      {
        "faculty": "文学部",
        "dept": "日本文学科",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      },
      {
        "faculty": "文学部",
        "dept": "国際文学科",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      },
      {
        "faculty": "文学部",
        "dept": "現代社会学科",
        "examDate": "",
        "interviewDate": "2025-11-15",
        "resultDate": "2025-11-21"
      }
    ]
  },
  {
    "id": "山梨大学",
    "university": "山梨大学",
    "universityBase": "山梨大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": [
      {
        "faculty": "工学部",
        "dept": "クリーンエネルギー化学",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "工学部",
        "dept": "応用化学",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "工学部",
        "dept": "土木環境工学",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "工学部",
        "dept": "コンピュータ理工学",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "工学部",
        "dept": "機械工学",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "工学部",
        "dept": "メカトロニクス",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      }
    ]
  },
  {
    "id": "北海道教育大学",
    "university": "北海道教育大学",
    "universityBase": "北海道教育大学",
    "type": "私立",
    "region": "北海道",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-26",
    "applicationEndOnline": "2026-02-04",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-02-04",
    "faculties": [
      {
        "faculty": "札幌校",
        "dept": "学校教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "札幌校",
        "dept": "特別支援教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "札幌校",
        "dept": "言語・社会教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "札幌校",
        "dept": "理数教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "札幌校",
        "dept": "生活創造教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "旭川校",
        "dept": "教育発達専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "旭川校",
        "dept": "国語教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "旭川校",
        "dept": "英語教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "旭川校",
        "dept": "社会科教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "旭川校",
        "dept": "数学教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "旭川校",
        "dept": "理科教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "旭川校",
        "dept": "生活・技術教育専攻",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "釧路校",
        "dept": "地域学校教育実践専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-07"
      },
      {
        "faculty": "函館校",
        "dept": "地域協働専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-07"
      }
    ]
  },
  {
    "id": "弘前大学",
    "university": "弘前大学",
    "universityBase": "弘前大学",
    "type": "私立",
    "region": "东北",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-26",
    "applicationEndOnline": "2026-02-04",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-02-04",
    "faculties": [
      {
        "faculty": "人文社会科学部",
        "dept": "人文社会科学部",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "教育学部",
        "dept": "初等中等教育専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "教育学部",
        "dept": "特別支援教育専攻",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "教育学部",
        "dept": "養護教諭養成課程",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      }
    ]
  },
  {
    "id": "岩手大学",
    "university": "岩手大学",
    "universityBase": "岩手大学",
    "type": "私立",
    "region": "东北",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-26",
    "applicationEndOnline": "2026-02-04",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-02-04",
    "faculties": [
      {
        "faculty": "人文社会科学部",
        "dept": "人間文化課程",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "人文社会科学部",
        "dept": "地域政策課程",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      }
    ]
  },
  {
    "id": "秋田大学",
    "university": "秋田大学",
    "universityBase": "秋田大学",
    "type": "私立",
    "region": "东北",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-17",
    "applicationEndOnline": "2025-12-19",
    "applicationStartDoc": "2025-12-17",
    "applicationEndDoc": "2025-12-19",
    "faculties": [
      {
        "faculty": "国際資源学部",
        "dept": "資源政策コース",
        "examDate": "2026-01-23",
        "interviewDate": "2026-01-23",
        "resultDate": "2026-02-11"
      },
      {
        "faculty": "国際資源学部",
        "dept": "資源地球科学コース",
        "examDate": "2026-01-23",
        "interviewDate": "2026-01-23",
        "resultDate": "2026-02-11"
      },
      {
        "faculty": "国際資源学部",
        "dept": "資源開発環境コース",
        "examDate": "2026-01-23",
        "interviewDate": "2026-01-23",
        "resultDate": "2026-02-11"
      },
      {
        "faculty": "教育文化学部",
        "dept": "初等中等教育コース一般型",
        "examDate": "2026-01-23",
        "interviewDate": "2026-01-23",
        "resultDate": "2026-02-11"
      },
      {
        "faculty": "教育文化学部",
        "dept": "初等中等教育コース英语型",
        "examDate": "2026-01-23",
        "interviewDate": "2026-01-23",
        "resultDate": "2026-02-11"
      },
      {
        "faculty": "教育文化学部",
        "dept": "特別支援教育コース",
        "examDate": "2026-01-23",
        "interviewDate": "2026-01-23",
        "resultDate": "2026-02-11"
      },
      {
        "faculty": "教育文化学部",
        "dept": "こども発達コース",
        "examDate": "2026-01-23",
        "interviewDate": "2026-01-23",
        "resultDate": "2026-02-11"
      },
      {
        "faculty": "教育文化学部",
        "dept": "地域文化学科",
        "examDate": "2026-01-23",
        "interviewDate": "2026-01-23",
        "resultDate": "2026-02-11"
      }
    ]
  },
  {
    "id": "山形大学",
    "university": "山形大学",
    "universityBase": "山形大学",
    "type": "私立",
    "region": "东北",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-12",
    "applicationEndOnline": "2025-12-23",
    "applicationStartDoc": "2025-12-19",
    "applicationEndDoc": "2025-12-23",
    "faculties": [
      {
        "faculty": "人文社会科学部",
        "dept": "人间文化コース",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-06"
      },
      {
        "faculty": "人文社会科学部",
        "dept": "综合法律・地域公共政策・经济管理コース",
        "examDate": "",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-06"
      }
    ]
  },
  {
    "id": "福岛大学",
    "university": "福岛大学",
    "universityBase": "福岛大学",
    "type": "私立",
    "region": "东北",
    "tier": "中位校",
    "applicationStartOnline": "2025-11-29",
    "applicationEndOnline": "2025-12-02",
    "applicationStartDoc": "2025-12-01",
    "applicationEndDoc": "2025-12-04",
    "faculties": [
      {
        "faculty": "人間発達文化学類",
        "dept": "教育実践コース",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "人間発達文化学類",
        "dept": "心理学・幼児教育コース",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "人間発達文化学類",
        "dept": "特別支援・生活科学コース",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "人間発達文化学類",
        "dept": "人文科学コース",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "人間発達文化学類",
        "dept": "数理自然科学コース",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "行政政策学類",
        "dept": "地域政策と法コース",
        "examDate": "",
        "interviewDate": "2026-02-12",
        "resultDate": "2026-02-19"
      },
      {
        "faculty": "行政政策学類",
        "dept": "地域社会と文化コース",
        "examDate": "",
        "interviewDate": "2026-02-12",
        "resultDate": "2026-02-19"
      },
      {
        "faculty": "経済経営学類",
        "dept": "経済学コース",
        "examDate": "2026-01-31",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-10"
      },
      {
        "faculty": "経済経営学類",
        "dept": "経営学コース",
        "examDate": "2026-01-31",
        "interviewDate": "2026-01-31",
        "resultDate": "2026-02-10"
      }
    ]
  },
  {
    "id": "茨城大学",
    "university": "茨城大学",
    "universityBase": "茨城大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-10",
    "applicationEndOnline": "2026-01-22",
    "applicationStartDoc": "2026-01-20",
    "applicationEndDoc": "2026-01-22",
    "faculties": [
      {
        "faculty": "人文社会科学部",
        "dept": "现代社会学科",
        "examDate": "",
        "interviewDate": "2026-02-14",
        "resultDate": "2026-02-20"
      },
      {
        "faculty": "人文社会科学部",
        "dept": "法律经济学科",
        "examDate": "",
        "interviewDate": "2026-02-14",
        "resultDate": "2026-02-20"
      },
      {
        "faculty": "人文社会科学部",
        "dept": "人间文化学科",
        "examDate": "",
        "interviewDate": "2026-02-14",
        "resultDate": "2026-02-20"
      },
      {
        "faculty": "教育学部",
        "dept": "学校教育教員養成課程教科教育コース",
        "examDate": "",
        "interviewDate": "2026-02-14",
        "resultDate": "2026-02-20"
      },
      {
        "faculty": "教育学部",
        "dept": "養護教諭養成課程",
        "examDate": "",
        "interviewDate": "2026-02-14",
        "resultDate": "2026-02-20"
      }
    ]
  },
  {
    "id": "宇都宮大学",
    "university": "宇都宮大学",
    "universityBase": "宇都宮大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-05",
    "applicationEndOnline": "2026-01-07",
    "applicationStartDoc": "2026-01-05",
    "applicationEndDoc": "2026-01-07",
    "faculties": [
      {
        "faculty": "国际学部",
        "dept": "国际学科",
        "examDate": "2026-01-27",
        "interviewDate": "2026-01-27",
        "resultDate": "2026-02-11"
      }
    ]
  },
  {
    "id": "群馬大学",
    "university": "群馬大学",
    "universityBase": "群馬大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-26",
    "applicationEndOnline": "2026-02-04",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-02-04",
    "faculties": [
      {
        "faculty": "共同教育学部",
        "dept": "学校教育教員養成課程",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-07"
      }
    ]
  },
  {
    "id": "东京学艺大学",
    "university": "东京学艺大学",
    "universityBase": "东京学艺大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2025-12-09",
    "applicationEndOnline": "2025-12-18",
    "applicationStartDoc": "2025-12-16",
    "applicationEndDoc": "2025-12-18",
    "faculties": [
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ａ 類 国 語 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ａ 類 社 会 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ａ 類 家 庭 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ａ 類 英 語 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ａ類現代教育実践コース",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ａ 類 幼 児 教 育 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ｂ 類 国 語 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ｂ 類 社 会 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ｂ 類 家 庭 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ｂ 類 英 語 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ｃ 類",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "学校教育教員養成課程",
        "dept": "Ｄ 類 養 護 教 育 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "教育支援課程",
        "dept": "Ｅ類生涯学習・文化遺産教育コース",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "教育支援課程",
        "dept": "Ｅ 類 カ ウ ン セ リ ン グ コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "教育支援課程",
        "dept": "Ｅ類ソーシャルワークコース",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "教育支援課程",
        "dept": "Ｅ 類 多 文 化 共 生 教 育 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "教育支援課程",
        "dept": "Ｅ 類 情 報 教 育 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "教育支援課程",
        "dept": "Ｅ 類 表 現 教 育 コ ー ス",
        "examDate": "2026-02-25",
        "interviewDate": "2026-02-25",
        "resultDate": "2026-03-06"
      },
      {
        "faculty": "教育支援課程",
        "dept": "Ｅ 類 生 涯 ス ポ ー ツ コ ー ス",
        "examDate": "2026-02-26",
        "interviewDate": "2026-02-26",
        "resultDate": "2026-03-06"
      }
    ]
  },
  {
    "id": "东京艺术大学",
    "university": "东京艺术大学",
    "universityBase": "东京艺术大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-26",
    "applicationEndOnline": "2026-02-04",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "",
    "faculties": [
      {
        "faculty": "美術学部",
        "dept": "絵画科日本画専攻",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "美術学部",
        "dept": "絵画科油画専攻",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "美術学部",
        "dept": "彫刻科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "美術学部",
        "dept": "工芸科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "美術学部",
        "dept": "デザイン科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "美術学部",
        "dept": "建築科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "美術学部",
        "dept": "先端芸術表現科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "美術学部",
        "dept": "芸術学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "音楽学部",
        "dept": "作曲科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "音楽学部",
        "dept": "声楽科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "音楽学部",
        "dept": "器楽科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "音楽学部",
        "dept": "指揮科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "音楽学部",
        "dept": "邦楽科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "音楽学部",
        "dept": "楽理科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      }
    ]
  },
  {
    "id": "新潟大学",
    "university": "新潟大学",
    "universityBase": "新潟大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "2026-01-19",
    "applicationEndOnline": "2026-01-29",
    "applicationStartDoc": "2026-01-26",
    "applicationEndDoc": "2026-01-29",
    "faculties": [
      {
        "faculty": "人文学部",
        "dept": "人文学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "法学部",
        "dept": "法学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "経済科学部",
        "dept": "総合経済学科",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      },
      {
        "faculty": "医学部",
        "dept": "保健学科看護学専攻",
        "examDate": "",
        "interviewDate": "",
        "resultDate": ""
      }
    ]
  }
,
  {
    "id": "明治大学",
    "university": "明治大学",
    "universityBase": "明治大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "明治大学(国外在住者）",
    "university": "明治大学(国外在住者）",
    "universityBase": "明治大学(国外在住者）",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "立教大学",
    "university": "立教大学",
    "universityBase": "立教大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "关西大学",
    "university": "关西大学",
    "universityBase": "关西大学",
    "type": "私立",
    "region": "关西",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "关西学院大学",
    "university": "关西学院大学",
    "universityBase": "关西学院大学",
    "type": "私立",
    "region": "关西",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "同志社大学",
    "university": "同志社大学",
    "universityBase": "同志社大学",
    "type": "私立",
    "region": "关西",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "立命馆大学",
    "university": "立命馆大学",
    "universityBase": "立命馆大学",
    "type": "私立",
    "region": "关西",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "日本大学",
    "university": "日本大学",
    "universityBase": "日本大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "京都产业大学",
    "university": "京都产业大学",
    "universityBase": "京都产业大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "甲南大学",
    "university": "甲南大学",
    "universityBase": "甲南大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "法政大学",
    "university": "法政大学",
    "universityBase": "法政大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "近畿大学",
    "university": "近畿大学",
    "universityBase": "近畿大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东海大学",
    "university": "东海大学",
    "universityBase": "东海大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "武藏野大学",
    "university": "武藏野大学",
    "universityBase": "武藏野大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "筑波大学",
    "university": "筑波大学",
    "universityBase": "筑波大学",
    "type": "国立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "国士馆大学",
    "university": "国士馆大学",
    "universityBase": "国士馆大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "目白大学",
    "university": "目白大学",
    "universityBase": "目白大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "目白大学",
    "university": "目白大学",
    "universityBase": "目白大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东洋大学",
    "university": "东洋大学",
    "universityBase": "东洋大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "明治学院大学",
    "university": "明治学院大学",
    "universityBase": "明治学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大东文化大学",
    "university": "大东文化大学",
    "universityBase": "大东文化大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "帝京大学",
    "university": "帝京大学",
    "universityBase": "帝京大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "拓殖大学",
    "university": "拓殖大学",
    "universityBase": "拓殖大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "亚细亚大学",
    "university": "亚细亚大学",
    "universityBase": "亚细亚大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "龙谷大学",
    "university": "龙谷大学",
    "universityBase": "龙谷大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "明海大学A日程）",
    "university": "明海大学A日程）",
    "universityBase": "明海大学A日程）",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "骏河台大学",
    "university": "骏河台大学",
    "universityBase": "骏河台大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "樱美林大学",
    "university": "樱美林大学",
    "universityBase": "樱美林大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "圣学院大学",
    "university": "圣学院大学",
    "universityBase": "圣学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "千叶商科大学",
    "university": "千叶商科大学",
    "universityBase": "千叶商科大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "横滨商科大学",
    "university": "横滨商科大学",
    "universityBase": "横滨商科大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "武藏大学",
    "university": "武藏大学",
    "universityBase": "武藏大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "专修大学",
    "university": "专修大学",
    "universityBase": "专修大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "城西大学",
    "university": "城西大学",
    "universityBase": "城西大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "江户川大学",
    "university": "江户川大学",
    "universityBase": "江户川大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "横滨市立大学",
    "university": "横滨市立大学",
    "universityBase": "横滨市立大学",
    "type": "公立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "广岛大学",
    "university": "广岛大学",
    "universityBase": "广岛大学",
    "type": "国立",
    "region": "中国",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "中央学院大学",
    "university": "中央学院大学",
    "universityBase": "中央学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "多摩大学",
    "university": "多摩大学",
    "universityBase": "多摩大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "東京富士大学",
    "university": "東京富士大学",
    "universityBase": "東京富士大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "埼玉工业大学",
    "university": "埼玉工业大学",
    "universityBase": "埼玉工业大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东京情报大学",
    "university": "东京情报大学",
    "universityBase": "东京情报大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "国际基督教大学",
    "university": "国际基督教大学",
    "universityBase": "国际基督教大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "帝京平成大学",
    "university": "帝京平成大学",
    "universityBase": "帝京平成大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "西武文理大学",
    "university": "西武文理大学",
    "universityBase": "西武文理大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "山梨学院大学中文项目",
    "university": "山梨学院大学中文项目",
    "universityBase": "山梨学院大学中文项目",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "山梨学院大学日语项目",
    "university": "山梨学院大学日语项目",
    "universityBase": "山梨学院大学日语项目",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "至诚馆大学",
    "university": "至诚馆大学",
    "universityBase": "至诚馆大学",
    "type": "私立",
    "region": "中国",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东京福祉大学",
    "university": "东京福祉大学",
    "universityBase": "东京福祉大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "爱知县立大学",
    "university": "爱知县立大学",
    "universityBase": "爱知县立大学",
    "type": "公立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "爱媛大学",
    "university": "爱媛大学",
    "universityBase": "爱媛大学",
    "type": "国立",
    "region": "四国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "爱知东邦大学",
    "university": "爱知东邦大学",
    "universityBase": "爱知东邦大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "爱知教育大学",
    "university": "爱知教育大学",
    "universityBase": "爱知教育大学",
    "type": "国立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "爱国学园大学",
    "university": "爱国学园大学",
    "universityBase": "爱国学园大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "爱知文教大学",
    "university": "爱知文教大学",
    "universityBase": "爱知文教大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "爱知大学",
    "university": "爱知大学",
    "universityBase": "爱知大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "爱知学院大学",
    "university": "爱知学院大学",
    "universityBase": "爱知学院大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "爱知学泉大学",
    "university": "爱知学泉大学",
    "universityBase": "爱知学泉大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "爱知工科大学",
    "university": "爱知工科大学",
    "universityBase": "爱知工科大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "爱知工业大学",
    "university": "爱知工业大学",
    "universityBase": "爱知工业大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "爱知产业大学",
    "university": "爱知产业大学",
    "universityBase": "爱知产业大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "爱知淑德大学",
    "university": "爱知淑德大学",
    "universityBase": "爱知淑德大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "安田女子大学",
    "university": "安田女子大学",
    "universityBase": "安田女子大学",
    "type": "私立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "北洋大学",
    "university": "北洋大学",
    "universityBase": "北洋大学",
    "type": "私立",
    "region": "北海道",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "八户学院大学",
    "university": "八户学院大学",
    "universityBase": "八户学院大学",
    "type": "私立",
    "region": "东北",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "兵库教育大学",
    "university": "兵库教育大学",
    "universityBase": "兵库教育大学",
    "type": "国立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "北陆大学",
    "university": "北陆大学",
    "universityBase": "北陆大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "阪南大学",
    "university": "阪南大学",
    "universityBase": "阪南大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "宝塚大学",
    "university": "宝塚大学",
    "universityBase": "宝塚大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "兵库大学",
    "university": "兵库大学",
    "universityBase": "兵库大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "北九州市立大学",
    "university": "北九州市立大学",
    "universityBase": "北九州市立大学",
    "type": "公立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "北亚大学",
    "university": "北亚大学",
    "universityBase": "北亚大学",
    "type": "私立",
    "region": "东北",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "白鸥大学",
    "university": "白鸥大学",
    "universityBase": "白鸥大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "别府大学",
    "university": "别府大学",
    "universityBase": "别府大学",
    "type": "私立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "兵库县立大学",
    "university": "兵库县立大学",
    "universityBase": "兵库县立大学",
    "type": "公立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "八户工业大学",
    "university": "八户工业大学",
    "universityBase": "八户工业大学",
    "type": "私立",
    "region": "东北",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "北星学园大学",
    "university": "北星学园大学",
    "universityBase": "北星学园大学",
    "type": "私立",
    "region": "北海道",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "北海学园大学",
    "university": "北海学园大学",
    "universityBase": "北海学园大学",
    "type": "私立",
    "region": "北海道",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "北海商科大学",
    "university": "北海商科大学",
    "universityBase": "北海商科大学",
    "type": "私立",
    "region": "北海道",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "北海道科学大学",
    "university": "北海道科学大学",
    "universityBase": "北海道科学大学",
    "type": "私立",
    "region": "北海道",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "北海道情报大学",
    "university": "北海道情报大学",
    "universityBase": "北海道情报大学",
    "type": "私立",
    "region": "北海道",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "北海道文教大学",
    "university": "北海道文教大学",
    "universityBase": "北海道文教大学",
    "type": "私立",
    "region": "北海道",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "北里大学",
    "university": "北里大学",
    "universityBase": "北里大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "白百合女子大学",
    "university": "白百合女子大学",
    "universityBase": "白百合女子大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "比治山大学",
    "university": "比治山大学",
    "universityBase": "比治山大学",
    "type": "私立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "北见工业大学",
    "university": "北见工业大学",
    "universityBase": "北见工业大学",
    "type": "国立",
    "region": "北海道",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "产业能率大学",
    "university": "产业能率大学",
    "universityBase": "产业能率大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "朝日大学",
    "university": "朝日大学",
    "universityBase": "朝日大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "川村学园女子大学",
    "university": "川村学园女子大学",
    "universityBase": "川村学园女子大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "常磐大学",
    "university": "常磐大学",
    "universityBase": "常磐大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "崇城大学",
    "university": "崇城大学",
    "universityBase": "崇城大学",
    "type": "私立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "冲绳大学",
    "university": "冲绳大学",
    "universityBase": "冲绳大学",
    "type": "私立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "冲绳国际大学",
    "university": "冲绳国际大学",
    "universityBase": "冲绳国际大学",
    "type": "私立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "茨城基督教大学",
    "university": "茨城基督教大学",
    "universityBase": "茨城基督教大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "仓敷作阳大学",
    "university": "仓敷作阳大学",
    "universityBase": "仓敷作阳大学",
    "type": "私立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大阪樟荫女子大学",
    "university": "大阪樟荫女子大学",
    "universityBase": "大阪樟荫女子大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大阪女学院大学",
    "university": "大阪女学院大学",
    "universityBase": "大阪女学院大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "岛根县立大学",
    "university": "岛根县立大学",
    "universityBase": "岛根县立大学",
    "type": "公立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东邦大学",
    "university": "东邦大学",
    "universityBase": "东邦大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东洋学园大学",
    "university": "东洋学园大学",
    "universityBase": "东洋学园大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大妻女子大学",
    "university": "大妻女子大学",
    "universityBase": "大妻女子大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东海学院大学",
    "university": "东海学院大学",
    "universityBase": "东海学院大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "帝塚山大学",
    "university": "帝塚山大学",
    "universityBase": "帝塚山大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东京农工大学",
    "university": "东京农工大学",
    "universityBase": "东京农工大学",
    "type": "国立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东京海洋大学",
    "university": "东京海洋大学",
    "universityBase": "东京海洋大学",
    "type": "国立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "电气通信大学",
    "university": "电气通信大学",
    "universityBase": "电气通信大学",
    "type": "国立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东亚大学",
    "university": "东亚大学",
    "universityBase": "东亚大学",
    "type": "私立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "德岛文理大学",
    "university": "德岛文理大学",
    "universityBase": "德岛文理大学",
    "type": "私立",
    "region": "四国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "岛根大学",
    "university": "岛根大学",
    "universityBase": "岛根大学",
    "type": "国立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东日本国际大学",
    "university": "东日本国际大学",
    "universityBase": "东日本国际大学",
    "type": "私立",
    "region": "东北",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "带广畜产大学",
    "university": "带广畜产大学",
    "universityBase": "带广畜产大学",
    "type": "国立",
    "region": "北海道",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大分大学",
    "university": "大分大学",
    "universityBase": "大分大学",
    "type": "国立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东北学院大学",
    "university": "东北学院大学",
    "universityBase": "东北学院大学",
    "type": "私立",
    "region": "东北",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东北工业大学",
    "university": "东北工业大学",
    "universityBase": "东北工业大学",
    "type": "私立",
    "region": "东北",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东北福祉大学",
    "university": "东北福祉大学",
    "universityBase": "东北福祉大学",
    "type": "私立",
    "region": "东北",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东北公益文科大学",
    "university": "东北公益文科大学",
    "universityBase": "东北公益文科大学",
    "type": "私立",
    "region": "东北",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大同大学",
    "university": "大同大学",
    "universityBase": "大同大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大谷大学",
    "university": "大谷大学",
    "universityBase": "大谷大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大阪大谷大学",
    "university": "大阪大谷大学",
    "universityBase": "大阪大谷大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东海学园大学",
    "university": "东海学园大学",
    "universityBase": "东海学园大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东京成德大学",
    "university": "东京成德大学",
    "universityBase": "东京成德大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东京家政学院大学",
    "university": "东京家政学院大学",
    "universityBase": "东京家政学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "第一工科大学",
    "university": "第一工科大学",
    "universityBase": "第一工科大学",
    "type": "私立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东京科学大学",
    "university": "东京科学大学",
    "universityBase": "东京科学大学",
    "type": "国立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大阪教育大学",
    "university": "大阪教育大学",
    "universityBase": "大阪教育大学",
    "type": "国立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大阪学院大学",
    "university": "大阪学院大学",
    "universityBase": "大阪学院大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大阪观光大学",
    "university": "大阪观光大学",
    "universityBase": "大阪观光大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大阪经济大学",
    "university": "大阪经济大学",
    "universityBase": "大阪经济大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大阪经济法科大学",
    "university": "大阪经济法科大学",
    "universityBase": "大阪经济法科大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大阪工业大学",
    "university": "大阪工业大学",
    "universityBase": "大阪工业大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大阪国际大学",
    "university": "大阪国际大学",
    "universityBase": "大阪国际大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大阪产业大学",
    "university": "大阪产业大学",
    "universityBase": "大阪产业大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大阪商业大学",
    "university": "大阪商业大学",
    "universityBase": "大阪商业大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大阪成蹊大学",
    "university": "大阪成蹊大学",
    "universityBase": "大阪成蹊大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大阪电气通信大学",
    "university": "大阪电气通信大学",
    "universityBase": "大阪电气通信大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东洋英和女学院大学",
    "university": "东洋英和女学院大学",
    "universityBase": "东洋英和女学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "帝京科学大学",
    "university": "帝京科学大学",
    "universityBase": "帝京科学大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东大阪大学",
    "university": "东大阪大学",
    "universityBase": "东大阪大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大和大学",
    "university": "大和大学",
    "universityBase": "大和大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "大手前大学",
    "university": "大手前大学",
    "universityBase": "大手前大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "富山大学",
    "university": "富山大学",
    "universityBase": "富山大学",
    "type": "国立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "福井大学",
    "university": "福井大学",
    "universityBase": "福井大学",
    "type": "国立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "丰桥技术科学大学",
    "university": "丰桥技术科学大学",
    "universityBase": "丰桥技术科学大学",
    "type": "国立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "富山国际大学",
    "university": "富山国际大学",
    "universityBase": "富山国际大学",
    "type": "公立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "福井工业大学",
    "university": "福井工业大学",
    "universityBase": "福井工业大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "福冈女学院大学",
    "university": "福冈女学院大学",
    "universityBase": "福冈女学院大学",
    "type": "私立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "福冈教育大学",
    "university": "福冈教育大学",
    "universityBase": "福冈教育大学",
    "type": "国立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "丰桥创造大学",
    "university": "丰桥创造大学",
    "universityBase": "丰桥创造大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "佛教大学",
    "university": "佛教大学",
    "universityBase": "佛教大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "菲莉斯女学院大学",
    "university": "菲莉斯女学院大学",
    "universityBase": "菲莉斯女学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "福山大学",
    "university": "福山大学",
    "universityBase": "福山大学",
    "type": "私立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "富山县立大学",
    "university": "富山县立大学",
    "universityBase": "富山县立大学",
    "type": "公立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "福井县立大学",
    "university": "福井县立大学",
    "universityBase": "福井县立大学",
    "type": "公立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "富士大学",
    "university": "富士大学",
    "universityBase": "富士大学",
    "type": "私立",
    "region": "东北",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "福山平成大学",
    "university": "福山平成大学",
    "universityBase": "福山平成大学",
    "type": "私立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "福山市立大学",
    "university": "福山市立大学",
    "universityBase": "福山市立大学",
    "type": "公立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "福冈县立大学",
    "university": "福冈县立大学",
    "universityBase": "福冈县立大学",
    "type": "公立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "福冈女子大学",
    "university": "福冈女子大学",
    "universityBase": "福冈女子大学",
    "type": "公立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "高崎健康福祉大学",
    "university": "高崎健康福祉大学",
    "universityBase": "高崎健康福祉大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "广岛国际学院大学",
    "university": "广岛国际学院大学",
    "universityBase": "广岛国际学院大学",
    "type": "私立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "广岛都市学园大学",
    "university": "广岛都市学园大学",
    "universityBase": "广岛都市学园大学",
    "type": "私立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "公立诹访东京理科大学",
    "university": "公立诹访东京理科大学",
    "universityBase": "公立诹访东京理科大学",
    "type": "公立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "关东学院大学",
    "university": "关东学院大学",
    "universityBase": "关东学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "关西外国语大学",
    "university": "关西外国语大学",
    "universityBase": "关西外国语大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "关西国际大学",
    "university": "关西国际大学",
    "universityBase": "关西国际大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "公立鸟取环境大学",
    "university": "公立鸟取环境大学",
    "universityBase": "公立鸟取环境大学",
    "type": "公立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "共爱学园前桥国际大学",
    "university": "共爱学园前桥国际大学",
    "universityBase": "共爱学园前桥国际大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "高冈法科大学",
    "university": "高冈法科大学",
    "universityBase": "高冈法科大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "宫崎大学",
    "university": "宫崎大学",
    "universityBase": "宫崎大学",
    "type": "国立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "关东学园大学",
    "university": "关东学园大学",
    "universityBase": "关东学园大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "高崎商科大学",
    "university": "高崎商科大学",
    "universityBase": "高崎商科大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "共荣大学",
    "university": "共荣大学",
    "universityBase": "共荣大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "宫崎产业经营大学",
    "university": "宫崎产业经营大学",
    "universityBase": "宫崎产业经营大学",
    "type": "私立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "公立函馆未来大学",
    "university": "公立函馆未来大学",
    "universityBase": "公立函馆未来大学",
    "type": "公立",
    "region": "北海道",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东京农业大学",
    "university": "东京农业大学",
    "universityBase": "东京农业大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东京家政大学",
    "university": "东京家政大学",
    "universityBase": "东京家政大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东京女子大学",
    "university": "东京女子大学",
    "universityBase": "东京女子大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "常叶大学",
    "university": "常叶大学",
    "universityBase": "常叶大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "福冈大学",
    "university": "福冈大学",
    "universityBase": "福冈大学",
    "type": "私立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "福冈工业大学",
    "university": "福冈工业大学",
    "universityBase": "福冈工业大学",
    "type": "私立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "札幌大学",
    "university": "札幌大学",
    "universityBase": "札幌大学",
    "type": "私立",
    "region": "北海道",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "札幌学院大学",
    "university": "札幌学院大学",
    "universityBase": "札幌学院大学",
    "type": "私立",
    "region": "北海道",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "札幌国际大学",
    "university": "札幌国际大学",
    "universityBase": "札幌国际大学",
    "type": "私立",
    "region": "北海道",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "札幌市立大学",
    "university": "札幌市立大学",
    "universityBase": "札幌市立大学",
    "type": "公立",
    "region": "北海道",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "小樽商科大学",
    "university": "小樽商科大学",
    "universityBase": "小樽商科大学",
    "type": "国立",
    "region": "北海道",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "国际教养大学",
    "university": "国际教养大学",
    "universityBase": "国际教养大学",
    "type": "公立",
    "region": "东北",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "宫城大学",
    "university": "宫城大学",
    "universityBase": "宫城大学",
    "type": "公立",
    "region": "东北",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "青森大学",
    "university": "青森大学",
    "universityBase": "青森大学",
    "type": "私立",
    "region": "东北",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "尚絅学院大学",
    "university": "尚絅学院大学",
    "universityBase": "尚絅学院大学",
    "type": "私立",
    "region": "东北",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "成城大学",
    "university": "成城大学",
    "universityBase": "成城大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东京理科大学",
    "university": "东京理科大学",
    "universityBase": "东京理科大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东京电机大学",
    "university": "东京电机大学",
    "universityBase": "东京电机大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "东京富士大学",
    "university": "东京富士大学",
    "universityBase": "东京富士大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "高崎经济大学",
    "university": "高崎经济大学",
    "universityBase": "高崎经济大学",
    "type": "公立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "共立女子大学",
    "university": "共立女子大学",
    "universityBase": "共立女子大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "工学院大学",
    "university": "工学院大学",
    "universityBase": "工学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "国学院大学",
    "university": "国学院大学",
    "universityBase": "国学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "高千穂大学",
    "university": "高千穂大学",
    "universityBase": "高千穂大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "和洋女子大学",
    "university": "和洋女子大学",
    "universityBase": "和洋女子大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "迹见学园女子大学",
    "university": "迹见学园女子大学",
    "universityBase": "迹见学园女子大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "津田塾大学",
    "university": "津田塾大学",
    "universityBase": "津田塾大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "流通经济大学",
    "university": "流通经济大学",
    "universityBase": "流通经济大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "丽泽大学",
    "university": "丽泽大学",
    "universityBase": "丽泽大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "立正大学",
    "university": "立正大学",
    "universityBase": "立正大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "明海大学",
    "university": "明海大学",
    "universityBase": "明海大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "明星大学",
    "university": "明星大学",
    "universityBase": "明星大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "日本女子大学",
    "university": "日本女子大学",
    "universityBase": "日本女子大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "慶應義塾大学",
    "university": "慶應義塾大学",
    "universityBase": "慶應義塾大学",
    "type": "私立",
    "region": "关东",
    "tier": "顶尖",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "玉川大学",
    "university": "玉川大学",
    "universityBase": "玉川大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "圣心女子大学",
    "university": "圣心女子大学",
    "universityBase": "圣心女子大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "文教大学",
    "university": "文教大学",
    "universityBase": "文教大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "山梨学院大学",
    "university": "山梨学院大学",
    "universityBase": "山梨学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "德岛大学",
    "university": "德岛大学",
    "universityBase": "德岛大学",
    "type": "国立",
    "region": "四国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "三重大学",
    "university": "三重大学",
    "universityBase": "三重大学",
    "type": "国立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "和歌山大学",
    "university": "和歌山大学",
    "universityBase": "和歌山大学",
    "type": "国立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "金泽大学",
    "university": "金泽大学",
    "universityBase": "金泽大学",
    "type": "国立",
    "region": "中部",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "金泽星稜大学",
    "university": "金泽星稜大学",
    "universityBase": "金泽星稜大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "金城大学",
    "university": "金城大学",
    "universityBase": "金城大学",
    "type": "私立",
    "region": "中部",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "南山大学",
    "university": "南山大学",
    "universityBase": "南山大学",
    "type": "私立",
    "region": "中部",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "名古屋外国语大学",
    "university": "名古屋外国语大学",
    "universityBase": "名古屋外国语大学",
    "type": "私立",
    "region": "中部",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "名古屋学院大学",
    "university": "名古屋学院大学",
    "universityBase": "名古屋学院大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "名古屋经济大学",
    "university": "名古屋经济大学",
    "universityBase": "名古屋经济大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "名古屋商科大学",
    "university": "名古屋商科大学",
    "universityBase": "名古屋商科大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "名城大学",
    "university": "名城大学",
    "universityBase": "名城大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "名古屋市立大学",
    "university": "名古屋市立大学",
    "universityBase": "名古屋市立大学",
    "type": "公立",
    "region": "中部",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "信州大学",
    "university": "信州大学",
    "universityBase": "信州大学",
    "type": "国立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "京都外国语大学",
    "university": "京都外国语大学",
    "universityBase": "京都外国语大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "京都光华女子大学",
    "university": "京都光华女子大学",
    "universityBase": "京都光华女子大学",
    "type": "私立",
    "region": "关西",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "京都女子大学",
    "university": "京都女子大学",
    "universityBase": "京都女子大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "京都橘大学",
    "university": "京都橘大学",
    "universityBase": "京都橘大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "京都文教大学",
    "university": "京都文教大学",
    "universityBase": "京都文教大学",
    "type": "私立",
    "region": "关西",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "京都府立大学",
    "university": "京都府立大学",
    "universityBase": "京都府立大学",
    "type": "公立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "京都先端科学大学",
    "university": "京都先端科学大学",
    "universityBase": "京都先端科学大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "甲南女子大学",
    "university": "甲南女子大学",
    "universityBase": "甲南女子大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "立命馆亚洲太平洋大学",
    "university": "立命馆亚洲太平洋大学",
    "universityBase": "立命馆亚洲太平洋大学",
    "type": "私立",
    "region": "九州",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "流通科学大学",
    "university": "流通科学大学",
    "universityBase": "流通科学大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "奈良女子大学",
    "university": "奈良女子大学",
    "universityBase": "奈良女子大学",
    "type": "国立",
    "region": "关西",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "奈良大学",
    "university": "奈良大学",
    "universityBase": "奈良大学",
    "type": "私立",
    "region": "关西",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "神户大学",
    "university": "神户大学",
    "universityBase": "神户大学",
    "type": "国立",
    "region": "关西",
    "tier": "顶尖",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "神户市外国语大学",
    "university": "神户市外国语大学",
    "universityBase": "神户市外国语大学",
    "type": "公立",
    "region": "关西",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "摄南大学",
    "university": "摄南大学",
    "universityBase": "摄南大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "神户学院大学",
    "university": "神户学院大学",
    "universityBase": "神户学院大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "四天王寺大学",
    "university": "四天王寺大学",
    "universityBase": "四天王寺大学",
    "type": "私立",
    "region": "关西",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "淑徳大学",
    "university": "淑徳大学",
    "universityBase": "淑徳大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "桃山学院大学",
    "university": "桃山学院大学",
    "universityBase": "桃山学院大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "椙山女学园大学",
    "university": "椙山女学园大学",
    "universityBase": "椙山女学园大学",
    "type": "私立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "冈山大学",
    "university": "冈山大学",
    "universityBase": "冈山大学",
    "type": "国立",
    "region": "中国",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "冈山商科大学",
    "university": "冈山商科大学",
    "universityBase": "冈山商科大学",
    "type": "公立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "冈山理科大学",
    "university": "冈山理科大学",
    "universityBase": "冈山理科大学",
    "type": "私立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "广岛经济大学",
    "university": "广岛经济大学",
    "universityBase": "广岛经济大学",
    "type": "私立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "广岛修道大学",
    "university": "广岛修道大学",
    "universityBase": "广岛修道大学",
    "type": "私立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "广岛市立大学",
    "university": "广岛市立大学",
    "universityBase": "广岛市立大学",
    "type": "公立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "县立广岛大学",
    "university": "县立广岛大学",
    "universityBase": "县立广岛大学",
    "type": "公立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "就实大学",
    "university": "就实大学",
    "universityBase": "就实大学",
    "type": "私立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "山口县立大学",
    "university": "山口县立大学",
    "universityBase": "山口县立大学",
    "type": "公立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "香川大学",
    "university": "香川大学",
    "universityBase": "香川大学",
    "type": "国立",
    "region": "四国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "高知大学",
    "university": "高知大学",
    "universityBase": "高知大学",
    "type": "国立",
    "region": "四国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "高知县立大学",
    "university": "高知县立大学",
    "universityBase": "高知县立大学",
    "type": "公立",
    "region": "四国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "四国大学",
    "university": "四国大学",
    "universityBase": "四国大学",
    "type": "私立",
    "region": "四国",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "四国学院大学",
    "university": "四国学院大学",
    "universityBase": "四国学院大学",
    "type": "私立",
    "region": "四国",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "松山大学",
    "university": "松山大学",
    "universityBase": "松山大学",
    "type": "私立",
    "region": "四国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "鹿儿岛大学",
    "university": "鹿儿岛大学",
    "universityBase": "鹿儿岛大学",
    "type": "国立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "琉球大学",
    "university": "琉球大学",
    "universityBase": "琉球大学",
    "type": "国立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "鹿儿岛国际大学",
    "university": "鹿儿岛国际大学",
    "universityBase": "鹿儿岛国际大学",
    "type": "私立",
    "region": "九州",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "九州产业大学",
    "university": "九州产业大学",
    "universityBase": "九州产业大学",
    "type": "私立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "西南学院大学",
    "university": "西南学院大学",
    "universityBase": "西南学院大学",
    "type": "私立",
    "region": "九州",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "熊本大学",
    "university": "熊本大学",
    "universityBase": "熊本大学",
    "type": "国立",
    "region": "九州",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "熊本县立大学",
    "university": "熊本县立大学",
    "universityBase": "熊本县立大学",
    "type": "公立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "熊本学园大学",
    "university": "熊本学园大学",
    "universityBase": "熊本学园大学",
    "type": "私立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "佐贺大学",
    "university": "佐贺大学",
    "universityBase": "佐贺大学",
    "type": "国立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "长崎大学",
    "university": "长崎大学",
    "universityBase": "长崎大学",
    "type": "国立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "宫崎公立大学",
    "university": "宫崎公立大学",
    "universityBase": "宫崎公立大学",
    "type": "公立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "皇学馆大学",
    "university": "皇学馆大学",
    "universityBase": "皇学馆大学",
    "type": "私立",
    "region": "中部",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "花园大学",
    "university": "花园大学",
    "universityBase": "花园大学",
    "type": "私立",
    "region": "关西",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "旭川大学",
    "university": "旭川大学",
    "universityBase": "旭川大学",
    "type": "私立",
    "region": "北海道",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "函馆大学",
    "university": "函馆大学",
    "universityBase": "函馆大学",
    "type": "私立",
    "region": "北海道",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "酪农学园大学",
    "university": "酪农学园大学",
    "universityBase": "酪农学园大学",
    "type": "私立",
    "region": "北海道",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "星槎道都大学",
    "university": "星槎道都大学",
    "universityBase": "星槎道都大学",
    "type": "私立",
    "region": "北海道",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "青森中央学院大学",
    "university": "青森中央学院大学",
    "universityBase": "青森中央学院大学",
    "type": "私立",
    "region": "东北",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "弘前学院大学",
    "university": "弘前学院大学",
    "universityBase": "弘前学院大学",
    "type": "私立",
    "region": "东北",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "敬和学园大学",
    "university": "敬和学园大学",
    "universityBase": "敬和学园大学",
    "type": "私立",
    "region": "东北",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "路德学院大学",
    "university": "路德学院大学",
    "universityBase": "路德学院大学",
    "type": "私立",
    "region": "东北",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "嘉悦大学",
    "university": "嘉悦大学",
    "universityBase": "嘉悦大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "会津大学",
    "university": "会津大学",
    "universityBase": "会津大学",
    "type": "公立",
    "region": "东北",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "恵泉女学园大学",
    "university": "恵泉女学园大学",
    "universityBase": "恵泉女学园大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "和光大学",
    "university": "和光大学",
    "universityBase": "和光大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "秀明大学",
    "university": "秀明大学",
    "universityBase": "秀明大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "上武大学",
    "university": "上武大学",
    "universityBase": "上武大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "十文字学园女子大学",
    "university": "十文字学园女子大学",
    "universityBase": "十文字学园女子大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "杏林大学",
    "university": "杏林大学",
    "universityBase": "杏林大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "文京学院大学",
    "university": "文京学院大学",
    "universityBase": "文京学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "驹泽女子大学",
    "university": "驹泽女子大学",
    "universityBase": "驹泽女子大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "学习院女子大学",
    "university": "学习院女子大学",
    "universityBase": "学习院女子大学",
    "type": "私立",
    "region": "关东",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "群馬県立女子大学",
    "university": "群馬県立女子大学",
    "universityBase": "群馬県立女子大学",
    "type": "公立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "相爱大学",
    "university": "相爱大学",
    "universityBase": "相爱大学",
    "type": "私立",
    "region": "关西",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "桐荫横滨大学",
    "university": "桐荫横滨大学",
    "universityBase": "桐荫横滨大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "尚美学园大学",
    "university": "尚美学园大学",
    "universityBase": "尚美学园大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "圣德大学",
    "university": "圣德大学",
    "universityBase": "圣德大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "松荫大学",
    "university": "松荫大学",
    "universityBase": "松荫大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "山梨县立大学",
    "university": "山梨县立大学",
    "universityBase": "山梨县立大学",
    "type": "公立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "宇都宫共和大学",
    "university": "宇都宫共和大学",
    "universityBase": "宇都宫共和大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "樱花学园大学",
    "university": "樱花学园大学",
    "universityBase": "樱花学园大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "园田学园女子大学",
    "university": "园田学园女子大学",
    "universityBase": "园田学园女子大学",
    "type": "私立",
    "region": "关西",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "武藏野学院大学",
    "university": "武藏野学院大学",
    "universityBase": "武藏野学院大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "麻布大学",
    "university": "麻布大学",
    "universityBase": "麻布大学",
    "type": "私立",
    "region": "关东",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "静冈文化艺术大学",
    "university": "静冈文化艺术大学",
    "universityBase": "静冈文化艺术大学",
    "type": "公立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "静冈英和学院大学",
    "university": "静冈英和学院大学",
    "universityBase": "静冈英和学院大学",
    "type": "私立",
    "region": "中部",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "静冈产业大学",
    "university": "静冈产业大学",
    "universityBase": "静冈产业大学",
    "type": "私立",
    "region": "中部",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "静冈县立大学",
    "university": "静冈县立大学",
    "universityBase": "静冈县立大学",
    "type": "公立",
    "region": "中部",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "星城大学",
    "university": "星城大学",
    "universityBase": "星城大学",
    "type": "私立",
    "region": "中部",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "四日市大学",
    "university": "四日市大学",
    "universityBase": "四日市大学",
    "type": "私立",
    "region": "中部",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "名古屋产业大学",
    "university": "名古屋产业大学",
    "universityBase": "名古屋产业大学",
    "type": "私立",
    "region": "中部",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "名樱大学",
    "university": "名樱大学",
    "universityBase": "名樱大学",
    "type": "私立",
    "region": "九州",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "同志社女子大学",
    "university": "同志社女子大学",
    "universityBase": "同志社女子大学",
    "type": "私立",
    "region": "关西",
    "tier": "高等级",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "神户国际大学",
    "university": "神户国际大学",
    "universityBase": "神户国际大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "甲子园大学",
    "university": "甲子园大学",
    "universityBase": "甲子园大学",
    "type": "私立",
    "region": "关西",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "姫路独协大学",
    "university": "姫路独协大学",
    "universityBase": "姫路独协大学",
    "type": "私立",
    "region": "关西",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "天理大学",
    "university": "天理大学",
    "universityBase": "天理大学",
    "type": "私立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "同朋大学",
    "university": "同朋大学",
    "universityBase": "同朋大学",
    "type": "私立",
    "region": "中部",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "太成学院大学",
    "university": "太成学院大学",
    "universityBase": "太成学院大学",
    "type": "私立",
    "region": "关西",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "平安女学院大学",
    "university": "平安女学院大学",
    "universityBase": "平安女学院大学",
    "type": "私立",
    "region": "关西",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "芦屋大学",
    "university": "芦屋大学",
    "universityBase": "芦屋大学",
    "type": "私立",
    "region": "关西",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "神户松荫女子学院大学",
    "university": "神户松荫女子学院大学",
    "universityBase": "神户松荫女子学院大学",
    "type": "私立",
    "region": "关西",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "活水女子大学",
    "university": "活水女子大学",
    "universityBase": "活水女子大学",
    "type": "私立",
    "region": "九州",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "圣泉大学",
    "university": "圣泉大学",
    "universityBase": "圣泉大学",
    "type": "私立",
    "region": "中部",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "滋贺大学",
    "university": "滋贺大学",
    "universityBase": "滋贺大学",
    "type": "国立",
    "region": "关西",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "奈良学園大学",
    "university": "奈良学園大学",
    "universityBase": "奈良学園大学",
    "type": "私立",
    "region": "关西",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "梅花女子大学",
    "university": "梅花女子大学",
    "universityBase": "梅花女子大学",
    "type": "私立",
    "region": "关西",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "广岛女学院大学",
    "university": "广岛女学院大学",
    "universityBase": "广岛女学院大学",
    "type": "私立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "冈山县立大学",
    "university": "冈山县立大学",
    "universityBase": "冈山县立大学",
    "type": "公立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "下关市立大学",
    "university": "下关市立大学",
    "universityBase": "下关市立大学",
    "type": "公立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "梅光学院大学",
    "university": "梅光学院大学",
    "universityBase": "梅光学院大学",
    "type": "私立",
    "region": "中国",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "山阳学园大学",
    "university": "山阳学园大学",
    "universityBase": "山阳学园大学",
    "type": "私立",
    "region": "中国",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "吉备国际大学",
    "university": "吉备国际大学",
    "universityBase": "吉备国际大学",
    "type": "私立",
    "region": "中国",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "尾道市立大学",
    "university": "尾道市立大学",
    "universityBase": "尾道市立大学",
    "type": "公立",
    "region": "中国",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "松山东云女子大学",
    "university": "松山东云女子大学",
    "universityBase": "松山东云女子大学",
    "type": "私立",
    "region": "四国",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "高松大学",
    "university": "高松大学",
    "universityBase": "高松大学",
    "type": "私立",
    "region": "四国",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "九州国际大学",
    "university": "九州国际大学",
    "universityBase": "九州国际大学",
    "type": "私立",
    "region": "九州",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "九州共立大学",
    "university": "九州共立大学",
    "universityBase": "九州共立大学",
    "type": "私立",
    "region": "九州",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "九州情报大学",
    "university": "九州情报大学",
    "universityBase": "九州情报大学",
    "type": "私立",
    "region": "九州",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "久留米大学",
    "university": "久留米大学",
    "universityBase": "久留米大学",
    "type": "私立",
    "region": "九州",
    "tier": "中位校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "南九州大学",
    "university": "南九州大学",
    "universityBase": "南九州大学",
    "type": "私立",
    "region": "九州",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "长崎国际大学",
    "university": "长崎国际大学",
    "universityBase": "长崎国际大学",
    "type": "私立",
    "region": "九州",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "长崎纯心大学",
    "university": "长崎纯心大学",
    "universityBase": "长崎纯心大学",
    "type": "私立",
    "region": "九州",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "志学馆大学",
    "university": "志学馆大学",
    "universityBase": "志学馆大学",
    "type": "私立",
    "region": "九州",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "育英馆大学",
    "university": "育英馆大学",
    "universityBase": "育英馆大学",
    "type": "私立",
    "region": "九州",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "九州路德学院大学",
    "university": "九州路德学院大学",
    "universityBase": "九州路德学院大学",
    "type": "私立",
    "region": "九州",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "环太平洋大学",
    "university": "环太平洋大学",
    "universityBase": "环太平洋大学",
    "type": "私立",
    "region": "中国",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "开智国际大学",
    "university": "开智国际大学",
    "universityBase": "开智国际大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "敬爱大学",
    "university": "敬爱大学",
    "universityBase": "敬爱大学",
    "type": "私立",
    "region": "关东",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "松本大学",
    "university": "松本大学",
    "universityBase": "松本大学",
    "type": "私立",
    "region": "中部",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "新潟产业大学",
    "university": "新潟产业大学",
    "universityBase": "新潟产业大学",
    "type": "私立",
    "region": "中部",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "新潟经营大学",
    "university": "新潟经营大学",
    "universityBase": "新潟经营大学",
    "type": "私立",
    "region": "中部",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "西九州大学",
    "university": "西九州大学",
    "universityBase": "西九州大学",
    "type": "私立",
    "region": "九州",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "圣凯瑟琳大学",
    "university": "圣凯瑟琳大学",
    "universityBase": "圣凯瑟琳大学",
    "type": "私立",
    "region": "四国",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "京都圣母院女子大学",
    "university": "京都圣母院女子大学",
    "universityBase": "京都圣母院女子大学",
    "type": "私立",
    "region": "关西",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "人間環境大学",
    "university": "人間環境大学",
    "universityBase": "人間環境大学",
    "type": "私立",
    "region": "中部",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "日本経済大学",
    "university": "日本経済大学",
    "universityBase": "日本経済大学",
    "type": "私立",
    "region": "九州",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "日本文理大学",
    "university": "日本文理大学",
    "universityBase": "日本文理大学",
    "type": "私立",
    "region": "九州",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "羽衣国际大学",
    "university": "羽衣国际大学",
    "universityBase": "羽衣国际大学",
    "type": "私立",
    "region": "关西",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  },
  {
    "id": "神户海星女子学院大学",
    "university": "神户海星女子学院大学",
    "universityBase": "神户海星女子学院大学",
    "type": "私立",
    "region": "关西",
    "tier": "保底校",
    "applicationStartOnline": "",
    "applicationEndOnline": "",
    "applicationStartDoc": "",
    "applicationEndDoc": "",
    "faculties": []
  }
];
