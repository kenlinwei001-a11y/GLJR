import React, { useState, useEffect } from "react";
import { Asset } from "../../data/mockData";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Info,
  Check,
  ShieldAlert,
  Cpu,
  Sparkles,
  Building2,
  Scale,
  Wallet,
  Activity,
  Briefcase,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import { motion, AnimatePresence } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  ReferenceLine,
  Cell,
} from "recharts";

import { useWorkspaceStore } from "../../store/workspaceStore";
import { DataMappingPanel } from "./tabs/DataMappingPanel";
import { ParameterPanel } from "./tabs/ParameterPanel";
import { PortfolioBuilder } from "./tabs/PortfolioBuilder";
import { ExplainabilityPanel } from "./tabs/ExplainabilityPanel";
import { ComparisonPanel } from "./tabs/ComparisonPanel";

interface Props {
  asset: Asset | null;
}

export function DecisionWorkspace({ asset }: Props) {
  const {
    strategies,
    selectedStrategyId,
    setSelectedStrategy,
    loadAssetData,
    recalculate,
    loading,
  } = useWorkspaceStore();
  const [activeTab, setActiveTab] = useState("valuation");

  useEffect(() => {
    if (asset) {
      loadAssetData(asset.id);
    }
  }, [asset?.id]);

  if (!asset) {
    return (
      <div className="flex-1 flex items-center justify-center text-muted-foreground flex-col gap-2">
        <Briefcase className="w-8 h-8 opacity-20" />
        <span className="text-sm">请选择资产以开始分析</span>
      </div>
    );
  }

  const formatCurrency = (val: number) => {
    const inWan = val / 10000;
    return `¥${new Intl.NumberFormat("zh-CN", {
      maximumFractionDigits: 2,
    }).format(inWan)}万`;
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-transparent">
      <div className="flex-1 flex flex-col overflow-hidden">
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="flex-1 flex flex-col overflow-hidden"
        >
          <div className="px-6 pt-2 pb-0 shrink-0 border-b border-border/40">
            <TabsList className="bg-transparent h-10 p-0 gap-8">
              <TabsTrigger
                value="overview"
                className="text-sm font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary border border-transparent rounded-full px-5 py-2 focus-visible:ring-0 transition-all text-muted-foreground hover:bg-white/40"
              >
                数据质量概览
              </TabsTrigger>
              <TabsTrigger
                value="mapping"
                className="text-sm font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary border border-transparent rounded-full px-5 py-2 focus-visible:ring-0 transition-all text-muted-foreground hover:bg-white/40"
              >
                数据映射
              </TabsTrigger>
              <TabsTrigger
                value="valuation"
                className="text-sm font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary border border-transparent rounded-full px-5 py-2 focus-visible:ring-0 transition-all text-muted-foreground hover:bg-white/40"
              >
                估值与现金流
              </TabsTrigger>
              <TabsTrigger
                value="strategies"
                className="text-sm font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary border border-transparent rounded-full px-5 py-2 focus-visible:ring-0 transition-all text-muted-foreground hover:bg-white/40"
              >
                策略分析
              </TabsTrigger>
              <TabsTrigger
                value="audit"
                className="text-sm font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary border border-transparent rounded-full px-5 py-2 focus-visible:ring-0 transition-all text-muted-foreground hover:bg-white/40 whitespace-nowrap"
              >
                审计溯源
              </TabsTrigger>
              <TabsTrigger
                value="comparison"
                className="text-sm font-bold data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary border border-transparent rounded-full px-5 py-2 focus-visible:ring-0 transition-all text-muted-foreground hover:bg-white/40 whitespace-nowrap"
              >
                比对分析
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-y-auto overflow-x-hidden p-8">
            <TabsContent
              value="overview"
              className="flex-1 min-h-full m-0 focus-visible:outline-none"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-h-full">
                <div className="rounded-[32px] border-none bg-white p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col transition-all hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)]">
                  <h3 className="text-xl font-bold mb-6">数据质量评估</h3>
                  <div className="flex-1 flex flex-col justify-center gap-8">
                    <div className="flex items-center gap-6">
                      <div className="text-5xl font-sans font-black text-primary drop-shadow-sm">
                        85
                        <span className="text-xl text-muted-foreground ml-1 font-semibold">
                          /100
                        </span>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <span className="text-base font-bold text-foreground">
                          数据完备性良好
                        </span>
                        <span className="text-xs text-muted-foreground">
                          核心现金流数据已验证，缺失 2 项次要凭证。
                        </span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex flex-col gap-3">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-foreground/80 font-medium flex items-center gap-2">
                            <ShieldAlert className="w-4 h-4 text-primary" />
                            缺失字段:
                            <code className="font-mono bg-black/5 px-2 py-0.5 rounded-md text-xs font-bold text-black/70">
                              原版现金流时间表
                            </code>
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-foreground/80 font-medium flex items-center gap-2">
                            <ShieldAlert className="w-4 h-4 text-primary" />
                            缺失字段:
                            <code className="font-mono bg-black/5 px-2 py-0.5 rounded-md text-xs font-bold text-black/70">
                              债务人最新财务数据
                            </code>
                          </span>
                        </div>
                      </div>
                      <button className="text-sm mt-4 w-full py-3 bg-gradient-to-r from-primary to-orange-400 text-white font-bold rounded-2xl hover:opacity-90 shadow-md shadow-primary/20 transition-all">
                        查看数据映射引擎
                      </button>
                    </div>
                  </div>
                </div>
                <div className="rounded-[32px] border-none bg-white p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col transition-all hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)]">
                  <h3 className="text-xl font-bold mb-4 text-foreground">
                    手动修正与对齐
                  </h3>
                  <div className="flex-1 flex flex-col justify-center">
                    <p className="text-[13px] font-medium text-muted-foreground mb-8">
                      如数据来源存在异常（如OCR识别错误或结构化解析失败），可在此进行强制修正。
                    </p>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-black/5 rounded-2xl bg-black/[0.02]">
                        <span className="text-sm font-bold text-foreground/80">
                          调整本金
                        </span>
                        <button className="text-xs font-bold px-4 py-2 bg-white shadow-sm border border-black/5 rounded-xl hover:bg-black/5 transition-all text-foreground">
                          修正
                        </button>
                      </div>
                      <div className="flex items-center justify-between p-4 border border-black/5 rounded-2xl bg-black/[0.02]">
                        <span className="text-sm font-bold text-foreground/80">
                          手动更新现金流
                        </span>
                        <button className="text-xs font-bold px-4 py-2 bg-white shadow-sm border border-black/5 rounded-xl hover:bg-black/5 transition-all text-foreground">
                          上传 Excel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent
              value="mapping"
              className="flex-1 min-h-[600px] m-0 focus-visible:outline-none p-6"
            >
              <div className="max-w-5xl mx-auto h-[600px] pb-4">
                <DataMappingPanel />
              </div>
            </TabsContent>

            <TabsContent
              value="valuation"
              className="flex-1 min-h-[600px] m-0 focus-visible:outline-none"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[800px]">
                {/* Left Panel: Parameter System */}
                <div className="lg:col-span-3 h-full pb-4">
                  <ParameterPanel />
                </div>

                {/* Main Space: Strategy Table & Chart */}
                <div className="lg:col-span-9 h-full flex flex-col gap-6 overflow-hidden pb-4">
                  {/* Strategy Matrix */}
                  <div className="flex flex-col gap-4 shrink-0">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight flex items-center gap-2 text-foreground/90">
                          策略矩阵 <Sparkles className="w-4 h-4 text-primary" />
                        </h3>
                      </div>
                      <button
                        onClick={recalculate}
                        disabled={loading}
                        className="flex items-center gap-2 px-4 py-2 bg-foreground text-background text-xs font-medium rounded-full hover:bg-foreground/90 transition-colors shadow-sm disabled:opacity-50"
                      >
                        {loading ? (
                          <Cpu className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Cpu className="w-3.5 h-3.5" />
                        )}
                        生成模型
                      </button>
                    </div>

                    <div className="rounded-[32px] bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-black/5 bg-black/[0.02] text-xs text-muted-foreground">
                            <th className="font-bold px-6 py-4 text-left">
                              策略
                            </th>
                            <th className="font-bold px-6 py-4 text-right">
                              IRR
                            </th>
                            <th className="font-bold px-6 py-4 text-right">
                              NPV
                            </th>
                            <th className="font-bold px-6 py-4 text-right">
                              风险分
                            </th>
                            <th className="font-bold px-6 py-4 text-right">
                              周期 (月)
                            </th>
                            <th className="font-bold px-6 py-4 text-right">
                              流动性
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <AnimatePresence>
                            {strategies.map((strategy) => (
                              <motion.tr
                                layout
                                key={strategy.id}
                                onClick={() =>
                                  setSelectedStrategy(strategy.id)
                                }
                                className={`border-b border-black/5 last:border-0 cursor-pointer transition-all ${
                                  selectedStrategyId === strategy.id
                                    ? "bg-primary/5 shadow-inner"
                                    : "hover:bg-black/[0.02]"
                                }`}
                              >
                                <td className="px-6 py-4 flex flex-col">
                                  <div className="flex items-center gap-3">
                                    <span className="font-bold text-foreground">
                                      {strategy.name}
                                    </span>
                                    {strategy.recommended && (
                                      <Badge
                                        variant="secondary"
                                        className="text-[10px] bg-primary text-white border-transparent px-2 py-0.5"
                                      >
                                        推荐
                                      </Badge>
                                    )}
                                  </div>
                                </td>
                                <td
                                  className={`px-6 py-4 text-right font-mono font-bold ${strategy.irr > 15 || strategy.irr < 0 ? "text-[#ef4444]" : "text-primary"}`}
                                >
                                  {strategy.irr.toFixed(1)}%
                                </td>
                                <td className="px-6 py-4 text-right font-mono font-bold text-foreground/80 whitespace-nowrap">
                                  {formatCurrency(strategy.npv)}
                                </td>
                                <td className="px-6 py-4 flex justify-end">
                                  <div className="flex items-center gap-3 w-28">
                                    <Progress
                                      value={strategy.risk}
                                      className={`h-2 bg-black/5 ${strategy.risk > 80 ? "[&>div]:bg-[#ef4444]" : "[&>div]:bg-primary"}`}
                                    />
                                    <span className="text-xs font-mono font-bold text-muted-foreground w-8 text-right">
                                      {strategy.risk}
                                    </span>
                                  </div>
                                </td>
                                <td className="px-6 py-4 text-right font-mono font-medium text-foreground/70">
                                  {strategy.duration}
                                </td>
                                <td className="px-6 py-4 text-right font-mono font-medium text-foreground/70">
                                  {strategy.liquidity}
                                </td>
                              </motion.tr>
                            ))}
                          </AnimatePresence>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Strategy deep dive */}
                  <div className="flex flex-col gap-4 flex-1 min-h-[300px]">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-bold tracking-tight text-foreground">
                          现金流模型
                        </h3>
                      </div>
                    </div>
                    <div className="rounded-[32px] bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex-1 flex flex-col overflow-hidden">
                      <Tabs
                        defaultValue="cashflow"
                        className="flex-1 flex flex-col"
                      >
                        <div className="border-b border-black/5 px-8 pt-4 pb-0 bg-transparent shrink-0">
                          <TabsList className="bg-transparent h-auto p-0 gap-8">
                            <TabsTrigger
                              value="cashflow"
                              className="text-sm font-bold data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-[3px] border-transparent data-[state=active]:border-primary rounded-none px-0 pb-3 focus-visible:ring-0 text-muted-foreground hover:text-foreground"
                            >
                              现金流预测
                            </TabsTrigger>
                            <TabsTrigger
                              value="sensitivity"
                              className="text-sm font-bold data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-[3px] border-transparent data-[state=active]:border-primary rounded-none px-0 pb-3 focus-visible:ring-0 text-muted-foreground hover:text-foreground"
                            >
                              敏感性图谱
                            </TabsTrigger>
                          </TabsList>
                        </div>
                        <div className="p-8 flex-1 relative min-h-0 bg-transparent">
                          <TabsContent
                            value="cashflow"
                            className="m-0 h-full focus-visible:outline-none"
                          >
                            <div className="h-full w-full rounded-[24px] flex items-center justify-center bg-black/[0.02] p-8 relative">
                              {loading && (
                                <div className="absolute inset-0 z-10 bg-background/50 backdrop-blur-sm flex items-center justify-center">
                                  <Cpu className="w-6 h-6 animate-spin text-primary" />
                                </div>
                              )}
                              <ResponsiveContainer
                                width="100%"
                                height="100%"
                                minHeight={200}
                              >
                                <BarChart
                                  data={[
                                    {
                                      month: "M1",
                                      incoming: 1200000,
                                      outgoing: -500000,
                                    },
                                    {
                                      month: "M2",
                                      incoming: 1500000,
                                      outgoing: -200000,
                                    },
                                    {
                                      month: "M3",
                                      incoming: 1800000,
                                      outgoing: -100000,
                                    },
                                    {
                                      month: "M4",
                                      incoming: 2200000,
                                      outgoing: -50000,
                                    },
                                    {
                                      month: "M5",
                                      incoming: 3000000,
                                      outgoing: -50000,
                                    },
                                    {
                                      month: "M6",
                                      incoming: 8000000,
                                      outgoing: 0,
                                    },
                                  ]}
                                  margin={{
                                    top: 20,
                                    right: 0,
                                    left: 0,
                                    bottom: 0,
                                  }}
                                >
                                  <CartesianGrid
                                    strokeDasharray="3 3"
                                    stroke="#00000010"
                                    vertical={false}
                                  />
                                  <XAxis
                                    dataKey="month"
                                    stroke="#00000050"
                                    fontSize={10}
                                    tickLine={false}
                                    axisLine={false}
                                  />
                                  <YAxis
                                    stroke="#00000050"
                                    fontSize={10}
                                    tickFormatter={(val) => `¥${val / 10000}万`}
                                    tickLine={false}
                                    axisLine={false}
                                    width={40}
                                  />
                                  <RechartsTooltip
                                    cursor={{ fill: "#00000005" }}
                                    formatter={(value: number) => [
                                      `¥${(value / 10000).toFixed(2)}万`,
                                      "",
                                    ]}
                                    contentStyle={{
                                      backgroundColor: "#fff",
                                      border: "1px solid #e5e7eb",
                                      fontSize: "12px",
                                      color: "#1f2937",
                                    }}
                                  />
                                  <Bar
                                    dataKey="incoming"
                                    fill="rgba(59, 130, 246, 0.85)"
                                    radius={[4, 4, 0, 0]}
                                    isAnimationActive={false}
                                  />
                                  <Bar
                                    dataKey="outgoing"
                                    fill="rgba(239, 68, 68, 0.85)"
                                    radius={[0, 0, 4, 4]}
                                    isAnimationActive={false}
                                  />
                                  <ReferenceLine y={0} stroke="#00000015" />
                                </BarChart>
                              </ResponsiveContainer>
                            </div>
                          </TabsContent>
                          <TabsContent
                            value="sensitivity"
                            className="m-0 h-full focus-visible:outline-none"
                          >
                            <div className="h-full w-full rounded-[24px] flex items-center justify-center bg-black/[0.02] p-8 relative">
                              {loading && (
                                <div className="absolute inset-0 z-10 bg-background/50 backdrop-blur-sm flex items-center justify-center">
                                  <Cpu className="w-6 h-6 animate-spin text-primary" />
                                </div>
                              )}
                              <ResponsiveContainer width="100%" height="100%" minHeight={200}>
                                <BarChart
                                  data={[
                                    { factor: "回收率 -10%", npvChange: -15 },
                                    { factor: "回收率 -5%", npvChange: -8 },
                                    { factor: "基准", npvChange: 0 },
                                    { factor: "回收率 +5%", npvChange: 7 },
                                    { factor: "回收率 +10%", npvChange: 14 },
                                  ]}
                                  layout="vertical"
                                  margin={{ top: 20, right: 20, left: 20, bottom: 0 }}
                                >
                                  <CartesianGrid strokeDasharray="3 3" stroke="#00000010" horizontal={true} vertical={false} />
                                  <XAxis type="number" stroke="#00000050" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
                                  <YAxis dataKey="factor" type="category" stroke="#00000050" fontSize={10} tickLine={false} axisLine={false} width={80} />
                                  <RechartsTooltip cursor={{ fill: "#00000005" }} contentStyle={{ backgroundColor: "#fff", border: "1px solid #e5e7eb", fontSize: "12px", color: "#1f2937" }} formatter={(value: number) => [`${value}%`, "NPV 变动"]} />
                                  <Bar dataKey="npvChange" radius={[0, 4, 4, 0]} isAnimationActive={false}>
                                    {[
                                      { factor: "回收率 -10%", npvChange: -15 },
                                      { factor: "回收率 -5%", npvChange: -8 },
                                      { factor: "基准", npvChange: 0 },
                                      { factor: "回收率 +5%", npvChange: 7 },
                                      { factor: "回收率 +10%", npvChange: 14 },
                                    ].map((entry, index) => (
                                      <Cell key={`cell-${index}`} fill={entry.npvChange < 0 ? "rgba(239, 68, 68, 0.85)" : "rgba(59, 130, 246, 0.85)"} />
                                    ))}
                                  </Bar>
                                  <ReferenceLine x={0} stroke="#00000015" />
                                </BarChart>
                              </ResponsiveContainer>
                            </div>
                          </TabsContent>
                        </div>
                      </Tabs>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent
              value="strategies"
              className="flex-1 min-h-full m-0 focus-visible:outline-none"
            >
              <div className="max-w-3xl mx-auto min-h-[600px] pb-4">
                <PortfolioBuilder />
              </div>
            </TabsContent>

            <TabsContent
              value="audit"
              className="flex-1 min-h-full m-0 focus-visible:outline-none"
            >
              <div className="max-w-4xl mx-auto min-h-[600px] pb-4">
                <ExplainabilityPanel />
              </div>
            </TabsContent>
            <TabsContent
              value="comparison"
              className="flex-1 min-h-full m-0 focus-visible:outline-none bg-muted/10"
            >
              <div className="h-full">
                <ComparisonPanel asset={asset} />
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  icon: Icon,
  highlight,
}: {
  title: string;
  value: string | number;
  icon?: React.ElementType;
  highlight?: boolean;
}) {
  return (
    <div
      className={`p-4 rounded-2xl flex flex-col gap-2 relative overflow-hidden group shadow-sm transition-all ${highlight ? "bg-primary text-primary-foreground border border-primary/20" : "border border-border/40 bg-card hover:border-border/80"}`}
    >
      <div className="flex justify-between items-start">
        <span
          className={`text-[10px] uppercase tracking-wider font-semibold ${highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}
        >
          {title}
        </span>
        {Icon && (
          <Icon
            className={`w-4 h-4 ${highlight ? "text-primary-foreground" : "text-muted-foreground opacity-40 group-hover:opacity-100 transition-opacity"}`}
          />
        )}
      </div>
      <span
        className={`text-xl tracking-tight font-semibold mt-auto ${highlight ? "text-primary-foreground" : "text-foreground/90"}`}
      >
        {value}
      </span>

      {!highlight && (
        <div className="absolute inset-0 bg-secondary/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px] cursor-help">
          <span className="text-[10px] font-mono font-medium text-foreground">
            查看血缘
          </span>
        </div>
      )}
    </div>
  );
}
