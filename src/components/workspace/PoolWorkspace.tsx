import React, { useState } from "react";
import {
  Layers,
  Plus,
  Filter,
  Calculator,
  Search,
  Trash2,
  SlidersHorizontal,
  Activity,
  X,
  Settings2,
  Loader2
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

export function PoolWorkspace() {
  const [selectedPool, setSelectedPool] = useState<number>(1);
  const [showRuleModal, setShowRuleModal] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);

  const pools = [
    {
      id: 1,
      name: "商业地产信托不良包 A",
      totalValue: 4500,
      avgRisk: 62,
      count: 12,
    },
    {
      id: 2,
      name: "中小企业纯信用贷款 B",
      totalValue: 1200,
      avgRisk: 85,
      count: 340,
    },
    {
      id: 3,
      name: "沿海地区消费金融 C",
      totalValue: 800,
      avgRisk: 42,
      count: 1560,
    },
  ];

  return (
    <div className="flex h-full w-full overflow-hidden bg-background">
      {/* Sidebar */}
      <div className="w-80 shrink-0 border-r border-border/40 h-full flex flex-col bg-card/80 backdrop-blur-md">
        <div className="p-4 border-b border-border/40 shrink-0 flex items-center justify-between">
          <h2 className="text-sm font-semibold tracking-tight text-foreground/90 flex items-center gap-2">
            <Layers className="w-4 h-4 text-primary" />
            资产包 (Asset Pools)
          </h2>
          <button className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-muted text-muted-foreground transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <ScrollArea className="flex-1 p-2">
          <div className="flex flex-col gap-2">
            {pools.map((pool) => (
              <div
                key={pool.id}
                onClick={() => setSelectedPool(pool.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedPool === pool.id ? "border-primary bg-background shadow-sm" : "border-transparent hover:border-border/40 hover:bg-card/60"}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold text-sm tracking-tight">
                    {pool.name}
                  </span>
                </div>
                <div className="flex items-end justify-between mt-4">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] uppercase text-muted-foreground font-medium">
                      总价值
                    </span>
                    <span className="text-xs font-mono font-bold font-semibold">
                      ¥{pool.totalValue}万
                    </span>
                  </div>
                  <Badge
                    variant="outline"
                    className="text-[9px] shadow-none bg-muted/20"
                  >
                    包含 {pool.count} 笔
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
                  POOL-2026-A{selectedPool}
                </Badge>
                <Badge
                  variant="secondary"
                  className="text-[10px] bg-emerald-500/10 text-emerald-600 shadow-none"
                >
                  已定价
                </Badge>
              </div>
              <h1 className="text-3xl font-serif tracking-tight text-foreground/90 mb-2">
                {pools.find((p) => p.id === selectedPool)?.name || "未知资产包"}
              </h1>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                基于信用评级、底层资产类型和逾期天数进行自动筛选。可用于后续交易结构测算。
              </p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowRuleModal(true)} className="text-sm font-medium px-4 py-2 bg-card border border-border/60 rounded-xl hover:bg-muted shadow-sm transition-all flex items-center gap-2">
                <Filter className="w-4 h-4" /> 自动构建规则
              </button>
              <button onClick={() => {
                setIsCalculating(true);
                setTimeout(() => setIsCalculating(false), 2000);
              }} className="text-sm font-medium px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 shadow-sm transition-all flex items-center gap-2 min-w-[120px] justify-center whitespace-nowrap">
                {isCalculating ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Calculator className="w-4 h-4" /> 重新估值</>}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 flex-1 min-h-0">
            <div className="col-span-2 flex flex-col gap-6 h-full">
              <div className="bg-card border border-border/40 rounded-2xl p-6 shadow-sm flex flex-col flex-1 min-h-0">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    包内资产池概览
                  </h3>
                  <div className="flex items-center bg-muted/30 border border-border/60 rounded-lg px-2 py-1 text-xs">
                    <Search className="w-3.5 h-3.5 text-muted-foreground mr-1" />
                    <input
                      type="text"
                      placeholder="搜索资产..."
                      className="bg-transparent border-none outline-none w-32"
                    />
                  </div>
                </div>
                <div className="flex-1 overflow-auto border border-border/50 rounded-xl relative">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/30 sticky top-0 backdrop-blur-sm z-10 text-xs text-muted-foreground uppercase">
                      <tr>
                        <th className="px-4 py-3 text-left font-semibold">
                          标的名称 (Asset)
                        </th>
                        <th className="px-4 py-3 text-right font-semibold">
                          权重 (Weight)
                        </th>
                        <th className="px-4 py-3 text-right font-semibold">
                          本金规模
                        </th>
                        <th className="px-4 py-3 text-right font-semibold">
                          预期 IRR
                        </th>
                        <th className="px-4 py-3 text-right font-semibold">
                          操作
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/40 font-mono text-xs">
                      <tr className="hover:bg-muted/10">
                        <td className="px-4 py-3 text-foreground font-sans">
                          朝阳区某某商业广场债权
                        </td>
                        <td className="px-4 py-3 text-right text-primary">
                          15.2%
                        </td>
                        <td className="px-4 py-3 text-right">¥1,200万</td>
                        <td className="px-4 py-3 text-right text-emerald-600">
                          8.5%
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button className="text-muted-foreground hover:text-destructive">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                      <tr className="hover:bg-muted/10">
                        <td className="px-4 py-3 text-foreground font-sans">
                          滨海新区工业园区厂房债权
                        </td>
                        <td className="px-4 py-3 text-right text-primary">
                          12.5%
                        </td>
                        <td className="px-4 py-3 text-right">¥550万</td>
                        <td className="px-4 py-3 text-right text-emerald-600">
                          9.2%
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button className="text-muted-foreground hover:text-destructive">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                      <tr className="hover:bg-muted/10">
                        <td className="px-4 py-3 text-foreground font-sans">
                          ...（展示其余资产记录）
                        </td>
                        <td className="px-4 py-3 text-right text-muted-foreground">
                          --
                        </td>
                        <td className="px-4 py-3 text-right text-muted-foreground">
                          --
                        </td>
                        <td className="px-4 py-3 text-right text-muted-foreground">
                          --
                        </td>
                        <td className="px-4 py-3 text-right"></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="col-span-1 flex flex-col gap-6 overflow-y-auto">
              <div className="rounded-2xl border border-border/40 bg-card p-6 shadow-sm">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4" />
                  入池规则
                </h3>
                <div className="flex flex-col gap-3 font-mono text-xs">
                  <div className="flex flex-col p-3 border border-border/50 rounded-lg bg-muted/10">
                    <span className="text-muted-foreground mb-1">
                      风险评分限制
                    </span>
                    <span className="font-semibold text-sm">
                      avg_risk &lt;= 65
                    </span>
                  </div>
                  <div className="flex flex-col p-3 border border-border/50 rounded-lg bg-muted/10">
                    <span className="text-muted-foreground mb-1">
                      资产类型 (Asset Type)
                    </span>
                    <span className="font-semibold text-sm">
                      ["商业地产", "工业厂房"]
                    </span>
                  </div>
                  <div className="flex flex-col p-3 border border-border/50 rounded-lg bg-muted/10">
                    <span className="text-muted-foreground mb-1">
                      逾期时间 (Days Past Due)
                    </span>
                    <span className="font-semibold text-sm">&gt; 360 days</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-border/40 bg-card p-6 shadow-sm flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-3">
                  <Activity className="w-6 h-6" />
                </div>
                <span className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-1">
                  包裹加权 IRR
                </span>
                <span className="text-3xl font-serif text-primary">12.4%</span>
                <p className="text-xs text-muted-foreground mt-4 px-2">
                  基于当前池内权重分布及各个底层资产预期 IRR 的加权值。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 自动构建规则 Modal */}
      {showRuleModal && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center animate-in fade-in duration-200">
          <div className="bg-card w-full max-w-2xl rounded-2xl border border-border/60 shadow-xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-border/40 flex items-center justify-between bg-muted/10">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <Filter className="w-4 h-4 text-primary" />
                池化规则自动构建 (Pool Criteria)
              </h3>
              <button onClick={() => setShowRuleModal(false)} className="text-muted-foreground hover:text-foreground p-1 rounded-md hover:bg-muted transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-6">
               <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex flex-col gap-2">
                     <label className="font-medium text-foreground">底层资产类型分布</label>
                     <div className="flex flex-wrap gap-2">
                       <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 shrink-0">商业地产</Badge>
                       <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 shrink-0">工业厂房</Badge>
                       <Badge variant="outline" className="text-muted-foreground shrink-0 cursor-pointer hover:bg-muted">信用贷款</Badge>
                       <Badge variant="outline" className="text-muted-foreground shrink-0 cursor-pointer hover:bg-muted">贸易保理</Badge>
                     </div>
                  </div>
                  <div className="flex flex-col gap-2">
                     <label className="font-medium text-foreground">目标资产包规模</label>
                     <div className="flex items-center gap-2">
                       <input type="number" defaultValue="5000" className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 outline-none focus:border-primary text-sm transition-colors" />
                       <span className="text-muted-foreground">万</span>
                     </div>
                  </div>
                  <div className="flex flex-col gap-2">
                     <label className="font-medium text-foreground">逾期天数 (DPD) 下限</label>
                     <input type="number" defaultValue="360" className="bg-background border border-border/50 rounded-lg px-3 py-2 outline-none focus:border-primary text-sm transition-colors" />
                  </div>
                  <div className="flex flex-col gap-2">
                     <label className="font-medium text-foreground">底层债权健康得分门槛</label>
                     <input type="number" defaultValue="65" className="bg-background border border-border/50 rounded-lg px-3 py-2 outline-none focus:border-primary text-sm transition-colors" />
                  </div>
               </div>
               
               <div className="bg-muted/30 border border-border/40 p-4 rounded-xl flex items-start gap-3">
                 <Settings2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                 <div className="flex flex-col text-sm">
                   <span className="font-medium">动态剔除规则 (AI Driven)</span>
                   <span className="text-muted-foreground mt-1">系统将自动剔除涉诉超过3次、或核心抵押物已处于司法拍卖流拍阶段的底层标的，保证资产包结构纯净度。</span>
                 </div>
               </div>
            </div>
            <div className="p-4 border-t border-border/40 bg-muted/10 flex justify-end gap-3">
              <button onClick={() => setShowRuleModal(false)} className="px-4 py-2 rounded-xl text-sm font-medium hover:bg-muted text-foreground transition-colors border border-border/40 bg-background shadow-sm">取消设置</button>
              <button onClick={() => setShowRuleModal(false)} className="px-4 py-2 shrink-0 bg-primary text-primary-foreground text-sm font-medium rounded-xl hover:bg-primary/90 shadow-sm transition-all flex items-center gap-2">
                 生成筛选逻辑
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
