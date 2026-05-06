import React, { useState } from "react";
import {
  Database,
  Link,
  Server,
  ArrowRight,
  RefreshCcw,
  CheckCircle2,
  AlertTriangle,
  Settings2,
  FileJson,
  History,
  Activity,
  DatabaseZap,
  Search,
  ShieldAlert,
  Check,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

export function IntegrationWorkspace() {
  const [selectedSystem, setSelectedSystem] = useState<number>(1);

  const systems = [
    {
      id: 1,
      name: "核心信贷系统",
      type: "API",
      status: "connected",
      lastSync: "10 分钟前",
      records: "1.2M",
    },
    {
      id: 2,
      name: "尽调系统",
      type: "直连解析",
      status: "connected",
      lastSync: "实时",
      records: "420 份",
    },
    {
      id: 3,
      name: "外部风控数据源",
      type: "Webhook",
      status: "error",
      lastSync: "2 天前",
      records: "45K",
    },
    {
      id: 4,
      name: "资产拍卖系统",
      type: "API/抓取",
      status: "connected",
      lastSync: "1 小时前",
      records: "85K",
    },
    {
      id: 5,
      name: "历史项目库",
      type: "知识图谱/API",
      status: "connected",
      lastSync: "实时",
      records: "1,204 份",
    },
  ];

  return (
    <div className="flex h-full w-full overflow-hidden bg-background">
      {/* Sidebar */}
      <div className="w-80 shrink-0 border-r border-border/40 h-full flex flex-col bg-card/80 backdrop-blur-md">
        <div className="p-4 border-b border-border/40 shrink-0 flex items-center justify-between">
          <h2 className="text-sm font-semibold tracking-tight text-foreground/90 flex items-center gap-2">
            <Link className="w-4 h-4 text-primary" />
            数据源与系统对接
          </h2>
          <button className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-muted text-muted-foreground transition-colors">
            <span className="text-lg leading-none mb-0.5">+</span>
          </button>
        </div>
        <ScrollArea className="flex-1 p-2">
          <div className="flex flex-col gap-2">
            {systems.map((sys) => (
              <div
                key={sys.id}
                onClick={() => setSelectedSystem(sys.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedSystem === sys.id ? "border-primary bg-background shadow-sm" : "border-transparent hover:border-border/40 hover:bg-card/60"}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold text-sm tracking-tight">
                    {sys.name}
                  </span>
                  {sys.status === "connected" ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-500" />
                  )}
                </div>
                <div className="flex items-end justify-between mt-4">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] uppercase text-muted-foreground font-medium">
                      同步记录
                    </span>
                    <span className="text-xs font-mono font-bold flex items-center gap-1">
                      <DatabaseZap className="w-3 h-3 text-muted-foreground" />{" "}
                      {sys.records}
                    </span>
                  </div>
                  <Badge
                    variant="outline"
                    className={`text-[9px] shadow-none ${sys.status === "error" ? "border-amber-500/20 bg-amber-500/5 text-amber-600" : ""}`}
                  >
                    {sys.type}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Main Panel */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto relative bg-[#fafafc]">
        {selectedSystem === 1 && <LMSSystem />}
        {selectedSystem === 2 && <DDSystem />}
        {selectedSystem === 3 && <RiskSystem />}
        {selectedSystem === 4 && <AuctionSystem />}
        {selectedSystem === 5 && <HistoryProjectSystem />}
      </div>
    </div>
  );
}

function LMSSystem() {
  return (
    <div className="p-8 h-full flex flex-col max-w-6xl mx-auto w-full">
      <div className="flex items-start justify-between mb-8 shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="font-mono text-[10px] bg-card">
              ID: SYS-LMS-001
            </Badge>
            <Badge
              variant="secondary"
              className="text-[10px] bg-emerald-500/10 text-emerald-600 shadow-none hover:bg-emerald-500/20"
            >
              连接正常
            </Badge>
          </div>
          <h1 className="text-3xl font-serif tracking-tight text-foreground/90 mb-2">
            核心信贷系统
          </h1>
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <span className="flex items-center gap-1">
              <RefreshCcw className="w-3.5 h-3.5" /> 上次同步: 10 分钟前
            </span>
            <span>•</span>
            <span>每日凌晨 02:00 自动全量同步，每 15 分钟增量同步</span>
          </p>
        </div>
        <div className="flex gap-3">
          <button className="text-sm font-medium px-4 py-2 bg-card border border-border/60 rounded-xl hover:bg-muted shadow-sm transition-all flex items-center gap-2">
            <History className="w-4 h-4" /> 运行日志
          </button>
          <button className="text-sm font-medium px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 shadow-sm transition-all flex items-center gap-2">
            <RefreshCcw className="w-4 h-4" /> 立即手动同步
          </button>
        </div>
      </div>

      <Tabs defaultValue="connection" className="flex-1 flex flex-col min-h-0">
        <div className="border-b border-border/40 shrink-0 mb-6">
          <TabsList className="bg-transparent h-10 p-0 gap-8">
            <TabsTrigger
              value="connection"
              className="text-sm font-medium data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 pb-2 focus-visible:ring-0"
            >
              连接配置
            </TabsTrigger>
            <TabsTrigger
              value="mapping"
              className="text-sm font-medium data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 pb-2 focus-visible:ring-0"
            >
              全局字段映射
            </TabsTrigger>
            <TabsTrigger
              value="monitor"
              className="text-sm font-medium data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 pb-2 focus-visible:ring-0"
            >
              同步监控
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent
          value="connection"
          className="m-0 focus-visible:outline-none flex-1 pb-6"
        >
          <div className="max-w-3xl">
            <div className="rounded-2xl border border-border/40 bg-card p-6 shadow-sm flex flex-col gap-6">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Server className="w-5 h-5 text-primary" /> API 端点与鉴权
              </h3>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">
                    API Base URL
                  </label>
                  <div className="flex font-mono text-sm bg-muted/30 border border-border/60 rounded-xl px-3 py-2 text-foreground/90">
                    https://api.lms-internal.customer.com/v2/
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted-foreground uppercase">
                    Authentication Type
                  </label>
                  <div className="flex font-sans text-sm bg-muted/30 border border-border/60 rounded-xl px-3 py-2 text-foreground/90 w-fit">
                    OAuth 2.0 (Client Credentials)
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground uppercase">
                      Client ID
                    </label>
                    <div className="flex font-mono text-sm bg-muted/30 border border-border/60 rounded-xl px-3 py-2 text-muted-foreground">
                      ext-sys-alpha-928x
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted-foreground uppercase">
                      Client Secret
                    </label>
                    <div className="flex font-mono text-sm bg-muted/30 border border-border/60 rounded-xl px-3 py-2 text-muted-foreground">
                      ••••••••••••••••••••••••
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border/40 flex justify-between items-center">
                <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />{" "}
                  测试连接成功 (延时 42ms)
                </span>
                <button className="text-sm font-medium px-4 py-2 border border-border/60 rounded-xl hover:bg-muted transition-colors">
                  修改配置
                </button>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent
          value="mapping"
          className="m-0 focus-visible:outline-none flex-1 pb-6"
        >
          <div className="rounded-2xl border border-border/40 bg-card p-6 shadow-sm flex flex-col h-full max-h-[600px]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <FileJson className="w-5 h-5 text-primary" /> 全局映射规则字典
              </h3>
              <Badge variant="outline" className="shadow-sm">
                模型版本: Standard_Asset_v3
              </Badge>
            </div>
            <div className="flex-1 overflow-auto border border-border/50 rounded-xl">
              <table className="w-full text-sm">
                <thead className="bg-muted/30 sticky top-0 backdrop-blur-sm z-10">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-muted-foreground text-xs uppercase">
                      客户源系统字段
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-semibold text-muted-foreground uppercase w-16">
                      解析
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-muted-foreground text-xs uppercase">
                      标准模型目标
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-muted-foreground text-xs uppercase">
                      转换函数 / 规则
                    </th>
                    <th className="px-4 py-3 text-right font-semibold text-muted-foreground text-xs uppercase">
                      状态
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40 font-mono text-xs">
                  <tr className="hover:bg-muted/10">
                    <td className="px-4 py-3 text-muted-foreground">
                      response.data.contract_amt
                    </td>
                    <td className="px-4 py-3 text-center">
                      <ArrowRight className="w-3.5 h-3.5 mx-auto text-primary/50" />
                    </td>
                    <td className="px-4 py-3 font-semibold text-primary">
                      principal
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      toNumber(val) * 1.0
                    </td>
                    <td className="px-4 py-3 text-right text-emerald-600">
                      活跃
                    </td>
                  </tr>
                  <tr className="hover:bg-muted/10">
                    <td className="px-4 py-3 text-muted-foreground">
                      response.data.customer_name
                    </td>
                    <td className="px-4 py-3 text-center">
                      <ArrowRight className="w-3.5 h-3.5 mx-auto text-primary/50" />
                    </td>
                    <td className="px-4 py-3 font-semibold text-primary">
                      debtor.name
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      trim(val)
                    </td>
                    <td className="px-4 py-3 text-right text-emerald-600">
                      活跃
                    </td>
                  </tr>
                  <tr className="hover:bg-muted/10 bg-amber-500/5">
                    <td className="px-4 py-3 text-amber-700 dark:text-amber-400">
                      response.data.risk_grade_raw
                    </td>
                    <td className="px-4 py-3 text-center">
                      <ArrowRight className="w-3.5 h-3.5 mx-auto text-primary/50" />
                    </td>
                    <td className="px-4 py-3 font-semibold text-primary">
                      debtor.rating
                    </td>
                    <td className="px-4 py-3 text-amber-700/70">
                      mapRiskRating(val)
                    </td>
                    <td className="px-4 py-3 text-right flex items-center justify-end gap-1.5 text-amber-600">
                      <AlertTriangle className="w-3 h-3" /> 警告
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        <TabsContent
          value="monitor"
          className="m-0 focus-visible:outline-none flex-1 pb-6"
        >
          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 rounded-2xl border border-border/40 bg-card p-6 shadow-sm flex flex-col min-h-[400px]">
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" /> 每日入库处理量趋势
              </h3>
              <div className="flex-1 flex items-center justify-center border border-dashed border-border/60 rounded-xl bg-muted/10">
                <span className="text-sm text-muted-foreground">
                  已生成资产分析图表
                </span>
              </div>
            </div>
            <div className="col-span-1 flex flex-col gap-4">
              <div className="rounded-2xl border border-border/40 bg-card p-5 shadow-sm">
                <span className="text-xs text-muted-foreground uppercase font-semibold">
                  今日成功入库
                </span>
                <div className="text-3xl font-serif text-foreground/90 mt-1">
                  12,450{" "}
                  <span className="text-sm font-sans text-muted-foreground">
                    条记录
                  </span>
                </div>
              </div>
              <div className="rounded-2xl border border-border/40 bg-card p-5 shadow-sm">
                <span className="text-xs text-muted-foreground uppercase font-semibold">
                  异常丢弃率
                </span>
                <div className="text-3xl font-serif text-amber-600 mt-1">
                  0.82{" "}
                  <span className="text-sm font-sans text-muted-foreground">
                    %
                  </span>
                </div>
              </div>
              <div className="rounded-2xl border border-border/40 bg-card p-5 shadow-sm">
                <span className="text-xs text-muted-foreground uppercase font-semibold">
                  平均处理延迟 (Latency)
                </span>
                <div className="text-3xl font-serif text-foreground/90 mt-1">
                  45{" "}
                  <span className="text-sm font-sans text-muted-foreground">
                    ms
                  </span>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function DDSystem() {
  return (
    <div className="p-8 h-full flex flex-col max-w-6xl mx-auto w-full">
      <div className="flex items-start justify-between mb-8 shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="font-mono text-[10px] bg-card">
              ID: DD-OCR-009
            </Badge>
            <Badge
              variant="secondary"
              className="text-[10px] bg-emerald-500/10 text-emerald-600 shadow-none"
            >
              解析引擎正常
            </Badge>
          </div>
          <h1 className="text-3xl font-serif tracking-tight text-foreground/90 mb-2">
            尽调系统
          </h1>
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            提供从PDF、扫描件到结构化数据的自动化抽取及验证支撑
          </p>
        </div>
        <div className="flex gap-3">
          <button className="text-sm font-medium px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 shadow-sm transition-all flex items-center gap-2">
            <Search className="w-4 h-4" /> 查阅原件与对比
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-1 border border-border/40 bg-card rounded-2xl p-6 shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
            抽取准确度概览
          </h3>
          <div className="flex items-end gap-2 mb-2">
            <span className="text-4xl font-serif">
              96.8<span className="text-xl text-muted-foreground">%</span>
            </span>
          </div>
          <p className="text-xs text-muted-foreground mb-6">
            基于自然语言模型（LLM）的复杂法院文书解析成功率
          </p>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium">主债权合同解析</span>
                <span className="text-muted-foreground">99.1%</span>
              </div>
              <Progress value={99.1} className="h-1.5" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium">抵押物估值报告解析</span>
                <span className="text-muted-foreground">94.5%</span>
              </div>
              <Progress value={94.5} className="h-1.5" />
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-medium">诉讼进展文书解析</span>
                <span className="text-muted-foreground">91.2%</span>
              </div>
              <Progress value={91.2} className="h-1.5 [&>div]:bg-amber-500" />
            </div>
          </div>
        </div>

        <div className="col-span-2 border border-border/40 bg-card rounded-2xl p-6 shadow-sm flex flex-col">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
            当前人工复核队列
          </h3>
          <div className="flex-1 border border-border/40 rounded-xl overflow-hidden divide-y divide-border/40">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="p-4 flex items-center justify-between hover:bg-muted/30 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 p-1.5 bg-amber-500/10 text-amber-600 rounded-lg">
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium">
                      NPL-{8000 + item * 23} 判决书争议金额不一致
                    </h4>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      抽取金额：¥500.00万 | 系统参考金额：¥550.00万
                    </p>
                  </div>
                </div>
                <button className="text-xs font-semibold px-3 py-1.5 bg-background shadow-sm border border-border/50 rounded-lg hover:bg-muted transition-colors text-foreground/80">
                  人工校验
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function RiskSystem() {
  return (
    <div className="p-8 h-full flex flex-col max-w-6xl mx-auto w-full">
      <div className="flex items-start justify-between mb-8 shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="font-mono text-[10px] bg-card">
              ID: EXT-RISK-32
            </Badge>
            <Badge
              variant="secondary"
              className="text-[10px] bg-amber-500/10 text-amber-600 shadow-none border border-amber-500/20"
            >
              API 连接异常
            </Badge>
          </div>
          <h1 className="text-3xl font-serif tracking-tight text-foreground/90 mb-2">
            外部风控数据源
          </h1>
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            工商信息、司法涉诉、失信被执行人预警数据
          </p>
        </div>
        <div className="flex gap-3">
          <button className="text-sm font-medium px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 shadow-sm transition-all flex items-center gap-2">
            <RefreshCcw className="w-4 h-4" /> 重新连接
          </button>
        </div>
      </div>

      <div className="border border-amber-500/30 bg-amber-500/5 rounded-2xl p-6 mb-6">
        <h3 className="text-sm font-semibold text-amber-800 dark:text-amber-500 flex items-center gap-2 mb-2">
          <AlertTriangle className="w-4 h-4" /> 错误详情 (HTTP 401: Unauthorized)
        </h3>
        <p className="text-sm text-amber-700/80 mb-4 font-mono bg-white/50 dark:bg-black/20 p-3 rounded-lg border border-amber-500/20">
          {"{"}"error": "invalid_api_key", "message": "The provided API key has
          expired. Please regenerate your API key in the provider console."{"}"}
        </p>
        <button className="text-xs font-semibold px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 transition-colors">
          更新 API 密钥
        </button>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="border border-border/40 bg-card rounded-2xl p-6 shadow-sm opacity-50 grayscale">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
            被扫描企业数
          </h3>
          <div className="text-4xl font-serif">12,500</div>
          <p className="text-xs text-muted-foreground mt-2">
            历史累计风控查询次数
          </p>
        </div>
        <div className="border border-border/40 bg-card rounded-2xl p-6 shadow-sm opacity-50 grayscale">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
            触发高危预警
          </h3>
          <div className="text-4xl font-serif">314</div>
          <p className="text-xs text-muted-foreground mt-2">
            企业列入失信名单或查封冻结资产
          </p>
        </div>
      </div>
    </div>
  );
}

function AuctionSystem() {
  return (
    <div className="p-8 h-full flex flex-col max-w-6xl mx-auto w-full">
      <div className="flex items-start justify-between mb-8 shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="font-mono text-[10px] bg-card">
              ID: EXT-AUC-99
            </Badge>
            <Badge
              variant="secondary"
              className="text-[10px] bg-emerald-500/10 text-emerald-600 shadow-none border border-emerald-500/20"
            >
              聚合对接正常
            </Badge>
          </div>
          <h1 className="text-3xl font-serif tracking-tight text-foreground/90 mb-2">
            资产拍卖系统
          </h1>
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            对接外部主流资产拍卖与司法处置平台，获取实时竞价与成交数据
          </p>
        </div>
        <div className="flex gap-3">
          <button className="text-sm font-medium px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 shadow-sm transition-all flex items-center gap-2">
            <RefreshCcw className="w-4 h-4" /> 强制全量同步
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {/* 阿里资产 */}
        <div className="border border-border/40 bg-card rounded-2xl p-6 shadow-sm flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-[#FF6A00]/10 text-[#FF6A00] rounded-xl flex items-center justify-center mb-4">
            <DatabaseZap className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-semibold mb-1">阿里资产 (Ali Auction)</h3>
          <p className="text-xs text-muted-foreground mb-4">
            商业与司法网拍主阵地，API 直连
          </p>
          <div className="w-full flex justify-between items-center text-xs border-t border-border/40 pt-4 mt-auto">
            <span className="text-muted-foreground">状态</span>
            <span className="text-emerald-500 font-medium flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> 正常
            </span>
          </div>
          <div className="w-full flex justify-between items-center text-xs mt-2">
            <span className="text-muted-foreground">累计同步</span>
            <span className="font-mono font-medium">52,400 条</span>
          </div>
        </div>

        {/* 京东拍卖 */}
        <div className="border border-border/40 bg-card rounded-2xl p-6 shadow-sm flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-[#E2231A]/10 text-[#E2231A] rounded-xl flex items-center justify-center mb-4">
            <Activity className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-semibold mb-1">京东拍卖 (JD Auction)</h3>
          <p className="text-xs text-muted-foreground mb-4">
            大宗与海关资产，数据抓取与 API 混合
          </p>
          <div className="w-full flex justify-between items-center text-xs border-t border-border/40 pt-4 mt-auto">
            <span className="text-muted-foreground">状态</span>
            <span className="text-emerald-500 font-medium flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> 正常
            </span>
          </div>
          <div className="w-full flex justify-between items-center text-xs mt-2">
            <span className="text-muted-foreground">累计同步</span>
            <span className="font-mono font-medium">18,350 条</span>
          </div>
        </div>

        {/* 公拍网 / 人民法院 */}
        <div className="border border-border/40 bg-card rounded-2xl p-6 shadow-sm flex flex-col items-center text-center">
          <div className="w-12 h-12 bg-[#004A99]/10 text-[#004A99] rounded-xl flex items-center justify-center mb-4">
            <Settings2 className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-semibold mb-1">公拍网 (Gongpai)</h3>
          <p className="text-xs text-muted-foreground mb-4">
            公共资源与法院诉讼资产专网
          </p>
          <div className="w-full flex justify-between items-center text-xs border-t border-border/40 pt-4 mt-auto">
            <span className="text-muted-foreground">状态</span>
            <span className="text-amber-500 font-medium flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" /> 延迟警告
            </span>
          </div>
          <div className="w-full flex justify-between items-center text-xs mt-2">
            <span className="text-muted-foreground">累计同步</span>
            <span className="font-mono font-medium">14,250 条</span>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border/40 bg-card p-6 shadow-sm flex flex-col">
        <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
          近期拍卖数据解析日志 (Auction Logs)
        </h3>
        <div className="flex-1 border border-border/40 rounded-xl overflow-hidden divide-y divide-border/40 text-sm">
          <div className="p-3 flex justify-between items-center hover:bg-muted/30">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span className="font-mono text-xs text-muted-foreground">
                2026-05-04 14:22:01
              </span>
              <span>
                成功同步 <strong className="font-mono">阿里资产</strong>{" "}
                北京市朝阳区泛海国际房产一拍成交数据
              </span>
            </div>
            <Badge
              variant="outline"
              className="text-[10px] font-mono shadow-none"
            >
              + 1 条记录
            </Badge>
          </div>
          <div className="p-3 flex justify-between items-center hover:bg-muted/30">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span className="font-mono text-xs text-muted-foreground">
                2026-05-04 14:10:45
              </span>
              <span>
                成功同步 <strong className="font-mono">京东拍卖</strong>{" "}
                江苏省昆山市工业厂房二拍流拍数据
              </span>
            </div>
            <Badge
              variant="outline"
              className="text-[10px] font-mono shadow-none"
            >
              + 1 条记录
            </Badge>
          </div>
          <div className="p-3 flex justify-between items-center hover:bg-muted/30 bg-amber-500/5">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <span className="font-mono text-xs text-muted-foreground">
                2026-05-04 13:05:12
              </span>
              <span className="text-amber-700 dark:text-amber-400">
                <strong className="font-mono">公拍网</strong> 页面结构变更，字段
                current_price 抓取异常
              </span>
            </div>
            <Badge
              variant="outline"
              className="text-[10px] font-mono shadow-none text-amber-600 border-amber-600/30"
            >
              0 条记录
            </Badge>
          </div>
        </div>
      </div>
    </div>
  );
}

function HistoryProjectSystem() {
  return (
    <div className="p-8 h-full flex flex-col max-w-6xl mx-auto w-full">
      <div className="flex items-start justify-between mb-8 shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="font-mono text-[10px] bg-card">
              ID: SYS-HIS-55
            </Badge>
            <Badge
              variant="secondary"
              className="text-[10px] bg-emerald-500/10 text-emerald-600 shadow-none border border-emerald-500/20"
            >
              正常通信
            </Badge>
          </div>
          <h1 className="text-3xl font-serif tracking-tight text-foreground/90 mb-2">
            历史项目库
          </h1>
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            基于知识图谱管理企业过往交易案例、资产估值历史及相似违约特征
          </p>
        </div>
        <div className="flex gap-3">
          <button className="text-sm font-medium px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 shadow-sm transition-all flex items-center gap-2 min-w-[120px] justify-center whitespace-nowrap">
            配置图谱映射
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="col-span-1 border border-border/40 bg-zinc-900 text-white rounded-2xl p-6 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Database className="w-24 h-24" />
          </div>
          <h3 className="text-sm font-semibold tracking-wider text-zinc-400 mb-4 flex items-center gap-2 relative z-10">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> API 端点状态
          </h3>
          <div className="text-sm font-mono bg-black/40 p-3 rounded-lg border border-white/10 relative z-10 mb-4">
            https://api.internal/history/v2
          </div>
          <div className="flex justify-between items-center text-xs text-zinc-400 relative z-10">
            <span>GraphDB: Neo4j</span>
            <span className="text-emerald-400">延迟: 12ms</span>
          </div>
        </div>

        <div className="col-span-2 border border-border/40 bg-card rounded-2xl p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-foreground/80 mb-4">
            近期入库项目记录
          </h3>
          <div className="space-y-4">
            {[
              { name: "2024Q1 供应链金融保理及逾期资产包", date: "2024-03-12", amount: "¥12,400万" },
              { name: "某地方交通城投基础设施信托逾期违约总结", date: "2024-02-28", amount: "¥45,000万" },
              { name: "商业地产商企租金收益权结构化融资案例", date: "2024-01-15", amount: "¥7,800万" },
            ].map((record, i) => (
              <div key={i} className="flex justify-between items-center pb-3 border-b border-border/40 last:border-0 last:pb-0">
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium">{record.name}</span>
                  <span className="text-xs text-muted-foreground">{record.date}</span>
                </div>
                <span className="text-sm font-mono text-foreground/80">{record.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
