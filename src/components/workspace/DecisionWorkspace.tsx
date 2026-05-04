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

interface Props {
  asset: Asset | null;
}

export function DecisionWorkspace({ asset }: Props) {
  const {
    strategies,
    selectedStrategyId,
    setSelectedStrategyId,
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
                className="text-sm font-medium data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 pb-2 focus-visible:ring-0"
              >
                概览 (Overview & Quality)
              </TabsTrigger>
              <TabsTrigger
                value="mapping"
                className="text-sm font-medium data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 pb-2 focus-visible:ring-0"
              >
                数据映射 (Data Mapping)
              </TabsTrigger>
              <TabsTrigger
                value="valuation"
                className="text-sm font-medium data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 pb-2 focus-visible:ring-0"
              >
                估值与现金流 (Valuation & Cashflow)
              </TabsTrigger>
              <TabsTrigger
                value="strategies"
                className="text-sm font-medium data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 pb-2 focus-visible:ring-0"
              >
                策略 (Strategies)
              </TabsTrigger>
              <TabsTrigger
                value="audit"
                className="text-sm font-medium data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 pb-2 focus-visible:ring-0"
              >
                审计溯源 (Audit)
              </TabsTrigger>
            </TabsList>
          </div>

          <div className="flex-1 overflow-y-auto overflow-x-hidden p-6">
            <TabsContent
              value="overview"
              className="flex-1 min-h-full m-0 focus-visible:outline-none"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-h-full">
                <div className="rounded-2xl border border-border/40 bg-card p-6 shadow-sm flex flex-col">
                  <h3 className="text-lg font-semibold mb-4">数据质量评估</h3>
                  <div className="flex-1 flex flex-col justify-center gap-6">
                    <div className="flex items-center gap-4">
                      <div className="text-4xl font-serif text-primary">
                        85
                        <span className="text-lg text-muted-foreground ml-1">
                          /100
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-semibold text-foreground/90">
                          数据完备性良好
                        </span>
                        <span className="text-xs text-muted-foreground">
                          核心现金流数据已验证，缺失 2 项次要凭证。
                        </span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex flex-col gap-1.5">
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-muted-foreground flex items-center gap-1.5">
                            <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />{" "}
                            缺失字段:{" "}
                            <code className="font-mono bg-muted/50 px-1 rounded">
                              cashflow_schedule_original
                            </code>
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                          <span className="text-muted-foreground flex items-center gap-1.5">
                            <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />{" "}
                            缺失字段:{" "}
                            <code className="font-mono bg-muted/50 px-1 rounded">
                              debtor_latest_financials
                            </code>
                          </span>
                        </div>
                      </div>
                      <button className="text-xs w-full py-2 bg-primary/10 text-primary font-medium rounded-lg hover:bg-primary/20 transition-colors">
                        查看数据映射引擎 (Data Mapping)
                      </button>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-border/40 bg-card p-6 shadow-sm flex flex-col">
                  <h3 className="text-lg font-semibold mb-4 text-foreground/90">
                    手动修正与对齐
                  </h3>
                  <div className="flex-1 flex flex-col justify-center">
                    <p className="text-sm text-muted-foreground mb-6">
                      如数据来源存在异常（如OCR识别错误或结构化解析失败），可在此进行强制修正。
                    </p>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border border-border/40 rounded-xl bg-muted/20">
                        <span className="text-sm font-medium">
                          调整本金 (Principal)
                        </span>
                        <button className="text-xs font-semibold px-3 py-1.5 bg-background shadow-sm border border-border/50 rounded-lg hover:bg-muted transition-colors text-foreground/80">
                          修正
                        </button>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-border/40 rounded-xl bg-muted/20">
                        <span className="text-sm font-medium">
                          手动更新现金流
                        </span>
                        <button className="text-xs font-semibold px-3 py-1.5 bg-background shadow-sm border border-border/50 rounded-lg hover:bg-muted transition-colors text-foreground/80">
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

                    <div className="rounded-2xl bg-card shadow-sm border border-border/40 overflow-hidden">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-border bg-muted/50 text-xs text-muted-foreground">
                            <th className="font-medium px-5 py-3 text-left">
                              策略
                            </th>
                            <th className="font-medium px-5 py-3 text-right">
                              IRR
                            </th>
                            <th className="font-medium px-5 py-3 text-right">
                              NPV
                            </th>
                            <th className="font-medium px-5 py-3 text-right">
                              风险分
                            </th>
                            <th className="font-medium px-5 py-3 text-right">
                              周期 (月)
                            </th>
                            <th className="font-medium px-5 py-3 text-right">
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
                                  setSelectedStrategyId(strategy.id)
                                }
                                className={`border-b border-border last:border-0 cursor-pointer transition-colors ${
                                  selectedStrategyId === strategy.id
                                    ? "bg-primary/5"
                                    : "hover:bg-muted/50"
                                }`}
                              >
                                <td className="px-5 py-3 flex flex-col">
                                  <div className="flex items-center gap-2">
                                    <span className="font-medium text-foreground/90">
                                      {strategy.name}
                                    </span>
                                    {strategy.recommended && (
                                      <Badge
                                        variant="secondary"
                                        className="text-[9px] bg-primary/10 text-primary border-transparent px-1.5 py-0 h-4"
                                      >
                                        推荐
                                      </Badge>
                                    )}
                                  </div>
                                </td>
                                <td
                                  className={`px-5 py-3 text-right font-mono ${strategy.irr > 15 || strategy.irr < 0 ? "text-destructive" : "text-primary"}`}
                                >
                                  {strategy.irr.toFixed(1)}%
                                </td>
                                <td className="px-5 py-3 text-right font-mono text-muted-foreground">
                                  {formatCurrency(strategy.npv)}
                                </td>
                                <td className="px-5 py-3 flex justify-end">
                                  <div className="flex items-center gap-2 w-24">
                                    <Progress
                                      value={strategy.risk}
                                      className={`h-1.5 bg-muted ${strategy.risk > 80 ? "[&>div]:bg-destructive" : "[&>div]:bg-primary"}`}
                                    />
                                    <span className="text-xs font-mono text-muted-foreground w-6 text-right">
                                      {strategy.risk}
                                    </span>
                                  </div>
                                </td>
                                <td className="px-5 py-3 text-right font-mono text-muted-foreground">
                                  {strategy.duration}
                                </td>
                                <td className="px-5 py-3 text-right font-mono text-muted-foreground">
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
                        <h3 className="text-lg font-semibold tracking-tight text-foreground/90">
                          现金流模型
                        </h3>
                      </div>
                    </div>
                    <div className="rounded-2xl bg-card shadow-sm border border-border/40 flex-1 flex flex-col overflow-hidden">
                      <Tabs
                        defaultValue="cashflow"
                        className="flex-1 flex flex-col"
                      >
                        <div className="border-b border-border/40 px-6 py-2 bg-muted/10 shrink-0">
                          <TabsList className="bg-transparent h-8 p-0 gap-4">
                            <TabsTrigger
                              value="cashflow"
                              className="text-xs data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 pb-1.5 focus-visible:ring-0"
                            >
                              现金流预测
                            </TabsTrigger>
                            <TabsTrigger
                              value="sensitivity"
                              className="text-xs data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 pb-1.5 focus-visible:ring-0"
                            >
                              敏感性图谱
                            </TabsTrigger>
                          </TabsList>
                        </div>
                        <div className="p-6 flex-1 relative min-h-0">
                          <TabsContent
                            value="cashflow"
                            className="m-0 h-full focus-visible:outline-none"
                          >
                            <div className="h-full w-full rounded-xl flex items-center justify-center border border-border/30 bg-[#FAFAFA] p-6 relative">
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
                                    fill="#3b82f6"
                                    radius={[4, 4, 0, 0]}
                                  />
                                  <Bar
                                    dataKey="outgoing"
                                    fill="#ef4444"
                                    radius={[0, 0, 4, 4]}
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
                            <div className="h-full w-full rounded-xl flex items-center justify-center border border-border/30 bg-[#FAFAFA] p-6 relative">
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
                                    { factor: "基准 (Base)", npvChange: 0 },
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
                                  <Bar dataKey="npvChange" radius={[0, 4, 4, 0]}>
                                    {[
                                      { factor: "回收率 -10%", npvChange: -15 },
                                      { factor: "回收率 -5%", npvChange: -8 },
                                      { factor: "基准 (Base)", npvChange: 0 },
                                      { factor: "回收率 +5%", npvChange: 7 },
                                      { factor: "回收率 +10%", npvChange: 14 },
                                    ].map((entry, index) => (
                                      <Cell key={`cell-${index}`} fill={entry.npvChange < 0 ? "#ef4444" : "#3b82f6"} />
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
