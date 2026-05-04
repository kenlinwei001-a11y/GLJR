import React, { useState } from "react";
import {
  Network,
  Plus,
  ArrowRight,
  Save,
  PlayCircle,
  Columns,
  AlignVerticalSpaceAround,
  TrendingUp,
  X,
  Loader2,
  BarChart3,
  Activity,
  CheckCircle2,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function DealWorkspace() {
  const [selectedDeal, setSelectedDeal] = useState<number>(1);
  const [showSimulation, setShowSimulation] = useState(false);
  const [simProgress, setSimProgress] = useState(0);

  const deals = [
    {
      id: 1,
      name: "NPL ABS 2026-01",
      type: "ABS",
      targetPool: "商业地产信托不良包 A",
    },
    {
      id: 2,
      name: "债务重组计划 X",
      type: "Restructuring",
      targetPool: "沿海地区消费金融 C",
    },
  ];

  return (
    <div className="flex h-full w-full overflow-hidden bg-background">
      {/* Sidebar */}
      <div className="w-80 shrink-0 border-r border-border/40 h-full flex flex-col bg-card/80 backdrop-blur-md">
        <div className="p-4 border-b border-border/40 shrink-0 flex items-center justify-between">
          <h2 className="text-sm font-semibold tracking-tight text-foreground/90 flex items-center gap-2">
            <Network className="w-4 h-4 text-primary" />
            交易结构 (Deal Structuring)
          </h2>
          <button className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-muted text-muted-foreground transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <ScrollArea className="flex-1 p-2">
          <div className="flex flex-col gap-2">
            {deals.map((deal) => (
              <div
                key={deal.id}
                onClick={() => setSelectedDeal(deal.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedDeal === deal.id ? "border-primary bg-background shadow-sm" : "border-transparent hover:border-border/40 hover:bg-card/60"}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold text-sm tracking-tight">
                    {deal.name}
                  </span>
                </div>
                <div className="flex items-end justify-between mt-4">
                  <div className="flex flex-col gap-0.5 max-w-[150px]">
                    <span className="text-[10px] uppercase text-muted-foreground font-medium">
                      底层资产池
                    </span>
                    <span
                      className="text-xs font-semibold truncate"
                      title={deal.targetPool}
                    >
                      {deal.targetPool}
                    </span>
                  </div>
                  <Badge
                    variant="outline"
                    className="text-[9px] shadow-none bg-primary/5 text-primary border-primary/20"
                  >
                    {deal.type}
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
                  DEAL-ID-{selectedDeal}
                </Badge>
                <Badge
                  variant="secondary"
                  className="text-[10px] bg-amber-500/10 text-amber-600 shadow-none"
                >
                  Draft (模拟中)
                </Badge>
              </div>
              <h1 className="text-3xl font-serif tracking-tight text-foreground/90 mb-2">
                {deals.find((d) => d.id === selectedDeal)?.name}
              </h1>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                将策略结果产品化为可执行交易结构，分配优先级与收益流向。
              </p>
            </div>
            <div className="flex gap-3">
              <button className="text-sm font-medium px-4 py-2 bg-card border border-border/60 rounded-xl hover:bg-muted shadow-sm transition-all flex items-center gap-2">
                <Save className="w-4 h-4" /> 保存草稿
              </button>
              <button onClick={() => {
                setShowSimulation(true);
                setSimProgress(0);
                let p = 0;
                const timer = setInterval(() => {
                  p += Math.random() * 20;
                  if (p > 100) {
                    setSimProgress(100);
                    clearInterval(timer);
                  } else {
                    setSimProgress(p);
                  }
                }, 200);
              }} className="text-sm font-medium px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 shadow-sm transition-all flex items-center gap-2">
                <PlayCircle className="w-4 h-4" /> 运行全套模拟
              </button>
            </div>
          </div>

          <Tabs
            defaultValue="tranches"
            className="flex-1 flex flex-col min-h-0"
          >
            <div className="border-b border-border/40 shrink-0 mb-6">
              <TabsList className="bg-transparent h-10 p-0 gap-8">
                <TabsTrigger
                  value="tranches"
                  className="text-sm font-medium data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 pb-2 focus-visible:ring-0"
                >
                  分层结构 (Tranches & Pricing)
                </TabsTrigger>
                <TabsTrigger
                  value="waterfall"
                  className="text-sm font-medium data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 pb-2 focus-visible:ring-0"
                >
                  现金流瀑布 (Waterfall Logic)
                </TabsTrigger>
                <TabsTrigger
                  value="sim"
                  className="text-sm font-medium data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 pb-2 focus-visible:ring-0"
                >
                  压力测试结果 (Simulation)
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent
              value="tranches"
              className="m-0 focus-visible:outline-none flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 pb-6"
            >
              <div className="col-span-2 border border-border/40 bg-card rounded-2xl shadow-sm overflow-hidden flex flex-col">
                <div className="p-4 border-b border-border/40 bg-muted/5 flex items-center justify-between">
                  <h3 className="text-sm font-semibold flex items-center gap-2">
                    <Columns className="w-4 h-4 text-primary" /> 分层编辑器
                  </h3>
                  <Badge
                    variant="outline"
                    className="font-mono text-xs bg-background"
                  >
                    Σ Ratio = 100%
                  </Badge>
                </div>
                <div className="p-6 flex-1 flex flex-col gap-4">
                  {/* Senior */}
                  <div className="flex items-center gap-4 p-4 border border-border/50 rounded-xl bg-background shadow-sm hover:border-primary/30 transition-colors cursor-pointer group">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold text-xs ring-4 ring-emerald-500/5">
                      A
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-semibold text-sm">
                          优先A级 (Senior)
                        </span>
                        <span className="text-xs text-muted-foreground font-mono">
                          Priority: 1
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-1.5 mb-2 overflow-hidden">
                        <div
                          className="bg-emerald-500 h-full"
                          style={{ width: "65%" }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-[10px] text-muted-foreground font-mono">
                        <span>比例: 65%</span>
                        <span>固定票息: 5.5%</span>
                        <span>预期 IRR: 5.5%</span>
                      </div>
                    </div>
                  </div>

                  {/* Mezz */}
                  <div className="flex items-center gap-4 p-4 border border-border/50 rounded-xl bg-background shadow-sm hover:border-primary/30 transition-colors cursor-pointer">
                    <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-xs ring-4 ring-amber-500/5">
                      M
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-semibold text-sm">
                          夹层级 (Mezzanine)
                        </span>
                        <span className="text-xs text-muted-foreground font-mono">
                          Priority: 2
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-1.5 mb-2 overflow-hidden">
                        <div
                          className="bg-amber-500 h-full"
                          style={{ width: "20%" }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-[10px] text-muted-foreground font-mono">
                        <span>比例: 20%</span>
                        <span>浮动票息: SOFR + 300bps</span>
                        <span>预期 IRR: 8.2%</span>
                      </div>
                    </div>
                  </div>

                  {/* Junior */}
                  <div className="flex items-center gap-4 p-4 border border-border/50 rounded-xl bg-background shadow-sm hover:border-primary/30 transition-colors cursor-pointer">
                    <div className="w-8 h-8 rounded-full bg-red-500/10 text-red-600 flex items-center justify-center font-bold text-xs ring-4 ring-red-500/5">
                      J
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-semibold text-sm">
                          劣后级 (Junior/Residual)
                        </span>
                        <span className="text-xs text-muted-foreground font-mono">
                          Priority: 3
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-1.5 mb-2 overflow-hidden">
                        <div
                          className="bg-red-500 h-full"
                          style={{ width: "15%" }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-[10px] text-muted-foreground font-mono">
                        <span>比例: 15%</span>
                        <span>剩余收益获取</span>
                        <span>预期 IRR: &gt; 18%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-span-1 border border-border/40 bg-card rounded-2xl shadow-sm p-6 flex flex-col items-center justify-center">
                <p className="text-sm text-muted-foreground text-center mb-4">
                  点击左侧分层卡片进入编辑模式，可修改发行价格、息差或触发加速清偿条件。
                </p>
                <div className="w-full aspect-square max-w-[200px] border-4 border-primary/20 rounded-full flex items-center justify-center border-t-primary border-r-amber-500 border-b-red-500 border-l-primary rotate-45 transform">
                  <div className="rotate-[-45deg] flex flex-col items-center">
                    <span className="text-xs font-semibold text-muted-foreground">
                      资产池信用增级
                    </span>
                    <span className="text-lg font-serif">配置完成</span>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent
              value="waterfall"
              className="m-0 focus-visible:outline-none flex-1 pb-6"
            >
              <div className="border border-border/40 bg-card rounded-2xl shadow-sm flex flex-col h-full min-h-[400px]">
                <div className="p-4 border-b border-border/40 bg-muted/5 flex items-center justify-between">
                  <h3 className="text-sm font-semibold flex items-center gap-2">
                    <AlignVerticalSpaceAround className="w-4 h-4 text-primary" />{" "}
                    分配引擎 (Allocation Engine)
                  </h3>
                </div>
                <div className="flex-1 p-8 flex flex-col items-center overflow-auto">
                  <div className="w-full max-w-2xl flex flex-col gap-3 relative">
                    {/* Waterfall Steps */}
                    {[
                      "税费与信托服务费 (Taxes & Fees)",
                      "优先A级利息 (Senior A Interest)",
                      "优先A级本金 (Senior A Principal)",
                      "夹层利息 (Mezzanine Interest)",
                      "夹层本金 (Mezzanine Principal)",
                      "劣后收益 (Junior Residual)",
                    ].map((step, idx) => (
                      <div key={idx} className="flex">
                        <div className="w-16 flex flex-col items-center shrink-0">
                          <div className="w-8 h-8 rounded-full border-2 border-primary/30 bg-primary/5 flex items-center justify-center font-mono text-xs font-bold text-primary z-10">
                            {idx + 1}
                          </div>
                          {idx < 5 && (
                            <div className="w-0.5 bg-primary/20 flex-1 my-1"></div>
                          )}
                        </div>
                        <div className="flex-1 bg-background border border-border/50 rounded-xl p-4 shadow-sm ml-2">
                          <h4 className="text-sm font-semibold text-foreground/90">
                            {step}
                          </h4>
                          <p className="text-xs text-muted-foreground mt-1 font-mono">
                            alloc(pool_cashflow[t], step_{idx + 1}_rule)
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent
              value="sim"
              className="m-0 focus-visible:outline-none flex-1 pb-6"
            >
              <div className="h-full flex flex-col items-center justify-center border border-border/40 bg-card rounded-2xl shadow-sm text-center p-8">
                <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-6">
                  <TrendingUp className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-serif mb-2">情景与模拟引擎</h3>
                <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">
                  通过注入回收率波动、拖延违约向量
                  (CDR/CPR)，实时演算各层级的突破点与收益率。
                </p>
                <button className="px-6 py-3 bg-primary text-primary-foreground font-medium rounded-xl shadow-sm">
                  启动计算阵列
                </button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* 压力测试模拟计算 Modal */}
      {showSimulation && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center animate-in fade-in duration-200">
          <div className="bg-card w-full max-w-lg rounded-2xl border border-border/60 shadow-xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-border/40 flex items-center justify-between bg-muted/10">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <Activity className="w-4 h-4 text-primary" />
                全套现金流瀑布模拟 (Simulation)
              </h3>
              <button onClick={() => setShowSimulation(false)} className="text-muted-foreground hover:text-foreground p-1 rounded-md hover:bg-muted transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-8 flex flex-col items-center justify-center text-center">
               {simProgress < 100 ? (
                 <>
                   <Loader2 className="w-12 h-12 text-primary animate-spin mb-6" />
                   <h4 className="text-lg font-serif mb-2">正在计算蒙特卡洛情景...</h4>
                   <p className="text-sm text-muted-foreground mb-6">演算回收率区间与分层突破概率组合</p>
                   <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                     <div className="bg-primary h-full transition-all duration-300" style={{ width: `${simProgress}%` }}></div>
                   </div>
                   <span className="text-xs font-mono mt-2 text-muted-foreground">{Math.floor(simProgress)}%</span>
                 </>
               ) : (
                 <div className="w-full flex flex-col text-left animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="flex items-center gap-3 mb-6 bg-emerald-500/10 text-emerald-700 p-4 rounded-xl border border-emerald-500/20">
                      <CheckCircle2 className="w-6 h-6 shrink-0 text-emerald-500" />
                      <div>
                        <p className="font-medium text-sm">演算完成</p>
                        <p className="text-xs opacity-80 mt-0.5">基于底项资产 CDR=3.5%, CPR=5.0% 的压力测试通过</p>
                      </div>
                    </div>
                    <div className="space-y-4 font-mono text-sm">
                       <div className="flex items-center justify-between border-b border-border/50 pb-2">
                          <span className="text-muted-foreground">优先A级 违约倍数 (Default Mlt.)</span>
                          <span className="text-emerald-600 font-bold">5.2x</span>
                       </div>
                       <div className="flex items-center justify-between border-b border-border/50 pb-2">
                          <span className="text-muted-foreground">夹层级 收益收敛区间</span>
                          <span className="text-foreground font-bold">7.8% - 8.4%</span>
                       </div>
                       <div className="flex items-center justify-between border-b border-border/50 pb-2">
                          <span className="text-muted-foreground">劣后级 IRR 均值</span>
                          <span className="text-primary font-bold">22.4%</span>
                       </div>
                    </div>
                 </div>
               )}
            </div>
            {simProgress >= 100 && (
              <div className="p-4 border-t border-border/40 bg-muted/10 flex justify-end gap-3 animate-in fade-in duration-300">
                <button onClick={() => setShowSimulation(false)} className="px-6 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-xl hover:bg-primary/90 shadow-sm transition-all focus:ring-2 focus:ring-primary/20">
                   查看详细报告
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
