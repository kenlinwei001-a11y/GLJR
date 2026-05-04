import React, { useState } from "react";
import {
  Landmark,
  Plus,
  Scale,
  DollarSign,
  Percent,
  PieChart,
  Activity,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

export function CapitalWorkspace() {
  const [selectedFund, setSelectedFund] = useState<number>(1);

  const funds = [
    {
      id: 1,
      name: "国有大行授信信贷",
      type: "Debt",
      cost: "3.8%",
      limit: 50000,
    },
    {
      id: 2,
      name: "境外夹层私募基金",
      type: "Mezzanine",
      cost: "8.5%",
      limit: 15000,
    },
    { id: 3, name: "自有劣后资本", type: "Equity", cost: "12.0%", limit: 5000 },
  ];

  return (
    <div className="flex h-full w-full overflow-hidden bg-background">
      {/* Sidebar */}
      <div className="w-80 shrink-0 border-r border-border/40 h-full flex flex-col bg-card/80 backdrop-blur-md">
        <div className="p-4 border-b border-border/40 shrink-0 flex items-center justify-between">
          <h2 className="text-sm font-semibold tracking-tight text-foreground/90 flex items-center gap-2">
            <Landmark className="w-4 h-4 text-primary" />
            资金池面板 (Capital)
          </h2>
          <button className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-muted text-muted-foreground transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <ScrollArea className="flex-1 p-2">
          <div className="flex flex-col gap-2">
            {funds.map((fund) => (
              <div
                key={fund.id}
                onClick={() => setSelectedFund(fund.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedFund === fund.id ? "border-primary bg-background shadow-sm" : "border-transparent hover:border-border/40 hover:bg-card/60"}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold text-sm tracking-tight">
                    {fund.name}
                  </span>
                </div>
                <div className="flex items-end justify-between mt-4">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] uppercase text-muted-foreground font-medium">
                      资金成本
                    </span>
                    <span className="text-xs font-mono font-semibold">
                      {fund.cost}
                    </span>
                  </div>
                  <Badge
                    variant="outline"
                    className={`text-[9px] shadow-none ${fund.type === "Equity" ? "border-amber-500/20 bg-amber-500/5 text-amber-600" : "border-primary/20 bg-primary/5 text-primary"}`}
                  >
                    {fund.type}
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
                  FUND-UID-{selectedFund}
                </Badge>
                <Badge
                  variant="secondary"
                  className="text-[10px] bg-emerald-500/10 text-emerald-600 shadow-none"
                >
                  可用余度额充足
                </Badge>
              </div>
              <h1 className="text-3xl font-serif tracking-tight text-foreground/90 mb-2">
                {funds.find((f) => f.id === selectedFund)?.name}
              </h1>
              <p className="text-sm text-muted-foreground">
                统筹融资结构，监控实际加权资金成本并作用于交易决策杠杆分析。
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 flex flex-col gap-6">
              <div className="bg-card border border-border/40 rounded-2xl shadow-sm p-6">
                <h3 className="text-sm font-semibold flex items-center gap-2 mb-6 uppercase tracking-wider text-muted-foreground">
                  <DollarSign className="w-4 h-4 text-primary" />
                  资金配置划拨映射表 (Allocations)
                </h3>

                <div className="border border-border/40 rounded-xl overflow-hidden text-sm">
                  <table className="w-full text-left">
                    <thead className="bg-muted/30 text-xs text-muted-foreground font-medium">
                      <tr>
                        <th className="p-4">关联交易项目 / 资产组合</th>
                        <th className="p-4">当前划拨规模</th>
                        <th className="p-4">成本加价 (Markup)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/40 font-mono text-xs">
                      <tr className="hover:bg-muted/10">
                        <td className="p-4 font-sans font-medium text-foreground">
                          NPL ABS 2026-01
                        </td>
                        <td className="p-4">¥8,000万</td>
                        <td className="p-4 text-muted-foreground">+ 0 bps</td>
                      </tr>
                      <tr className="hover:bg-muted/10">
                        <td className="p-4 font-sans font-medium text-foreground">
                          房地产保理组合 Beta
                        </td>
                        <td className="p-4">¥2,500万</td>
                        <td className="p-4 text-amber-600">
                          + 150 bps (风险溢价)
                        </td>
                      </tr>
                      <tr>
                        <td colSpan={3} className="p-4">
                          <button className="text-xs font-medium text-primary hover:text-primary/80 flex items-center gap-1">
                            <Plus className="w-3.5 h-3.5" /> 新增划拨
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-card border border-border/40 rounded-2xl shadow-sm p-6 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
                    <Scale className="w-4 h-4" /> WACC (加权平均资本成本) 模拟器
                  </span>
                  <p className="text-sm text-foreground/80 max-w-md">
                    当前资金盘整体 WACC:{" "}
                    <span className="font-mono font-bold text-primary text-xl ml-2">
                      5.42%
                    </span>
                  </p>
                </div>
                <button className="px-6 py-2.5 bg-primary text-primary-foreground font-medium text-sm rounded-xl shadow-sm">
                  进入全局调节
                </button>
              </div>
            </div>

            <div className="lg:col-span-1 flex flex-col gap-6">
              <div className="bg-card border border-border/40 rounded-2xl shadow-sm p-6 flex flex-col items-center justify-center text-center">
                <span className="text-xs font-medium text-muted-foreground uppercase mb-2">
                  授信/资金额度使用率
                </span>
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg
                    viewBox="0 0 36 36"
                    className="w-full h-full transform -rotate-90"
                  >
                    <path
                      className="text-muted/30"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    />
                    <path
                      className="text-primary"
                      strokeDasharray="30, 100"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-mono font-bold">30%</span>
                  </div>
                </div>
                <div className="mt-4 flex flex-col w-full px-4 gap-2 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground font-sans">
                      已使用
                    </span>
                    <span>¥2.1亿</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground font-sans">
                      总额度
                    </span>
                    <span>¥7.0亿</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
