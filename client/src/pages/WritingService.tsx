// 志望理由书修改服务
// 文本框直接输入内容，不接受文件上传
// 每个微信号+大学+学部组合限2次免费修改，超出锁定提交
// 出愿截止日期7天前截止预约
// 加急修改：需先阅读缴费说明并上传付款截图，才可激活选择并填写内容提交

import { useState, useEffect } from "react";
import {
  FileText, Clock, AlertTriangle, CheckCircle2, Send,
  Zap, Info, Lock, BanIcon, ShieldCheck, PartyPopper, Upload, X,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { admissionEvents } from "@/data/admissionSchedule";

interface FormData {
  name: string; wechat: string; phone: string;
  university: string; faculty: string;
  essayContent: string; notes: string;
}

const FREE_LIMIT = 2;
const DEADLINE_DAYS_NORMAL = 7;  // 普通修改：截止前7天不可预约
const DEADLINE_DAYS_URGENT = 3;  // 加急修改：截止前3个工作日不可预约

/** 计算距截止日期剩余的工作日数（排除周六日，不含今日） */
function calcWorkdaysLeft(dateStr: string): number | null {
  if (!dateStr) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  if (target <= today) return 0;
  let count = 0;
  const cur = new Date(today);
  cur.setDate(cur.getDate() + 1);
  while (cur <= target) {
    const day = cur.getDay();
    if (day !== 0 && day !== 6) count++;
    cur.setDate(cur.getDate() + 1);
  }
  return count;
}

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

const inputCls = "w-full px-3 py-2.5 text-sm rounded-xl outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed";
const inputBase: React.CSSProperties = {
  background: "var(--white)",
  border: "1px solid var(--gray-200)",
  color: "var(--gray-900)",
};
const onFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  e.target.style.borderColor = "var(--blue)";
  e.target.style.boxShadow = "0 0 0 3px rgba(0,82,204,0.08)";
};
const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
  e.target.style.borderColor = "var(--gray-200)";
  e.target.style.boxShadow = "none";
};

/** 计算距截止日期的剩余天数（负数=已过期） */
function calcDaysLeft(dateStr: string): number | null {
  if (!dateStr) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  return Math.floor((target.getTime() - today.getTime()) / 86400000);
}

/** 获取所有有出愿截止日期的大学列表（去重） */
function getUniversitiesWithDeadline(): string[] {
  const names = new Set<string>();
  admissionEvents.forEach(ev => {
    if (ev.applicationEndOnline) names.add(ev.university);
  });
  return Array.from(names).sort();
}

/** 根据大学名称获取学部列表 */
function getFacultiesForUniversity(university: string): string[] {
  const ev = admissionEvents.find(e => e.university === university);
  if (!ev) return [];
  return ev.faculties
    .map(f => f.faculty)
    .filter((v, i, a) => a.indexOf(v) === i);
}

/** 根据大学获取出愿截止日期（applicationEndOnline） */
function getApplicationDeadline(university: string): string {
  const ev = admissionEvents.find(e => e.university === university);
  return ev?.applicationEndOnline ?? "";
}

/** 判断普通/加急修改的截止状态 */
function checkDeadline(deadlineStr: string): {
  normalExpired: boolean;
  urgentExpired: boolean;
  bothExpired: boolean;
  daysLeft: number | null;
  workdaysLeft: number | null;
  deadlineDateStr: string;
} {
  if (!deadlineStr) return { normalExpired: false, urgentExpired: false, bothExpired: false, daysLeft: null, workdaysLeft: null, deadlineDateStr: "" };
  const daysLeft = calcDaysLeft(deadlineStr);
  const workdaysLeft = calcWorkdaysLeft(deadlineStr);
  const normalExpired = daysLeft !== null && daysLeft < DEADLINE_DAYS_NORMAL;
  const urgentExpired = workdaysLeft !== null && workdaysLeft < DEADLINE_DAYS_URGENT;
  const bothExpired = normalExpired && urgentExpired;
  const deadlineDateStr = new Date(deadlineStr).toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric" });
  return { normalExpired, urgentExpired, bothExpired, daysLeft, workdaysLeft, deadlineDateStr };
}

// ── 加急缴费说明弹窗 ──
// 用户点击加急修改卡片时弹出，需阅读说明并上传付款截图才可关闭并激活
function UrgentPaymentModal({
  onConfirm,
  onClose,
}: {
  onConfirm: (screenshotUrl: string) => void;
  onClose: () => void;
}) {
  const [screenshotUrl, setScreenshotUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [readConfirmed, setReadConfirmed] = useState(false);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.5)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="w-full max-w-lg rounded-2xl overflow-hidden flex flex-col"
        style={{ background: "var(--white)", maxHeight: "90vh", boxShadow: "0 24px 64px rgba(0,0,0,0.2)" }}
      >
        {/* 弹窗头部 */}
        <div className="px-6 pt-6 pb-4 flex-shrink-0 flex items-start justify-between" style={{ borderBottom: "1px solid var(--gray-100)" }}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "#FFFBEB" }}>
              <Zap className="w-5 h-5" style={{ color: "#D97706" }} />
            </div>
            <div>
              <h2 className="text-base font-bold" style={{ color: "var(--gray-900)", letterSpacing: "-0.01em" }}>
                加急修改 — 缴费说明
              </h2>
              <p className="text-xs mt-0.5" style={{ color: "var(--gray-400)" }}>请阅读缴费说明并上传付款截图后，方可使用加急修改服务</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all"
            style={{ color: "var(--gray-400)", background: "transparent" }}
            onMouseEnter={e => (e.currentTarget.style.background = "var(--gray-100)")}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 弹窗内容（可滚动） */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

          {/* 服务费用说明 */}
          <div className="p-4 rounded-xl" style={{ background: "#FFFBEB", border: "1px solid rgba(217,119,6,0.25)" }}>
            <p className="text-xs font-semibold mb-2.5 tracking-wider" style={{ color: "#D97706", fontFamily: "'IBM Plex Mono', monospace" }}>
              加急修改服务费用
            </p>
            <div className="space-y-2">
              {[
                { label: "基础费用", value: "¥5,000 / 篇 / 1次（1200字以下）" },
                { label: "超字数加收", value: "每超出1000字，加收 ¥3,000" },
                { label: "交付时间", value: "3个工作日内完成修改" },
                { label: "修改内容", value: "语法修正 + 内容点评（与普通修改一致）" },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-2 text-sm">
                  <span className="flex-shrink-0 font-semibold" style={{ color: "#92400E", minWidth: "5rem" }}>{item.label}</span>
                  <span style={{ color: "#78350F" }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 缴费方式 */}
          <div>
            <p className="text-xs font-semibold mb-3 tracking-wider" style={{ color: "var(--blue)", fontFamily: "'IBM Plex Mono', monospace" }}>
              缴费方式（二选一）
            </p>
            <div className="space-y-3">
              <div className="p-4 rounded-xl" style={{ background: "var(--gray-50)", border: "1px solid var(--gray-100)" }}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: "var(--blue)" }}>1</span>
                  <span className="text-sm font-semibold" style={{ color: "var(--gray-800)" }}>线下现金支付</span>
                </div>
                <p className="text-sm" style={{ color: "var(--gray-600)" }}>
                  请到前台现金支付 <strong>¥5,000</strong>，收到收据后拍照留存，将收据照片上传至下方截图区域。
                </p>
              </div>
              <div className="p-4 rounded-xl" style={{ background: "var(--gray-50)", border: "1px solid var(--gray-100)" }}>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0" style={{ background: "var(--blue)" }}>2</span>
                  <span className="text-sm font-semibold" style={{ color: "var(--gray-800)" }}>联系客服付款</span>
                </div>
                <p className="text-sm" style={{ color: "var(--gray-600)" }}>
                  联系客服完成线上付款，付款成功后将付款截图上传至下方截图区域。
                </p>
              </div>
            </div>
          </div>

          {/* 重要提示 */}
          <div className="p-3.5 rounded-xl" style={{ background: "var(--red-soft)", border: "1px solid rgba(232,0,45,0.15)" }}>
            <p className="text-xs font-semibold mb-1.5" style={{ color: "var(--red)" }}>重要提示</p>
            <ul className="space-y-1">
              {[
                "付款截图为加急修改受理的必要凭证，请务必上传清晰截图。",
                "截图上传后，管理员将审核付款状态，审核通过后文书团队开始修改。",
                "加急修改费用一经缴纳，不支持退款，请确认后再付款。",
              ].map((t, i) => (
                <li key={i} className="text-xs flex items-start gap-1.5" style={{ color: "var(--red)" }}>
                  <span style={{ flexShrink: 0 }}>·</span>{t}
                </li>
              ))}
            </ul>
          </div>

          {/* 截图上传区域 */}
          <div>
            <p className="text-xs font-semibold mb-2" style={{ color: "var(--gray-700)" }}>
              上传付款截图 <span style={{ color: "var(--red)" }}>*</span>
              <span className="ml-1 font-normal" style={{ color: "var(--gray-400)" }}>（必传，支持 JPG / PNG / HEIC，最大 10MB）</span>
            </p>

            {screenshotUrl ? (
              <div className="flex items-start gap-4">
                <div className="relative flex-shrink-0">
                  <img
                    src={screenshotUrl}
                    alt="付款截图"
                    className="rounded-xl object-cover"
                    style={{ width: 120, height: 120, border: "2px solid rgba(22,163,74,0.4)" }}
                  />
                  <button
                    type="button"
                    onClick={() => { setScreenshotUrl(null); setUploadError(null); }}
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-white"
                    style={{ background: "var(--red)", boxShadow: "0 2px 6px rgba(0,0,0,0.2)" }}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="flex-1 pt-1">
                  <div className="flex items-center gap-1.5 text-sm font-semibold mb-1" style={{ color: "#16A34A" }}>
                    <CheckCircle2 className="w-4 h-4" />
                    截图已上传成功
                  </div>
                  <p className="text-xs" style={{ color: "var(--gray-400)" }}>如需更换，点击截图右上角 × 重新上传</p>
                </div>
              </div>
            ) : (
              <label
                className="flex flex-col items-center justify-center gap-2.5 rounded-xl cursor-pointer transition-all"
                style={{
                  width: "100%",
                  height: 120,
                  border: `2px dashed ${uploadError ? "var(--red)" : "rgba(217,119,6,0.4)"}`,
                  background: uploading ? "rgba(217,119,6,0.04)" : "#FFFBEB",
                }}
              >
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  disabled={uploading}
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    if (file.size > 10 * 1024 * 1024) { setUploadError("文件大小不能超过 10MB"); return; }
                    setUploading(true); setUploadError(null);
                    try {
                      const fd = new FormData();
                      fd.append("file", file);
                      const resp = await fetch("/api/upload-payment", { method: "POST", body: fd });
                      const json = await resp.json();
                      if (!resp.ok || !json.url) throw new Error(json.error || "上传失败");
                      setScreenshotUrl(json.url);
                    } catch (err: any) {
                      setUploadError(err?.message || "上传失败，请重试");
                    } finally { setUploading(false); }
                    e.target.value = "";
                  }}
                />
                {uploading ? (
                  <>
                    <div className="w-6 h-6 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
                    <span className="text-sm" style={{ color: "#D97706" }}>上传中，请稍候...</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-6 h-6" style={{ color: "#D97706" }} />
                    <span className="text-sm font-medium" style={{ color: "#D97706" }}>点击选择付款截图</span>
                    <span className="text-xs" style={{ color: "#B45309" }}>JPG / PNG / HEIC，最大 10MB</span>
                  </>
                )}
              </label>
            )}
            {uploadError && (
              <p className="mt-1.5 text-xs flex items-center gap-1" style={{ color: "var(--red)" }}>
                <AlertTriangle className="w-3 h-3 flex-shrink-0" />{uploadError}
              </p>
            )}
          </div>

          {/* 已阅读确认 */}
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={readConfirmed}
              onChange={(e) => setReadConfirmed(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded flex-shrink-0"
              style={{ accentColor: "#D97706" }}
            />
            <span className="text-xs" style={{ color: "var(--gray-600)" }}>
              我已阅读加急修改缴费说明，确认已完成付款，并同意加急修改费用一经缴纳不支持退款。
            </span>
          </label>
        </div>

        {/* 弹窗底部 */}
        <div className="px-6 py-4 flex-shrink-0 flex gap-3" style={{ borderTop: "1px solid var(--gray-100)" }}>
          <button
            onClick={onClose}
            className="flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all"
            style={{ background: "var(--gray-100)", color: "var(--gray-600)" }}
          >
            取消
          </button>
          <button
            onClick={() => { if (screenshotUrl && readConfirmed) onConfirm(screenshotUrl); }}
            disabled={!screenshotUrl || !readConfirmed}
            className="flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            style={{
              background: screenshotUrl && readConfirmed ? "#D97706" : "var(--gray-200)",
              color: screenshotUrl && readConfirmed ? "#fff" : "var(--gray-400)",
            }}
          >
            <Zap className="w-4 h-4" />
            确认缴费，激活加急修改
          </button>
        </div>
      </div>
    </div>
  );
}

// ── 服务规则弹窗 ──
function RulesModal({ onAgree, onClose }: { onAgree: () => void; onClose: () => void }) {
  const [agreed, setAgreed] = useState(false);
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.45)" }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="w-full max-w-lg rounded-2xl overflow-hidden flex flex-col"
        style={{ background: "var(--white)", maxHeight: "85vh", boxShadow: "0 24px 64px rgba(0,0,0,0.18)" }}
      >
        {/* 弹窗头部 */}
        <div className="px-6 pt-6 pb-4 flex-shrink-0" style={{ borderBottom: "1px solid var(--gray-100)" }}>
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "var(--red-soft)" }}>
              <ShieldCheck className="w-4 h-4" style={{ color: "var(--red)" }} />
            </div>
            <h2 className="text-base font-bold" style={{ color: "var(--gray-900)", letterSpacing: "-0.01em" }}>
              服务规则与受理条件
            </h2>
          </div>
          <p className="text-xs" style={{ color: "var(--gray-400)" }}>请仔细阅读以下规则，同意后方可提交申请</p>
        </div>

        {/* 弹窗内容（可滚动） */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {/* 受理条件 */}
          <div>
            <p className="text-xs font-semibold mb-2.5 tracking-wider" style={{ color: "var(--red)", fontFamily: "'IBM Plex Mono', monospace" }}>
              服务受理条件
            </p>
            <ol className="space-y-2" style={{ color: "var(--gray-600)" }}>
              {[
                "服务受理前已付清全款学费",
                "志望理由书原则为普通修改，除特殊情况无需额外付费",
                "学生同意遵守《志望理由书修改制度》等各规定",
                "直接在文本框中粘贴或输入志望理由书内容（不接受文件上传）",
                "收费服务需在服务提供前付费，否则不能提供服务",
                "书类修改截止日期未超过出愿截止日期前7天",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm">
                  <span style={{ color: "var(--blue)", fontFamily: "'IBM Plex Mono', monospace", flexShrink: 0, minWidth: "1.2rem" }}>{i + 1}.</span>
                  {item}
                </li>
              ))}
            </ol>
          </div>

          <div className="h-px" style={{ background: "var(--gray-100)" }} />

          {/* 服务规则 */}
          <div>
            <p className="text-xs font-semibold mb-2.5 tracking-wider" style={{ color: "var(--blue)", fontFamily: "'IBM Plex Mono', monospace" }}>
              书类修改服务规则
            </p>
            <div className="space-y-3">
              {[
                {
                  title: "普通修改 — 7个工作日内交付",
                  items: [
                    "修改语法错误",
                    "对志望理由书的内容进行点评，提出修改意见（不对内容进行直接修改）",
                    "一所大学 / 一个专业 / 1200字以下，每学部限免费修改2次",
                  ],
                },
                {
                  title: "加急修改 — 3个工作日内交付（收费）",
                  items: [
                    "修改内容与普通修改服务一致",
                    "费用：5,000日元/篇/1次，1200字以下",
                    "每超出1000字加收3,000日元",
                  ],
                },
              ].map((section) => (
                <div key={section.title} className="p-3.5 rounded-xl" style={{ background: "var(--gray-50)", border: "1px solid var(--gray-100)" }}>
                  <p className="text-sm font-semibold mb-2" style={{ color: "var(--gray-800)" }}>{section.title}</p>
                  <ul className="space-y-1">
                    {section.items.map((item, i) => (
                      <li key={i} className="text-sm flex items-start gap-1.5" style={{ color: "var(--gray-600)" }}>
                        <span style={{ color: "var(--gray-300)", flexShrink: 0 }}>·</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 重要提示 */}
          <div className="p-3.5 rounded-xl" style={{ background: "var(--red-soft)", border: "1px solid rgba(232,0,45,0.15)" }}>
            <p className="text-xs font-semibold mb-1" style={{ color: "var(--red)" }}>
              重要提示
            </p>
            <ul className="space-y-1">
              {[
                "出愿截止日期前7天起不再受理修改申请，请务必提前提交。",
                "每个学部免费修改次数为 2次，超出后需联系客服付费继续。",
                "普通修改：文书团队将在 7 个工作日内完成修改，具体进度可在学员个人页面查看，学务机器人也会在群里同步通知。",
                "加急修改：文书团队将在 3 个工作日内完成修改，具体进度可在学员个人页面查看，学务机器人也会在群里同步通知。",
              ].map((t, i) => (
                <li key={i} className="text-xs flex items-start gap-1.5" style={{ color: "var(--red)" }}>
                  <span style={{ flexShrink: 0 }}>·</span>{t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 弹窗底部 */}
        <div className="px-6 py-4 flex-shrink-0 space-y-3" style={{ borderTop: "1px solid var(--gray-100)" }}>
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded flex-shrink-0"
              style={{ accentColor: "var(--blue)" }}
            />
            <span className="text-xs" style={{ color: "var(--gray-600)" }}>
              我已仔细阅读并同意以上服务规则与受理条件，理解修改截止日期不得超过出愿截止日期前7天。
            </span>
          </label>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all"
              style={{ background: "var(--gray-100)", color: "var(--gray-600)" }}
            >
              返回修改
            </button>
            <button
              onClick={() => { if (agreed) onAgree(); }}
              disabled={!agreed}
              className="flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: agreed ? "var(--blue)" : "var(--gray-200)", color: agreed ? "#fff" : "var(--gray-400)" }}
            >
              同意并提交
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 提交成功弹窗 ──
function SuccessModal({
  result,
  serviceType,
  onClose,
}: {
  result: { usedAfter: number; remaining: number };
  serviceType: 'normal' | 'urgent';
  onClose: () => void;
}) {
  const deliveryDays = serviceType === 'urgent' ? '3' : '7';
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.45)" }}
    >
      <div
        className="w-full max-w-sm rounded-2xl p-6 text-center"
        style={{ background: "var(--white)", boxShadow: "0 24px 64px rgba(0,0,0,0.18)" }}
      >
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: "#F0FDF4" }}>
          <PartyPopper className="w-7 h-7" style={{ color: "#16A34A" }} />
        </div>
        <h2 className="text-lg font-bold mb-2" style={{ color: "var(--gray-900)", letterSpacing: "-0.02em" }}>
          申请已提交！
        </h2>
        <p className="text-sm mb-3" style={{ color: "var(--gray-500)" }}>
          您的志望理由书修改申请已成功提交，文书团队将在 <strong>{deliveryDays} 个工作日</strong>内完成修改，具体进度可在<strong>学员个人页面</strong>查看，学务机器人也会在群里同步通知。
        </p>
        {serviceType === 'urgent' && (
          <p className="text-xs mb-3 px-3 py-2 rounded-lg" style={{ background: "#FFFBEB", color: "#92400E" }}>
            加急修改需管理员审核付款截图，审核通过后文书团队将开始修改。
          </p>
        )}
        <p className="text-xs mb-5 px-4 py-2 inline-block rounded-lg" style={{ background: "var(--blue-soft)", color: "var(--blue)" }}>
          该学部已使用 {result.usedAfter}/{FREE_LIMIT} 次免费修改
          {result.remaining > 0 ? `，剩余 ${result.remaining} 次` : "，免费额度已用完"}
        </p>
        <button
          onClick={onClose}
          className="w-full py-2.5 text-sm font-semibold rounded-xl transition-all"
          style={{ background: "var(--blue)", color: "#fff" }}
        >
          我知道了
        </button>
      </div>
    </div>
  );
}

export default function WritingService() {
  const [formData, setFormData] = useState<FormData>({
    name: "", wechat: "", phone: "", university: "", faculty: "",
    essayContent: "", notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitResult, setSubmitResult] = useState<{ usedAfter: number; remaining: number } | null>(null);
  const [showRulesModal, setShowRulesModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [agreedToRules, setAgreedToRules] = useState(false);
  const [serviceType, setServiceType] = useState<'normal' | 'urgent'>('normal');

  // 加急修改专属状态
  // urgentActivated: 用户已完成缴费说明阅读 + 截图上传，加急修改卡片被激活
  const [urgentActivated, setUrgentActivated] = useState(false);
  const [paymentScreenshotUrl, setPaymentScreenshotUrl] = useState<string | null>(null);
  const [showUrgentPaymentModal, setShowUrgentPaymentModal] = useState(false);
  // pendingUrgentSelect: 用户点击了加急卡片但尚未完成缴费激活（用于显示待激活状态）
  const [pendingUrgentSelect, setPendingUrgentSelect] = useState(false);

  const submitMutation = trpc.writing.submit.useMutation();
  const debouncedWechat = useDebounce(formData.wechat, 600);
  const debouncedUniversity = useDebounce(formData.university, 600);
  const debouncedFaculty = useDebounce(formData.faculty, 600);
  const canQuery = debouncedWechat.trim().length > 0 && debouncedUniversity.trim().length > 0 && debouncedFaculty.trim().length > 0;
  const countQuery = trpc.writing.getCount.useQuery(
    { wechat: debouncedWechat, university: debouncedUniversity, faculty: debouncedFaculty },
    { enabled: canQuery, staleTime: 10_000 }
  );
  const used = countQuery.data?.used ?? 0;
  const remaining = countQuery.data?.remaining ?? FREE_LIMIT;
  const isFull = canQuery && (countQuery.data?.isFull ?? false);

  // ── 截止期判断 ──
  const autoDeadline = getApplicationDeadline(formData.university);
  const { normalExpired, urgentExpired, bothExpired, daysLeft, workdaysLeft, deadlineDateStr } = checkDeadline(autoDeadline);
  const currentServiceExpired = serviceType === 'normal' ? normalExpired : urgentExpired;
  const isLocked = isFull || bothExpired;
  const canSubmit = !isFull && !currentServiceExpired;

  // 当选中普通但已截止时，自动切换到加急（如果加急可用且已激活）
  useEffect(() => {
    if (normalExpired && !urgentExpired && serviceType === 'normal' && urgentActivated) {
      setServiceType('urgent');
    }
  }, [normalExpired, urgentExpired, serviceType, urgentActivated]);

  // 切换回普通修改时，不影响加急激活状态（截图保留）
  const handleServiceTypeChange = (type: 'normal' | 'urgent') => {
    if (type === 'urgent') {
      if (urgentActivated) {
        // 已激活，直接切换
        setServiceType('urgent');
        setPendingUrgentSelect(false);
      } else {
        // 未激活，标记待激活状态并弹出缴费说明弹窗
        setPendingUrgentSelect(true);
        setShowUrgentPaymentModal(true);
      }
    } else {
      setServiceType('normal');
      setPendingUrgentSelect(false);
    }
  };

  // ── 实际提交逻辑 ──
  const doSubmit = async () => {
    if (!formData.name || !formData.wechat || !formData.phone || !formData.university || !formData.faculty) {
      setSubmitError("请填写所有必填项"); return;
    }
    if (formData.essayContent.trim().length < 10) {
      setSubmitError("请填写志望理由书内容（至少10个字）"); return;
    }
    if (serviceType === 'urgent' && !paymentScreenshotUrl) {
      setSubmitError("加急修改需要上传缴费截图才能提交"); return;
    }
    setSubmitting(true); setSubmitError(null);
    try {
      const result = await submitMutation.mutateAsync({
        name: formData.name, wechat: formData.wechat, phone: formData.phone,
        university: formData.university, faculty: formData.faculty,
        deadline: getApplicationDeadline(formData.university), essayContent: formData.essayContent,
        notes: formData.notes || undefined,
        serviceType,
        paymentScreenshotUrl: paymentScreenshotUrl ?? undefined,
      });
      setSubmitResult({ usedAfter: result.usedAfter, remaining: result.remaining });
      setSubmitted(true);
      setShowSuccessModal(true);
    } catch (err: any) {
      setSubmitError(err?.data?.message || err?.message || "提交失败，请稍后重试");
    } finally { setSubmitting(false); }
  };

  const handleSubmitClick = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    if (!agreedToRules) {
      setShowRulesModal(true);
    } else {
      doSubmit();
    }
  };

  // ── 成功页（弹窗关闭后的静态成功状态） ──
  if (submitted && !showSuccessModal) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--gray-50)" }}>
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6" style={{ background: "#F0FDF4" }}>
            <CheckCircle2 className="w-8 h-8" style={{ color: "#16A34A" }} />
          </div>
          <h2 className="text-2xl font-bold mb-3" style={{ color: "var(--gray-900)", letterSpacing: "-0.03em" }}>
            提交成功
          </h2>
          <p className="text-sm mb-3" style={{ color: "var(--gray-500)" }}>
            您的志望理由书修改申请已提交，文书团队将在 {serviceType === 'urgent' ? '3' : '7'} 个工作日内完成修改，具体进度可在学员个人页面查看，学务机器人也会在群里同步通知。
          </p>
          {serviceType === 'urgent' && (
            <p className="text-xs mb-3 px-3 py-2 rounded-lg" style={{ background: "#FFFBEB", color: "#92400E" }}>
              加急修改需管理员审核付款截图，审核通过后文书团队将开始修改。
            </p>
          )}
          {submitResult && (
            <p className="text-xs mb-6 px-4 py-2 inline-block rounded-lg" style={{ background: "var(--blue-soft)", color: "var(--blue)" }}>
              该学部已使用 {submitResult.usedAfter}/{FREE_LIMIT} 次免费修改
              {submitResult.remaining > 0 ? `，剩余 ${submitResult.remaining} 次` : "，免费额度已用完"}
            </p>
          )}
          <button
            onClick={() => {
              setSubmitted(false); setSubmitResult(null); setAgreedToRules(false);
              setUrgentActivated(false); setPaymentScreenshotUrl(null);
              setFormData({ name: "", wechat: "", phone: "", university: "", faculty: "", essayContent: "", notes: "" });
            }}
            className="px-6 py-2.5 text-sm font-semibold rounded-xl transition-all"
            style={{ background: "var(--blue)", color: "#fff" }}
          >
            返回
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "var(--gray-50)" }}>

      {/* 加急缴费说明弹窗 */}
      {showUrgentPaymentModal && (
        <UrgentPaymentModal
          onConfirm={(url) => {
            setPaymentScreenshotUrl(url);
            setUrgentActivated(true);
            setServiceType('urgent');
            setPendingUrgentSelect(false);
            setShowUrgentPaymentModal(false);
          }}
          onClose={() => {
            setShowUrgentPaymentModal(false);
            setPendingUrgentSelect(false);
          }}
        />
      )}

      {/* 规则弹窗 */}
      {showRulesModal && (
        <RulesModal
          onAgree={() => { setAgreedToRules(true); setShowRulesModal(false); setTimeout(doSubmit, 50); }}
          onClose={() => setShowRulesModal(false)}
        />
      )}

      {/* 提交成功弹窗 */}
      {showSuccessModal && submitResult && (
        <SuccessModal
          result={submitResult}
          serviceType={serviceType}
          onClose={() => setShowSuccessModal(false)}
        />
      )}

      {/* ── 浅色页头 ── */}
      <div style={{ background: "var(--white)", borderBottom: "1px solid var(--gray-200)" }}>
        <div style={{ height: "2px", background: "linear-gradient(90deg, var(--red) 0%, var(--blue) 60%, transparent 100%)" }} />
        <div className="max-w-4xl mx-auto px-6 py-10">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--red-soft)" }}>
              <FileText className="w-5 h-5" style={{ color: "var(--red)" }} />
            </div>
            <div>
              <div className="section-number mb-1">WRITING SERVICE</div>
              <h1 className="font-bold mb-1.5" style={{ fontSize: "1.75rem", letterSpacing: "-0.03em", color: "var(--gray-900)" }}>
                志望理由书修改服务
              </h1>
              <p className="text-sm" style={{ color: "var(--gray-500)" }}>
                专业修改语法表达、内容点评，助力合格志望校 · 辅导团队均为日籍博士老师
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8 space-y-6">

        {/* ── 服务类型选择卡片 ── */}
        <div>
          <p className="text-xs font-semibold mb-3" style={{ color: "var(--gray-500)", letterSpacing: "0.05em" }}>SELECT SERVICE TYPE</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* 普通修改卡片 */}
            {(() => {
              const isSelected = serviceType === 'normal';
              const isDisabled = normalExpired;
              return (
                <div
                  onClick={() => !isDisabled && handleServiceTypeChange('normal')}
                  className="rounded-xl p-5 overflow-hidden transition-all duration-200"
                  style={{
                    background: isDisabled ? "var(--gray-50)" : isSelected ? "rgba(0,82,204,0.04)" : "var(--white)",
                    border: isSelected && !isDisabled ? "2px solid var(--blue)" : isDisabled ? "1px solid var(--gray-200)" : "1px solid var(--gray-200)",
                    cursor: isDisabled ? "not-allowed" : "pointer",
                    opacity: isDisabled ? 0.55 : 1,
                    boxShadow: isSelected && !isDisabled ? "0 0 0 3px rgba(0,82,204,0.08)" : "none",
                  }}
                >
                  <div style={{ height: "2px", background: isDisabled ? "var(--gray-200)" : "var(--blue)", borderRadius: "2px", marginBottom: "16px" }} />
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span style={{ color: isDisabled ? "var(--gray-400)" : "var(--blue)" }}><Clock className="w-5 h-5" /></span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: isDisabled ? "var(--gray-100)" : "var(--blue-soft)", color: isDisabled ? "var(--gray-400)" : "var(--blue)", fontFamily: "'IBM Plex Mono', monospace" }}>
                        STANDARD
                      </span>
                    </div>
                    <div className="w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all" style={{ borderColor: isDisabled ? "var(--gray-300)" : isSelected ? "var(--blue)" : "var(--gray-300)", background: isSelected && !isDisabled ? "var(--blue)" : "transparent" }}>
                      {isSelected && !isDisabled && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                  </div>
                  <h3 className="text-base font-bold mb-1" style={{ color: isDisabled ? "var(--gray-400)" : "var(--gray-900)", letterSpacing: "-0.01em" }}>普通修改</h3>
                  <p className="text-xs mb-3" style={{ color: "var(--gray-400)" }}>7个工作日内交付</p>
                  <div className="text-sm font-bold" style={{ color: isDisabled ? "var(--gray-400)" : "var(--blue)" }}>免费（含在学费内）</div>
                  <p className="text-xs mt-2" style={{ color: "var(--gray-400)" }}>1200字以下 · 每学部限2次</p>
                  {isDisabled && autoDeadline && (
                    <div className="mt-3 flex items-center gap-1.5 text-xs" style={{ color: "var(--red)" }}>
                      <BanIcon className="w-3 h-3 flex-shrink-0" />
                      <span>距出愿截止仅剩 {daysLeft ?? 0} 天，已超过7天预约期限</span>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* 加急修改卡片 */}
            {(() => {
              const isSelected = serviceType === 'urgent';
              const isTimeExpired = urgentExpired;
              // 加急卡片的"灰色不可选"状态：时间截止 OR 未激活（未完成缴费流程）
              const isGrayed = isTimeExpired || !urgentActivated;
              // 未激活但时间未截止时，显示"点击查看缴费说明"提示
              const showActivateHint = !urgentActivated && !isTimeExpired;

              return (
                <div
                  onClick={() => !isTimeExpired && handleServiceTypeChange('urgent')}
                  className="rounded-xl p-5 overflow-hidden transition-all duration-200"
                  style={{
                    background: isGrayed ? "var(--gray-50)" : isSelected ? "rgba(217,119,6,0.04)" : "#FFFBEB",
                    border: isSelected && !isGrayed ? "2px solid #D97706" : "1px solid var(--gray-200)",
                    cursor: isTimeExpired ? "not-allowed" : "pointer",
                    opacity: isGrayed && !isTimeExpired ? 0.7 : isTimeExpired ? 0.45 : 1,
                    boxShadow: isSelected && !isGrayed ? "0 0 0 3px rgba(217,119,6,0.12)" : "none",
                  }}
                >
                  <div style={{ height: "2px", background: isGrayed ? "var(--gray-200)" : "#D97706", borderRadius: "2px", marginBottom: "16px" }} />
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span style={{ color: isGrayed ? "var(--gray-400)" : "#D97706" }}><Zap className="w-5 h-5" /></span>
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full" style={{ background: isGrayed ? "var(--gray-100)" : "#FFFBEB", color: isGrayed ? "var(--gray-400)" : "#D97706", fontFamily: "'IBM Plex Mono', monospace" }}>
                        EXPRESS
                      </span>
                    </div>
                    {/* 右侧：已激活显示选中圆，未激活显示锁图标 */}
                    {urgentActivated ? (
                      <div className="w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all" style={{ borderColor: isGrayed ? "var(--gray-300)" : isSelected ? "#D97706" : "var(--gray-300)", background: isSelected && !isGrayed ? "#D97706" : "transparent" }}>
                        {isSelected && !isGrayed && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                    ) : (
                      !isTimeExpired && <Lock className="w-4 h-4" style={{ color: "var(--gray-300)" }} />
                    )}
                  </div>
                  <h3 className="text-base font-bold mb-1" style={{ color: isGrayed ? "var(--gray-400)" : "var(--gray-900)", letterSpacing: "-0.01em" }}>加急修改</h3>
                  <p className="text-xs mb-3" style={{ color: "var(--gray-400)" }}>3个工作日内交付</p>
                  <div className="text-sm font-bold" style={{ color: isGrayed ? "var(--gray-400)" : "#D97706" }}>¥5,000 / 篇</div>
                  <p className="text-xs mt-2" style={{ color: "var(--gray-400)" }}>1200字以下 · 超出1000字加收¥3,000</p>

                  {/* 时间截止提示 */}
                  {isTimeExpired && autoDeadline && (
                    <div className="mt-3 flex items-center gap-1.5 text-xs" style={{ color: "var(--red)" }}>
                      <BanIcon className="w-3 h-3 flex-shrink-0" />
                      <span>距出愿截止仅剩 {workdaysLeft ?? 0} 个工作日，已超过3工作日预约期限</span>
                    </div>
                  )}

                  {/* 未激活提示：引导用户点击查看缴费说明 */}
                  {showActivateHint && (
                    <div
                      className="mt-4 rounded-xl overflow-hidden"
                      style={{ border: "2px solid #D97706", boxShadow: "0 4px 16px rgba(217,119,6,0.25)" }}
                    >
                      {/* 标题条 */}
                      <div
                        className="flex items-center justify-between px-3 py-2"
                        style={{ background: "#D97706" }}
                      >
                        <div className="flex items-center gap-1.5">
                          <Zap className="w-3.5 h-3.5 text-white" />
                          <span className="text-xs font-bold text-white tracking-wide">开通加急修改</span>
                        </div>
                        <span className="text-xs font-bold text-white opacity-90">¥5,000 / 篇</span>
                      </div>
                      {/* 内容区 */}
                      <div
                        className="px-3 py-3 flex items-center gap-3"
                        style={{ background: "#FFFBEB" }}
                      >
                        {/* 步骤指示 */}
                        <div className="flex items-center gap-1.5 flex-1 min-w-0">
                          {["阅读说明", "上传截图", "激活服务"].map((step, i) => (
                            <div key={i} className="flex items-center gap-1">
                              <div className="flex items-center gap-1">
                                <span
                                  className="w-4 h-4 rounded-full flex items-center justify-center text-white flex-shrink-0"
                                  style={{ background: "#D97706", fontSize: "9px", fontWeight: 700 }}
                                >{i + 1}</span>
                                <span className="text-xs font-semibold whitespace-nowrap" style={{ color: "#92400E" }}>{step}</span>
                              </div>
                              {i < 2 && (
                                <svg className="w-3 h-3 flex-shrink-0" style={{ color: "#D97706" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                </svg>
                              )}
                            </div>
                          ))}
                        </div>
                        {/* CTA 按钒 */}
                        <div
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg flex-shrink-0 animate-pulse"
                          style={{ background: "#D97706" }}
                        >
                          <span className="text-xs font-bold text-white">点击开通</span>
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 已激活标识 */}
                  {urgentActivated && !isTimeExpired && (
                    <div className="mt-3 flex items-center gap-1.5 text-xs" style={{ color: "#16A34A" }}>
                      <CheckCircle2 className="w-3 h-3 flex-shrink-0" />
                      <span>付款截图已上传，加急修改已激活</span>
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        </div>

        {/* ── 提交表单 ── */}
        <div
          className="rounded-xl p-6 relative"
          style={{
            background: "var(--white)",
            border: `1px solid ${bothExpired ? "rgba(232,0,45,0.25)" : "var(--gray-200)"}`,
            transition: "border-color 0.3s",
          }}
        >
          <h3 className="text-base font-bold mb-1.5" style={{ color: "var(--gray-900)", letterSpacing: "-0.01em" }}>
            提交修改申请
          </h3>
          <p className="text-xs mb-6" style={{ color: "var(--gray-400)" }}>
            请填写以下信息并在文本框中粘贴志望理由书内容，每个学部限免费提交 2 次。
          </p>

          {/* 免费次数用完提示 */}
          {isFull && (
            <div className="mb-5 p-4 rounded-xl text-sm flex items-start gap-3"
              style={{ background: "var(--red-soft)", border: "1px solid rgba(232,0,45,0.2)" }}>
              <Lock className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "var(--red)" }} />
              <div style={{ color: "var(--red)" }}>
                <p className="font-semibold mb-1">免费次数已用完，表单已锁定</p>
                <p className="text-xs">如需继续提交，请联系客服了解付费修改方案。您仍可修改微信号/大学/学部以查询其他学部的剩余次数。</p>
              </div>
            </div>
          )}
          {/* 两种服务均已截止提示 */}
          {!isFull && bothExpired && (
            <div className="mb-5 p-4 rounded-xl text-sm flex items-start gap-3"
              style={{ background: "var(--red-soft)", border: "1px solid rgba(232,0,45,0.2)" }}>
              <BanIcon className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "var(--red)" }} />
              <div style={{ color: "var(--red)" }}>
                <p className="font-semibold mb-1">该大学普通修改和加急修改均已截止</p>
                <p className="text-xs">出愿截止日期（{deadlineDateStr}）距今仅剩 {daysLeft ?? 0} 天（{workdaysLeft ?? 0} 个工作日），已超过加急修改的截止期限。请在下方选择其他尚未截止的大学继续提交。</p>
              </div>
            </div>
          )}
          {/* 仅普通已截止提示（加急仍可用） */}
          {!isFull && normalExpired && !urgentExpired && (
            <div className="mb-5 p-4 rounded-xl text-sm flex items-start gap-3"
              style={{ background: "#FFFBEB", border: "1px solid rgba(217,119,6,0.2)" }}>
              <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "#D97706" }} />
              <div style={{ color: "#92400E" }}>
                <p className="font-semibold mb-1">普通修改已截止，请使用加急修改</p>
                <p className="text-xs">距出愿截止日期（{deadlineDateStr}）仅剩 {daysLeft ?? 0} 天，普通修改（7天期限）已截止。请点击上方加急修改卡片，完成缴费后提交。</p>
              </div>
            </div>
          )}

          {/* 加急修改未激活提示（选中了加急但未完成缴费流程） */}
          {serviceType === 'urgent' && !urgentActivated && !urgentExpired && (
            <div className="mb-5 p-4 rounded-xl text-sm flex items-start gap-3"
              style={{ background: "#FFFBEB", border: "1px solid rgba(217,119,6,0.2)" }}>
              <Zap className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "#D97706" }} />
              <div style={{ color: "#92400E" }}>
                <p className="font-semibold mb-1">请先完成加急修改缴费</p>
                <p className="text-xs">选择加急修改前，需阅读缴费说明并上传付款截图。请点击上方加急修改卡片完成操作。</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmitClick} className="space-y-5">

            {/* 姓名 + 微信号 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--gray-600)" }}>
                  姓名 <span style={{ color: "var(--red)" }}>*</span>
                </label>
                <input type="text" value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={inputCls} style={inputBase} onFocus={onFocus} onBlur={onBlur}
                  placeholder="请输入姓名" required disabled={isLocked} />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--gray-600)" }}>
                  微信号 <span style={{ color: "var(--red)" }}>*</span>
                </label>
                <input type="text" value={formData.wechat}
                  onChange={(e) => setFormData({ ...formData, wechat: e.target.value })}
                  className={inputCls} style={inputBase} onFocus={onFocus} onBlur={onBlur}
                  placeholder="用于接收修改结果" required />
              </div>
            </div>

            {/* 手机号 */}
            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--gray-600)" }}>
                手机号 <span style={{ color: "var(--red)" }}>*</span>
              </label>
              <input type="tel" value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className={inputCls} style={inputBase} onFocus={onFocus} onBlur={onBlur}
                placeholder="请输入手机号" required disabled={isLocked} />
            </div>

            {/* 志望大学 + 志望专业 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--gray-600)" }}>
                  志望大学 <span style={{ color: "var(--red)" }}>*</span>
                </label>
                <select value={formData.university}
                  onChange={(e) => setFormData({ ...formData, university: e.target.value, faculty: "" })}
                  className={inputCls} style={inputBase} disabled={isFull} required>
                  <option value="">请选择大学</option>
                  {getUniversitiesWithDeadline().map(u => (
                    <option key={u} value={u}>{u}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--gray-600)" }}>
                  志望专业（学部） <span style={{ color: "var(--red)" }}>*</span>
                </label>
                <select value={formData.faculty}
                  onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                  className={inputCls} style={inputBase} disabled={isFull || !formData.university} required>
                  <option value="">{formData.university ? "请选择学部" : "请先选择大学"}</option>
                  {getFacultiesForUniversity(formData.university).map(f => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* 剩余次数提示 */}
            {canQuery && (
              <div
                className="flex items-center gap-2 px-4 py-3 rounded-xl text-xs"
                style={{
                  background: isFull ? "var(--red-soft)" : "#F0FDF4",
                  border: `1px solid ${isFull ? "rgba(232,0,45,0.2)" : "rgba(22,163,74,0.2)"}`,
                  color: isFull ? "var(--red)" : "#16A34A",
                }}
              >
                {countQuery.isLoading ? (
                  <><div className="w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />查询中...</>
                ) : isFull ? (
                  <><Lock className="w-3.5 h-3.5 flex-shrink-0" />该学部（{formData.university} · {formData.faculty}）的免费修改次数（{FREE_LIMIT}次）已用完，如需继续请联系客服付费提交。</>
                ) : (
                  <><CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />该学部已使用 {used}/{FREE_LIMIT} 次免费修改，剩余 {remaining} 次</>
                )}
              </div>
            )}

            {/* 出愿截止日期提示 */}
            {autoDeadline && !bothExpired && daysLeft !== null && daysLeft <= 14 && (
              <div className="mt-2 p-3 rounded-xl flex items-center gap-2 text-xs"
                style={{ background: "#FFFBEB", border: "1px solid rgba(217,119,6,0.2)" }}>
                <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#D97706" }} />
                <span style={{ color: "#92400E" }}>
                  出愿截止日期：{deadlineDateStr}，距今仅剩 <strong>{daysLeft} 天</strong>（{workdaysLeft} 个工作日），请尽快提交。
                </span>
              </div>
            )}

            {/* 志望理由书文本框 — 加急未激活时禁用 */}
            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--gray-600)" }}>
                志望理由书内容 <span style={{ color: "var(--red)" }}>*</span>
                <span className="font-normal ml-2" style={{ color: "var(--gray-400)" }}>请直接粘贴或输入文本，不接受文件上传</span>
              </label>
              <textarea
                value={formData.essayContent}
                onChange={(e) => setFormData({ ...formData, essayContent: e.target.value })}
                rows={12}
                className="w-full px-3 py-2.5 text-sm rounded-xl outline-none transition-all resize-y disabled:opacity-50 disabled:cursor-not-allowed"
                style={inputBase} onFocus={onFocus} onBlur={onBlur}
                placeholder={
                  serviceType === 'urgent' && !urgentActivated
                    ? "请先点击上方加急修改卡片，完成缴费流程后方可填写内容..."
                    : "请在此处粘贴或输入您的志望理由书全文内容..."
                }
                disabled={!canSubmit || (serviceType === 'urgent' && !urgentActivated)}
                required
              />
              {/* 字数统计 */}
              {(() => {
                const SUGGESTED_MAX = 800;
                const count = formData.essayContent.length;
                const pct = Math.min(count / SUGGESTED_MAX, 1);
                const isOver = count > SUGGESTED_MAX;
                const isNear = count >= SUGGESTED_MAX * 0.9 && !isOver;
                const barColor = isOver ? "var(--red)" : isNear ? "#D97706" : "var(--blue)";
                const textColor = isOver ? "var(--red)" : isNear ? "#D97706" : "var(--gray-400)";
                return (
                  <div className="mt-2 space-y-1.5">
                    <div className="w-full h-1 rounded-full overflow-hidden" style={{ background: "var(--gray-100)" }}>
                      <div className="h-full rounded-full transition-all duration-300" style={{ width: `${pct * 100}%`, background: barColor }} />
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs" style={{ color: textColor }}>
                        {count === 0 ? (
                          <span style={{ color: "var(--gray-400)" }}>建议字数：400 – 800 字</span>
                        ) : isOver ? (
                          <>已输入 <strong>{count}</strong> 字 · 超出建议上限 {count - SUGGESTED_MAX} 字，请酌情精简</>
                        ) : (
                          <>已输入 <strong>{count}</strong> / {SUGGESTED_MAX} 字{isNear ? "（即将达到建议上限）" : ""}</>
                        )}
                      </span>
                      {isLocked && (
                        <span className="text-xs flex items-center gap-1" style={{ color: "var(--red)" }}>
                          <Lock className="w-3 h-3" />{bothExpired ? "预约已截止" : "免费次数已用完"}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* 加急修改已激活 — 显示已上传截图信息 */}
            {serviceType === 'urgent' && urgentActivated && paymentScreenshotUrl && (
              <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(22,163,74,0.3)", background: "#F0FDF4" }}>
                <div className="px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: "#16A34A" }} />
                    <div>
                      <span className="text-sm font-semibold" style={{ color: "#15803D" }}>付款截图已上传</span>
                      <p className="text-xs mt-0.5" style={{ color: "#16A34A" }}>加急修改服务已激活，管理员将审核后开始处理</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <img
                      src={paymentScreenshotUrl}
                      alt="付款截图"
                      className="rounded-lg object-cover flex-shrink-0"
                      style={{ width: 44, height: 44, border: "1px solid rgba(22,163,74,0.3)" }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setUrgentActivated(false);
                        setPaymentScreenshotUrl(null);
                        setServiceType('normal');
                      }}
                      className="text-xs px-2.5 py-1 rounded-lg transition-all"
                      style={{ color: "var(--gray-500)", background: "var(--gray-100)" }}
                    >
                      重新上传
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 备注 */}
            <div>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--gray-600)" }}>备注说明</label>
              <textarea value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={3} className="w-full px-3 py-2.5 text-sm rounded-xl outline-none transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                style={inputBase} onFocus={onFocus} onBlur={onBlur}
                placeholder="如有特殊要求请在此说明..." disabled={!canSubmit || (serviceType === 'urgent' && !urgentActivated)} />
            </div>

            {/* 服务规则提示条 */}
            <div
              className="flex items-center gap-3 p-3.5 rounded-xl cursor-pointer transition-all"
              style={{
                background: agreedToRules ? "#F0FDF4" : "var(--gray-50)",
                border: `1px solid ${agreedToRules ? "rgba(22,163,74,0.3)" : "var(--gray-200)"}`,
              }}
              onClick={() => !agreedToRules && canSubmit && setShowRulesModal(true)}
            >
              {agreedToRules ? (
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: "#16A34A" }} />
              ) : (
                <ShieldCheck className="w-4 h-4 flex-shrink-0" style={{ color: "var(--gray-400)" }} />
              )}
              <div className="flex-1 min-w-0">
                <span className="text-xs font-semibold" style={{ color: agreedToRules ? "#16A34A" : "var(--gray-700)" }}>
                  {agreedToRules ? "已同意服务规则与受理条件" : "提交前需阅读并同意服务规则"}
                </span>
                {!agreedToRules && (
                  <p className="text-xs mt-0.5" style={{ color: "var(--gray-400)" }}>点击提交按钮后将弹出规则说明，同意后自动提交</p>
                )}
              </div>
              {!agreedToRules && (
                <span className="text-xs font-semibold px-2.5 py-1 rounded-lg flex-shrink-0"
                  style={{ background: "var(--blue-soft)", color: "var(--blue)" }}>
                  查看规则
                </span>
              )}
            </div>

            {/* 错误提示 */}
            {submitError && (
              <div className="flex items-start gap-2 p-3 rounded-xl text-sm"
                style={{ background: "var(--red-soft)", border: "1px solid rgba(232,0,45,0.2)", color: "var(--red)" }}>
                <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            )}

            {/* 提交按钮 */}
            <button
              type="submit"
              disabled={submitting || !canSubmit || (serviceType === 'urgent' && !urgentActivated)}
              className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold rounded-xl transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
              style={{
                background: (!canSubmit || (serviceType === 'urgent' && !urgentActivated)) ? "var(--gray-200)" : serviceType === 'urgent' ? "#D97706" : "var(--blue)",
                color: (!canSubmit || (serviceType === 'urgent' && !urgentActivated)) ? "var(--gray-400)" : "#fff",
              }}
            >
              {bothExpired ? (
                <><BanIcon className="w-4 h-4" />请在下方选择其他未截止的大学提交</>
              ) : isFull ? (
                <><Lock className="w-4 h-4" />免费次数已用完（请联系客服）</>
              ) : serviceType === 'urgent' && !urgentActivated ? (
                <><Lock className="w-4 h-4" />请先完成加急修改缴费流程</>
              ) : submitting ? (
                <><div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />提交中...</>
              ) : serviceType === 'urgent' ? (
                <><Zap className="w-4 h-4" />提交加急修改申请（¥5,000）</>
              ) : (
                <><Send className="w-4 h-4" />提交普通修改申请（免费）</>
              )}
            </button>
          </form>
        </div>

        {/* ── 页脚链接 ── */}
        <div className="pt-2 pb-6 grid grid-cols-2 md:grid-cols-3 gap-2">
          {[
            { label: "院校库搜索", href: "/universities" },
            { label: "EJU / JLPT 考试指南", href: "/exams" },
            { label: "出愿时间表", href: "/schedule" },
            { label: "出愿准备清单", href: "/checklist" },
            { label: "面试辅导服务", href: "/interview-service" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs py-2.5 px-3 rounded-xl text-center transition-all"
              style={{ border: "1px solid var(--gray-200)", color: "var(--blue)", background: "var(--white)" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--blue-soft)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "var(--white)"; }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
