import React, { useState } from "react";
import { Asset } from "../../data/mockData";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import {
  Network,
  Sparkles,
  MessageSquare,
  Send,
  ArrowRight,
} from "lucide-react";
import { Input } from "@/components/ui/input";

interface Props {
  asset: Asset | null;
}

export function InsightPanel({ asset }: Props) {
  const [msg, setMsg] = useState("");

  if (!asset) {
    return null;
  }

  return (
    <div className="flex flex-col h-full overflow-hidden bg-card border-l border-border/40 shadow-[-1px_0_15px_rgba(0,0,0,0.02)] z-10">
      <div className="h-16 px-6 border-b border-border/40 flex items-center justify-between shrink-0 bg-card/80 backdrop-blur-md">
        <h2 className="text-xl font-serif italic tracking-tight text-foreground/90">
          AI Copilot
        </h2>
        <Badge
          variant="outline"
          className="text-[10px] font-mono tracking-wider flex items-center gap-1.5 px-2 bg-primary/5 border-primary/20 text-primary rounded-full shadow-sm"
        >
          <Network className="w-3 h-3" /> Online
        </Badge>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20 shadow-sm">
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
              <div className="flex flex-col gap-1.5 bg-[#FAFAFA] p-4 rounded-2xl rounded-tl-sm border border-border/40 shadow-sm text-sm text-foreground/80 leading-relaxed">
                <p>已加载 {asset.name} 的基础数据。</p>
                <p>
                  根据资产状态，我建议
                  <strong className="text-foreground">优化组合策略</strong>
                  ，当前系统推荐配置如下：
                </p>
                <div className="mt-2 flex flex-col gap-2 text-xs">
                  <div className="flex justify-between items-center bg-background p-2 rounded border border-border/40">
                    <span>资产重组 (A)</span>
                    <span className="font-mono text-primary font-medium">
                      60%
                    </span>
                  </div>
                  <div className="flex justify-between items-center bg-background p-2 rounded border border-border/40">
                    <span>加速处置 (B)</span>
                    <span className="font-mono text-primary font-medium">
                      40%
                    </span>
                  </div>
                  <button className="flex items-center justify-center gap-1 text-[10px] uppercase font-bold text-primary mt-1 hover:underline">
                    应用推荐配置 <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>

      <div className="p-6 border-t border-border/20 bg-[#FAFAFA] shrink-0">
        <div className="relative flex items-center bg-white border border-border/60 shadow-sm rounded-full p-1.5 focus-within:ring-2 focus-within:ring-primary/20 transition-all">
          <MessageSquare className="w-4 h-4 ml-3 text-muted-foreground/60 shrink-0" />
          <Input
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder="Summarize, rephrase, convert..."
            className="border-0 shadow-none focus-visible:ring-0 bg-transparent text-sm h-10 flex-1 px-3"
          />
          <button className="w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 hover:bg-primary/90 transition-transform hover:scale-105">
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
