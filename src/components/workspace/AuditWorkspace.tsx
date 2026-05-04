import React, { useState } from "react";
import {
  FileArchive,
  GitCommit,
  GitCompare,
  History,
  ShieldCheck,
  Database,
  CalendarClock,
  ArrowRight,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

export function AuditWorkspace() {
  const [selectedLog, setSelectedLog] = useState<number | null>(1);

  const logs = [
    {
      id: 1,
      action: "决策参数更新",
      user: "林肯 (Analyst)",
      time: "10 分钟前",
      asset: "NPL-9382",
      status: "success",
      icon: GitCommit,
    },
    {
      id: 2,
      action: "生成组合快照",
      user: "林肯 (Analyst)",
      time: "2 小时前",
      asset: "Portfolio-Alpha",
      status: "warning",
      icon: FileArchive,
    },
    {
      id: 3,
      action: "数据源校验",
      user: "System (Engine)",
      time: "昨天 15:30",
      asset: "NPL-9382",
      status: "success",
      icon: Database,
    },
    {
      id: 4,
      action: "策略权重调整",
      user: "张三 (Risk)",
      time: "昨天 10:00",
      asset: "All Assets",
      status: "success",
      icon: History,
    },
  ];

  return (
    <div className="flex h-full w-full overflow-hidden bg-background">
      {/* Audit Log Sidebar */}
      <div className="w-80 shrink-0 border-r border-border/40 h-full flex flex-col bg-card/80 backdrop-blur-md">
        <div className="p-4 border-b border-border/40 shrink-0">
          <h2 className="text-sm font-semibold tracking-tight text-foreground/90 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-primary" />
            审计日志 (Audit Trail)
          </h2>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-4 relative">
            <div className="absolute left-6 top-6 bottom-6 w-px bg-border/50"></div>
            {logs.map((log) => (
              <div
                key={log.id}
                className={`relative pl-8 pb-8 cursor-pointer group`}
                onClick={() => setSelectedLog(log.id)}
              >
                <div
                  className={`absolute left-[-1.125rem] w-6 h-6 rounded-full border-4 border-card flex items-center justify-center transition-colors ${selectedLog === log.id ? "bg-primary" : "bg-muted-foreground/30 group-hover:bg-primary/50"}`}
                >
                  <log.icon className="w-2.5 h-2.5 text-card" />
                </div>
                <div
                  className={`p-4 rounded-xl border transition-all ${selectedLog === log.id ? "border-primary bg-background shadow-sm" : "border-border/40 hover:border-primary/30 hover:bg-card/60"}`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm font-bold tracking-tight text-foreground/90">
                      {log.action}
                    </span>
                    <Badge
                      variant="outline"
                      className="text-[10px] font-mono shrink-0 shadow-none bg-transparent"
                    >
                      {log.asset}
                    </Badge>
                  </div>
                  <div className="flex flex-col gap-1 mt-3">
                    <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                      <GitCommit className="w-3.5 h-3.5" /> 操作人: {log.user}
                    </span>
                    <span className="text-[10px] font-mono text-muted-foreground/70 flex items-center gap-1.5">
                      <CalendarClock className="w-3.5 h-3.5" /> {log.time}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Main Panel */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto relative bg-[#fafafe]">
        {selectedLog === 1 ? (
          <div className="p-8 min-h-full flex flex-col max-w-5xl mx-auto w-full">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl font-serif tracking-tight text-foreground/90 mb-2">
                  版本快照 #V2.41
                </h1>
                <p className="text-sm text-muted-foreground">
                  决策参数更新 - NPL-9382
                </p>
              </div>
              <div className="flex gap-3">
                <button className="text-sm font-medium px-4 py-2 bg-card border border-border/60 rounded-xl hover:bg-muted shadow-sm transition-all flex items-center gap-2">
                  <History className="w-4 h-4" /> 时光回溯 (Replay)
                </button>
                <button className="text-sm font-medium px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 shadow-sm transition-all flex items-center gap-2">
                  <GitCompare className="w-4 h-4" /> 差异对比 (Diff Compare)
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-hidden grid grid-cols-2 gap-6 pb-6">
              {/* Before */}
              <div className="rounded-2xl border border-red-500/20 bg-red-500/5 shadow-sm overflow-hidden flex flex-col relative">
                <div className="h-12 border-b border-red-500/20 bg-red-500/10 flex items-center px-4 font-mono text-xs font-semibold text-red-700 dark:text-red-400">
                  BEFORE (V2.40)
                </div>
                <div className="p-6 font-mono text-sm leading-relaxed text-muted-foreground">
                  "cashflow_discount_rate": 0.08, <br />
                  "recovery_rate_base": 0.35, <br />
                  "legal_cost_ratio": 0.05
                </div>
              </div>

              {/* After */}
              <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 shadow-sm overflow-hidden flex flex-col relative">
                <div className="h-12 border-b border-emerald-500/20 bg-emerald-500/10 flex items-center px-4 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  AFTER (V2.41)
                </div>
                <div className="p-6 font-mono text-sm leading-relaxed text-foreground">
                  "cashflow_discount_rate":{" "}
                  <span className="bg-emerald-500/20 text-emerald-700 px-1 rounded">
                    0.095
                  </span>
                  , <br />
                  "recovery_rate_base":{" "}
                  <span className="bg-emerald-500/20 text-emerald-700 px-1 rounded">
                    0.32
                  </span>
                  , <br />
                  "legal_cost_ratio": 0.05
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted-foreground text-sm">
            选择左侧日志查看快照 (Snapshot) 和差异对比 (Diff Compare)。
          </div>
        )}
      </div>
    </div>
  );
}
