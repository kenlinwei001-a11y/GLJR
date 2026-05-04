import React, { useState } from "react";
import {
  PieChart,
  List,
  TrendingUp,
  Shuffle,
  Settings2,
  BarChart2,
  CheckCircle2,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Slider } from "@/components/ui/slider";

export function PortfolioWorkspace() {
  const [selectedPortfolio, setSelectedPortfolio] = useState<number>(1);

  const portfolios = [
    {
      id: 1,
      name: "Q3 不良资产包 Alpha",
      value: "¥4,500万",
      irr: "17.5%",
      status: "Active",
    },
    {
      id: 2,
      name: "房地产保理组合 Beta",
      value: "¥1,250万",
      irr: "12.0%",
      status: "Draft",
    },
  ];

  return (
    <div className="flex h-full w-full overflow-hidden bg-background">
      {/* Portfolio List */}
      <div className="w-80 shrink-0 border-r border-border/40 h-full flex flex-col bg-card/80 backdrop-blur-md">
        <div className="p-4 border-b border-border/40 shrink-0">
          <h2 className="text-sm font-semibold tracking-tight text-foreground/90 flex items-center gap-2">
            <List className="w-4 h-4 text-primary" />
            投资组合列表
          </h2>
        </div>
        <ScrollArea className="flex-1 p-2">
          <div className="flex flex-col gap-2">
            {portfolios.map((p) => (
              <div
                key={p.id}
                onClick={() => setSelectedPortfolio(p.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedPortfolio === p.id ? "border-primary bg-background shadow-sm" : "border-transparent hover:border-border/40 hover:bg-card/60"}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold text-sm tracking-tight">
                    {p.name}
                  </span>
                  {p.status === "Active" ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Badge
                      variant="secondary"
                      className="text-[10px] font-mono shadow-none"
                    >
                      {p.status}
                    </Badge>
                  )}
                </div>
                <div className="flex items-end justify-between mt-4">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] uppercase text-muted-foreground font-medium">
                      总价值
                    </span>
                    <span className="text-xs font-mono font-bold">
                      {p.value}
                    </span>
                  </div>
                  <Badge
                    variant="outline"
                    className="text-[10px] border-primary/20 bg-primary/5 text-primary shadow-none"
                  >
                    IRR: {p.irr}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Main Panel */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative bg-[#fafafc]">
        <div className="p-8 h-full flex flex-col max-w-6xl mx-auto w-full overflow-y-auto">
          <div className="flex items-start justify-between mb-8 shrink-0">
            <div>
              <Badge
                variant="outline"
                className="mb-2 font-mono text-[10px] bg-card"
              >
                PF-Q3-ALPHA
              </Badge>
              <h1 className="text-3xl font-serif tracking-tight text-foreground/90 mb-2">
                Q3 不良资产包 Alpha
              </h1>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <span className="flex items-center gap-1">
                  <PieChart className="w-4 h-4" /> 包含 15 项资产
                </span>
                <span>•</span>
                <span>目标期望 IRR: 15.0%</span>
              </p>
            </div>
            <div className="flex gap-3">
              <button className="text-sm font-medium px-4 py-2 bg-card border border-border/60 rounded-xl hover:bg-muted shadow-sm transition-all flex items-center gap-2">
                <BarChart2 className="w-4 h-4" /> 场景推演 (Scenario)
              </button>
              <button className="text-sm font-medium px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 shadow-sm transition-all flex items-center gap-2">
                <Settings2 className="w-4 h-4" /> 组合优化 (Optimizer)
              </button>
            </div>
          </div>

          <Tabs defaultValue="builder" className="flex-1 flex flex-col min-h-0">
            <div className="border-b border-border/40 shrink-0 mb-6">
              <TabsList className="bg-transparent h-10 p-0 gap-8">
                <TabsTrigger
                  value="builder"
                  className="text-sm font-medium data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 pb-2 focus-visible:ring-0"
                >
                  资金配置与优化 (Builder & Optimizer)
                </TabsTrigger>
                <TabsTrigger
                  value="scenario"
                  className="text-sm font-medium data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 pb-2 focus-visible:ring-0"
                >
                  场景推演 (Scenario Analysis)
                </TabsTrigger>
                <TabsTrigger
                  value="compare"
                  className="text-sm font-medium data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 pb-2 focus-visible:ring-0"
                >
                  多组合对比 (Portfolio Compare)
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent
              value="builder"
              className="m-0 focus-visible:outline-none flex-1 grid grid-cols-3 gap-6 pb-6 h-full"
            >
              <div className="col-span-2 flex flex-col gap-6 h-full">
                {/* Builder */}
                <div className="rounded-2xl border border-border/40 bg-card p-6 shadow-sm flex flex-col flex-1 min-h-[300px]">
                  <h3 className="text-lg font-semibold mb-4 border-b border-border/40 pb-4 flex items-center gap-2">
                    <Shuffle className="w-5 h-5 text-primary" /> 资金配置树
                    (Portfolio Builder)
                  </h3>
                  <div className="flex-1 flex items-center justify-center border-2 border-dashed border-border/60 rounded-xl bg-muted/10">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 text-primary">
                        <PieChart className="w-6 h-6" />
                      </div>
                      <p className="text-sm font-medium">配置引擎加载中...</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        支持拖拽资产并实时重计算权重与风险敞口。
                      </p>
                    </div>
                  </div>
                </div>

                {/* Optimizer Output */}
                <div className="rounded-2xl border border-border/40 bg-card p-6 shadow-sm flex flex-col shrink-0">
                  <h3 className="text-lg font-semibold mb-4">
                    最优化约束 (Constraints)
                  </h3>
                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center text-sm font-medium">
                        <span>最大风险暴露 (Max Risk)</span>
                        <span className="font-mono">80%</span>
                      </div>
                      <Slider
                        defaultValue={[80]}
                        max={100}
                        step={1}
                        className="w-full"
                      />
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center text-sm font-medium">
                        <span>最长回收期 (Max Duration)</span>
                        <span className="font-mono">36 个月</span>
                      </div>
                      <Slider
                        defaultValue={[36]}
                        max={60}
                        step={1}
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Metrics */}
              <div className="col-span-1 rounded-2xl border border-border/40 bg-card p-6 shadow-sm flex flex-col h-full">
                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" /> 实时指标
                  (Metrics)
                </h3>

                <div className="space-y-6 flex-1">
                  <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 flex flex-col items-center justify-center gap-2">
                    <span className="text-sm font-medium text-foreground/80">
                      综合预期收益率 (IRR)
                    </span>
                    <span className="text-5xl font-serif text-primary">
                      17.5<span className="text-2xl text-primary/70">%</span>
                    </span>
                  </div>
                  <div className="p-4 rounded-xl border border-border/40 bg-muted/20 flex flex-col justify-center gap-1">
                    <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                      NPV (净现值)
                    </span>
                    <span className="text-2xl font-mono text-foreground/90">
                      ¥524万
                    </span>
                  </div>
                  <div className="p-4 rounded-xl border border-border/40 bg-muted/20 flex flex-col justify-center gap-1">
                    <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                      风险度 (Risk Score)
                    </span>
                    <span className="text-2xl font-mono text-foreground/90">
                      65
                      <span className="text-sm text-muted-foreground ml-1">
                        /100
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent
              value="scenario"
              className="m-0 focus-visible:outline-none flex-1 pb-6"
            >
              <div className="bg-card rounded-2xl border border-border/40 shadow-sm p-8 h-full flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-6">
                  <BarChart2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-serif mb-2">
                  场景推演 (Scenario Analysis)
                </h3>
                <p className="text-muted-foreground text-sm max-w-md mx-auto mb-8">
                  基准场景 (Base)、乐观场景 (Best)、悲观场景 (Worst)
                  多维测算引擎正在初始化...
                </p>
                <div className="flex gap-4">
                  <div className="px-6 py-4 rounded-xl border border-border/60 bg-muted/20 flex flex-col items-center gap-2">
                    <span className="font-semibold text-sm">Base Scenario</span>
                    <span className="font-mono text-xl text-primary">
                      17.5%
                    </span>
                  </div>
                  <div className="px-6 py-4 rounded-xl border border-border/60 bg-muted/20 flex flex-col items-center gap-2">
                    <span className="font-semibold text-sm">Best Scenario</span>
                    <span className="font-mono text-xl text-emerald-600">
                      22.4%
                    </span>
                  </div>
                  <div className="px-6 py-4 rounded-xl border border-border/60 bg-muted/20 flex flex-col items-center gap-2">
                    <span className="font-semibold text-sm">
                      Worst Scenario
                    </span>
                    <span className="font-mono text-xl text-red-600">8.2%</span>
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent
              value="compare"
              className="m-0 focus-visible:outline-none flex-1 pb-6"
            >
              <div className="bg-card rounded-2xl border border-border/40 shadow-sm p-8 h-[600px] flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-6">
                  <PieChart className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-serif mb-2">
                  多组合对比 (Portfolio Compare)
                </h3>
                <p className="text-muted-foreground text-sm max-w-md mx-auto mb-8">
                  即将支持组合维度的雷达图与有效前沿 (Efficient Frontier)
                  分析，比较「组合 A」与「组合 B」风险调整后收益。
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
