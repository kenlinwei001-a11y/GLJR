import React from "react";
import { useWorkspaceStore } from "../../../store/workspaceStore";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  FileCode2,
  GitMerge,
  FileArchive,
  Search,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function ExplainabilityPanel() {
  const { explain } = useWorkspaceStore();

  if (!explain) return null;

  return (
    <div className="flex flex-col h-full bg-card rounded-2xl shadow-sm border border-border/40 overflow-hidden">
      <div className="px-5 py-4 border-b border-border/40 bg-muted/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground/90">
            审计溯源 (Explainability)
          </h3>
        </div>
        <Badge
          variant="outline"
          className="text-[10px] font-mono text-primary bg-primary/5 border-primary/20"
        >
          Audit Trail Active
        </Badge>
      </div>

      <Tabs defaultValue="trace" className="flex-1 flex flex-col">
        <div className="px-5 border-b border-border/40">
          <TabsList className="bg-transparent h-10 p-0 gap-6">
            <TabsTrigger
              value="trace"
              className="text-xs font-medium data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 pb-2 focus-visible:ring-0"
            >
              Trace 解释链路
            </TabsTrigger>
            <TabsTrigger
              value="lineage"
              className="text-xs font-medium data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 pb-2 focus-visible:ring-0"
            >
              Lineage 数据血缘
            </TabsTrigger>
            <TabsTrigger
              value="assumptions"
              className="text-xs font-medium data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none px-0 pb-2 focus-visible:ring-0"
            >
              Assumptions 前提假设
            </TabsTrigger>
          </TabsList>
        </div>

        <div className="p-5 flex-1 overflow-auto">
          <TabsContent
            value="trace"
            className="m-0 focus-visible:outline-none h-full"
          >
            <div className="flex flex-col gap-2">
              {explain.trace.map((node, i) => (
                <React.Fragment key={node.id}>
                  <div className="p-4 bg-background shadow-sm border border-border/40 rounded-2xl text-sm group hover:border-primary/40 hover:shadow-md transition-all duration-300">
                    <div className="flex items-center gap-2 mb-3">
                      <FileCode2 className="w-4 h-4 text-primary" />
                      <span className="font-semibold text-xs text-foreground/90">
                        {node.name}
                      </span>
                    </div>
                    <div className="flex flex-col gap-2 ml-2 border-l-2 border-muted pl-4 py-1">
                      <div className="flex flex-col gap-1 text-[10px] font-mono text-muted-foreground">
                        {Object.entries(node.inputs).map(([k, v]) => (
                          <div key={k} className="flex justify-between">
                            <span>输入 [{k}]:</span>
                            <span>{String(v)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between items-center text-[10px] font-mono mt-1 pt-2 border-t border-border/30">
                        <span className="text-primary font-semibold">
                          输出: {node.output}
                        </span>
                      </div>
                      {node.note && (
                        <div className="flex items-center gap-1.5 mt-2 bg-muted/50 text-muted-foreground px-2.5 py-1.5 rounded-lg w-fit text-[10px] font-medium border border-border/40 shadow-sm">
                          {node.note}
                        </div>
                      )}
                    </div>
                  </div>
                  {i < explain.trace.length - 1 && (
                    <div className="flex justify-center -my-1 text-muted-foreground/40 hidden">
                      <GitMerge className="w-4 h-4 rotate-180" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </TabsContent>

          <TabsContent
            value="lineage"
            className="m-0 focus-visible:outline-none h-full"
          >
            <div className="flex flex-col gap-3">
              {explain.lineage.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-xl border border-border/50 bg-background shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <FileArchive className="w-4 h-4 text-muted-foreground" />
                    <div className="flex flex-col">
                      <span className="text-xs font-mono font-medium text-foreground/80">
                        {item.field}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        Sync: {item.time}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <Badge
                      variant="secondary"
                      className="text-[9px] bg-muted shadow-none"
                    >
                      Src: {item.source}
                    </Badge>
                    <div className="flex items-center gap-1 mt-1 text-[10px] text-primary">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Conf: {item.confidence * 100}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent
            value="assumptions"
            className="m-0 focus-visible:outline-none h-full"
          >
            <div className="flex flex-col gap-3">
              <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 mb-2">
                <h4 className="text-xs font-semibold text-primary mb-2">
                  推荐理由
                </h4>
                <ul className="list-disc list-inside text-xs text-foreground/80 space-y-1">
                  {explain.recommendationReason.map((reason, i) => (
                    <li key={i}>{reason}</li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {Object.entries(explain.assumptions).map(([k, v]) => (
                  <div
                    key={k}
                    className="flex flex-col p-3 rounded-xl border border-border/50 bg-background shadow-sm"
                  >
                    <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold mb-1">
                      {k}
                    </span>
                    <span className="text-xs font-medium text-foreground/90">
                      {String(v)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
