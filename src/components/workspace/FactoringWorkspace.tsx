import React, { useState } from "react";
import {
  Receipt,
  Plus,
  Search,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Calculator,
  FileCheck2,
  Filter,
  X,
  Sparkles,
  Link as LinkIcon
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";

export function FactoringWorkspace() {
  const [selectedAr, setSelectedAr] = useState<number>(1);
  const [showAIReview, setShowAIReview] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);

  const ars = [
    {
      id: 1,
      debtor: "某大型新星汽车制造厂",
      seller: "杭州云链汽配有限公司",
      amount: 500,
      status: "已确权",
      duedate: "2026-08-15",
    },
    {
      id: 2,
      debtor: "中国某建筑三局",
      seller: "江苏隆建材贸易商行",
      amount: 1200,
      status: "审核中",
      duedate: "2026-11-20",
    },
    {
      id: 3,
      debtor: "某电商平台超级会员",
      seller: "广州速达物流有限公司",
      amount: 350,
      status: "发票异常",
      duedate: "2026-06-30",
    },
  ];

  const selectedArData = ars.find((a) => a.id === selectedAr) || ars[0];
  const invoiceTotal = selectedArData.amount * 10000;
  const amountSuggest = invoiceTotal * 0.8 - invoiceTotal * 0.015;

  return (
    <div className="flex h-full w-full overflow-hidden bg-background">
      {/* Sidebar */}
      <div className="w-80 shrink-0 border-r border-border/40 h-full flex flex-col bg-card/80 backdrop-blur-md">
        <div className="p-4 border-b border-border/40 shrink-0 flex items-center justify-between">
          <h2 className="text-sm font-semibold tracking-tight text-foreground/90 flex items-center gap-2">
            <Receipt className="w-4 h-4 text-primary" />
            保理/应收账款池
          </h2>
          <button className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-muted text-muted-foreground transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <ScrollArea className="flex-1 p-2">
          <div className="flex flex-col gap-2">
            {ars.map((ar) => (
              <div
                key={ar.id}
                onClick={() => setSelectedAr(ar.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedAr === ar.id ? "border-primary bg-background shadow-sm" : "border-transparent hover:border-border/40 hover:bg-card/60"}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold text-sm tracking-tight truncate pr-2">
                    {ar.seller}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mb-3 truncate flex items-center gap-1">
                  <FileText className="w-3 h-3" /> {ar.debtor}
                </p>
                <div className="flex items-end justify-between mt-2">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] uppercase text-muted-foreground font-medium">
                      票面金额
                    </span>
                    <span className="text-xs font-mono font-bold">
                      ¥{ar.amount}万
                    </span>
                  </div>
                  <Badge
                    variant="outline"
                    className={`text-[9px] shadow-none ${ar.status === "发票异常" ? "border-amber-500/20 bg-amber-500/5 text-amber-600" : ar.status === "已确权" ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-600" : "bg-muted/20"}`}
                  >
                    {ar.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Main Panel */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto relative bg-[#fafafc]">
        <div className="p-8 h-full flex flex-col max-w-6xl mx-auto w-full">
          <div className="flex items-start justify-between mb-8 shrink-0">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge
                  variant="outline"
                  className="font-mono text-[10px] bg-card"
                >
                  AR-REQ-{selectedAr}
                </Badge>
                <Badge
                  variant="secondary"
                  className="text-[10px] bg-primary/10 text-primary shadow-none"
                >
                  隐蔽型保理 (无追索权)
                </Badge>
              </div>
              <h1 className="text-3xl font-serif tracking-tight text-foreground/90 mb-2">
                {ars.find((a) => a.id === selectedAr)?.debtor} - 供应商融资
              </h1>
              <p className="text-sm text-muted-foreground">
                处理发票查验、贸易背景审查、核心企业确权以及融资折扣测算。
              </p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowAIReview(true)} className="text-sm font-medium px-4 py-2 bg-card border border-border/60 rounded-xl hover:bg-muted shadow-sm transition-all flex items-center gap-2">
                <FileCheck2 className="w-4 h-4" /> 贸易背景智审
              </button>
              <button onClick={() => {
                setIsCalculating(true);
                setTimeout(() => setIsCalculating(false), 2000);
              }} className="text-sm font-medium px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 shadow-sm transition-all flex items-center gap-2 min-w-[160px] justify-center whitespace-nowrap">
                {isCalculating ? <Sparkles className="w-4 h-4 animate-pulse" /> : <><Calculator className="w-4 h-4" /> 融资折扣率测算</>}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 flex-1 min-h-0">
            <div className="col-span-2 flex flex-col gap-6">
              {/* Invoice Pool */}
              <div className="bg-card border border-border/40 rounded-2xl p-6 shadow-sm flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold flex items-center gap-2 uppercase tracking-wider text-muted-foreground">
                    底项发票与凭证列表
                  </h3>
                  <div className="flex items-center bg-muted/30 border border-border/60 rounded-lg px-2 py-1 text-xs">
                    <Search className="w-3.5 h-3.5 text-muted-foreground mr-1" />
                    <input
                      type="text"
                      placeholder="发票号/销货方..."
                      className="bg-transparent border-none outline-none w-32"
                    />
                  </div>
                </div>
                <div className="border border-border/50 rounded-xl overflow-hidden relative">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-muted/30 text-xs text-muted-foreground font-medium">
                      <tr>
                        <th className="p-3">发票代码/号码</th>
                        <th className="p-3">开票日期</th>
                        <th className="p-3 text-right">价税合计</th>
                        <th className="p-3">税务局验真</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/40 font-mono text-xs">
                      <tr className="hover:bg-muted/10">
                        <td className="p-3 font-medium text-foreground">
                          011002200 / {33880000 + selectedAr * 10}
                        </td>
                        <td className="p-3">2026-03-12</td>
                        <td className="p-3 text-right">¥{new Intl.NumberFormat("zh-CN").format(invoiceTotal * 0.4)}</td>
                        <td className="p-3">
                          <span className="flex items-center gap-1 text-emerald-600">
                            <CheckCircle2 className="w-3.5 h-3.5" /> 验真通过
                          </span>
                        </td>
                      </tr>
                      <tr className="hover:bg-muted/10">
                        <td className="p-3 font-medium text-foreground">
                          011002200 / {33880011 + selectedAr * 10}
                        </td>
                        <td className="p-3">2026-03-15</td>
                        <td className="p-3 text-right">¥{new Intl.NumberFormat("zh-CN").format(invoiceTotal * 0.4)}</td>
                        <td className="p-3">
                          <span className="flex items-center gap-1 text-emerald-600">
                            <CheckCircle2 className="w-3.5 h-3.5" /> 验真通过
                          </span>
                        </td>
                      </tr>
                      {selectedAr % 2 !== 0 && (
                        <tr className="hover:bg-muted/10 bg-amber-500/5">
                          <td className="p-3 font-medium text-foreground">
                            031002100 / {89128800 + selectedAr}
                          </td>
                          <td className="p-3">2026-03-20</td>
                          <td className="p-3 text-right">¥{new Intl.NumberFormat("zh-CN").format(invoiceTotal * 0.2)}</td>
                          <td className="p-3">
                            <span className="flex items-center gap-1 text-amber-600">
                              <AlertTriangle className="w-3.5 h-3.5" />{" "}
                              冲红/作废风险
                            </span>
                          </td>
                        </tr>
                       )}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card border border-border/40 rounded-2xl p-6 shadow-sm">
                  <h4 className="text-sm font-semibold mb-4">
                    核心企业确权进度
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium">中交单据签章</span>
                        <span className="text-emerald-600">完成</span>
                      </div>
                      <Progress value={100} className="h-1.5" />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium">
                          中登网应收账款转让登记
                        </span>
                        <span className="text-amber-600">处理中 (70%)</span>
                      </div>
                      <Progress
                        value={70}
                        className="h-1.5 [&>div]:bg-amber-500"
                      />
                    </div>
                  </div>
                </div>
                <div className="bg-card border border-border/40 rounded-2xl p-6 shadow-sm">
                  <h4 className="text-sm font-semibold mb-4">
                    核心企业可用额度
                  </h4>
                  <div className="text-3xl font-serif text-foreground/90">
                    ¥{2.8 + selectedAr * 0.5}{" "}
                    <span className="text-sm text-muted-foreground font-sans">
                      亿
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    总授信: {10 + selectedAr * 2}亿 | 占用: {(10 + selectedAr * 2 - (2.8 + selectedAr * 0.5)).toFixed(1)}亿
                  </p>
                </div>
              </div>
            </div>

            <div className="col-span-1 flex flex-col gap-6">
              <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 shadow-sm flex flex-col">
                <h4 className="text-sm font-semibold text-primary mb-4 flex items-center gap-2">
                  <Calculator className="w-4 h-4" /> 融资放款试算
                </h4>
                <div className="space-y-4 text-sm">
                  <div className="flex justify-between items-center border-b border-border/50 pb-2">
                    <span className="text-muted-foreground">发票总金额</span>
                    <span className="font-mono font-medium">¥{new Intl.NumberFormat("zh-CN").format(invoiceTotal)}</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-border/50 pb-2">
                    <span className="text-muted-foreground">
                      融资比例 (LTV)
                    </span>
                    <span className="font-mono font-medium">80%</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-border/50 pb-2">
                    <span className="text-muted-foreground">保理手续费率</span>
                    <span className="font-mono font-medium">1.5%</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-border/50 pb-2">
                    <span className="text-muted-foreground">
                      融资利率 (年化)
                    </span>
                    <span className="font-mono font-medium">6.8%</span>
                  </div>
                  <div className="pt-2">
                    <span className="text-xs uppercase text-muted-foreground font-semibold">
                      首笔建议放款金额
                    </span>
                    <div className="text-2xl font-mono font-bold text-primary mt-1">
                      ¥{new Intl.NumberFormat("zh-CN").format(amountSuggest)}
                    </div>
                  </div>
                </div>
                <button className="w-full mt-6 py-2 bg-primary text-primary-foreground font-medium rounded-xl shadow-sm text-sm">
                  发起付款审批
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 贸易背景智审 Modal */}
      {showAIReview && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center animate-in fade-in duration-200">
          <div className="bg-card w-full max-w-4xl rounded-2xl border border-border/60 shadow-xl overflow-hidden flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-border/40 flex items-center justify-between bg-muted/10 shrink-0">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                AI 贸易背景审查 (Trade Background Verification)
              </h3>
              <button onClick={() => setShowAIReview(false)} className="text-muted-foreground hover:text-foreground p-1 rounded-md hover:bg-muted transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-1 min-h-0">
               <div className="w-1/2 border-r border-border/40 p-6 flex flex-col gap-4 overflow-y-auto bg-muted/5">
                  <h4 className="text-xs uppercase font-semibold text-muted-foreground">基础档案凭证</h4>
                  <div className="border border-border/50 bg-background rounded-lg p-4 shadow-sm flex items-start gap-4">
                     <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center shrink-0">
                       <FileText className="w-5 h-5" />
                     </div>
                     <div>
                        <div className="font-medium text-sm mb-1">购销合同 2026-XQ-01.pdf</div>
                        <div className="text-xs text-muted-foreground">合同金额: ¥1,400,000 | 签署双方: 中交二局 - 隆建材</div>
                     </div>
                  </div>
                  <div className="border border-border/50 bg-background rounded-lg p-4 shadow-sm flex items-start gap-4">
                     <div className="w-10 h-10 bg-emerald-500/10 text-emerald-600 rounded-lg flex items-center justify-center shrink-0">
                       <Receipt className="w-5 h-5" />
                     </div>
                     <div>
                        <div className="font-medium text-sm mb-1">大额增值税专用发票 (2张)</div>
                        <div className="text-xs text-muted-foreground">总计: ¥1,250,000 | 状态: 国税总局查验相符</div>
                     </div>
                  </div>
                  <div className="border border-border/50 bg-background rounded-lg p-4 shadow-sm flex items-start gap-4">
                     <div className="w-10 h-10 bg-sky-500/10 text-sky-600 rounded-lg flex items-center justify-center shrink-0">
                       <LinkIcon className="w-5 h-5" />
                     </div>
                     <div>
                        <div className="font-medium text-sm mb-1">物流签收单 / 过磅单</div>
                        <div className="text-xs text-muted-foreground">交货地: 广州白云工程段 | 匹配状态: 与发票时间逻辑吻合</div>
                     </div>
                  </div>
               </div>
               <div className="w-1/2 p-6 flex flex-col gap-4 overflow-y-auto bg-background">
                 <h4 className="text-xs uppercase font-semibold text-muted-foreground">AI 审查结论</h4>
                 <div className="flex flex-col gap-3 font-mono text-sm">
                    <div className="flex items-center justify-between p-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5">
                       <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600"/> 货物流转逻辑</span>
                       <span className="text-emerald-700 font-semibold">完全匹配</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5">
                       <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-600"/> 发票与合同金额闭环</span>
                       <span className="text-emerald-700 font-semibold">无异常敞口</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg border border-amber-500/30 bg-amber-500/5">
                       <span className="flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-amber-600"/> 重复融资排查</span>
                       <span className="text-amber-700 font-semibold">中登网相似登记预警</span>
                    </div>
                 </div>
                 <div className="mt-auto pt-6 border-t border-border/40 text-sm">
                    <p className="text-muted-foreground leading-relaxed">
                       综合评估: 贸易背景<strong className="text-foreground font-semibold px-1">真实有效</strong>，交易链条完整。发票已防伪查验，建议人工复核中登网历史相似登记记录，排除“一票多融”风险。
                    </p>
                 </div>
               </div>
            </div>
            <div className="p-4 border-t border-border/40 bg-muted/10 flex justify-end gap-3 shrink-0">
              <button onClick={() => setShowAIReview(false)} className="px-6 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-xl hover:bg-primary/90 shadow-sm transition-all focus:ring-2 focus:ring-primary/20">
                 确认报告并生成工作底稿
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
