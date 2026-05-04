import React from "react";
import { useWorkspaceStore } from "../../../store/workspaceStore";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Settings2, Sigma, ArrowRight } from "lucide-react";

export function PortfolioBuilder() {
  const {
    strategies,
    portfolio,
    setPortfolioWeight,
    optimizePortfolio,
    loading,
  } = useWorkspaceStore();

  if (!portfolio) return null;

  return (
    <div className="flex flex-col h-full bg-card rounded-2xl shadow-sm border border-border/40 overflow-hidden">
      <div className="px-5 py-4 border-b border-border/40 bg-muted/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground/90">
            组合构建 (Portfolio)
          </h3>
        </div>
        <button
          onClick={optimizePortfolio}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-foreground text-background text-[10px] font-semibold rounded-full shadow-sm hover:bg-foreground/90 transition-colors disabled:opacity-50"
        >
          <Settings2 className="w-3 h-3" />
          AI 智能优化
        </button>
      </div>

      <div className="p-5 flex-1 overflow-auto flex flex-col gap-6">
        {/* Metrics Summary */}
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3 bg-primary/5 rounded-xl border border-primary/20 flex flex-col items-center justify-center text-center">
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold mb-1">
              综合 IRR
            </span>
            <span className="text-lg font-mono font-semibold text-primary">
              {portfolio.metrics.irr.toFixed(2)}%
            </span>
          </div>
          <div className="p-3 bg-background rounded-xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center">
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold mb-1">
              综合 NPV
            </span>
            <span className="text-sm font-mono font-semibold text-foreground/90">
              ¥{(portfolio.metrics.npv / 10000).toFixed(2)}万
            </span>
          </div>
          <div className="p-3 bg-background rounded-xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center">
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold mb-1">
              组合风险
            </span>
            <span className="text-lg font-mono font-semibold text-foreground/90">
              {portfolio.metrics.risk.toFixed(0)}
            </span>
          </div>
        </div>

        {/* Weights */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-semibold text-foreground/80 flex items-center gap-1.5">
              <Sigma className="w-3.5 h-3.5" /> 权重分配表
            </h4>
            <Badge
              variant="outline"
              className="text-[9px] font-mono shadow-sm bg-background"
            >
              Σ W_i = 100%
            </Badge>
          </div>

          <div className="flex flex-col gap-4 bg-muted/20 p-4 rounded-xl border border-border/40">
            {strategies.map((s) => {
              const item = portfolio.items.find((i) => i.strategyId === s.id);
              const weight = item ? item.weight * 100 : 0;
              return (
                <div key={s.id} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-foreground/90">
                      {s.name}
                    </span>
                    <span className="font-mono text-muted-foreground">
                      {weight.toFixed(1)}%
                    </span>
                  </div>
                  <Slider
                    min={0}
                    max={100}
                    step={1}
                    value={[weight]}
                    onValueChange={(val) =>
                      setPortfolioWeight(s.id, val[0] / 100)
                    }
                    className={
                      weight > 0
                        ? "active:cursor-grabbing"
                        : "opacity-40 hover:opacity-100"
                    }
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Constraints Editor */}
        <div className="flex flex-col gap-3 mt-auto pt-4 border-t border-border/40">
          <h4 className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
            组合约束条件
          </h4>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col p-2 bg-background border border-border/40 rounded-lg shadow-sm">
              <span className="text-[9px] text-muted-foreground mb-1">
                最大久期 (月) &lt;=
              </span>
              <span className="text-xs font-mono font-medium">
                {portfolio.constraints.maxDuration}
              </span>
            </div>
            <div className="flex flex-col p-2 bg-background border border-border/40 rounded-lg shadow-sm">
              <span className="text-[9px] text-muted-foreground mb-1">
                风险容忍度 &lt;=
              </span>
              <span className="text-xs font-mono font-medium">
                {portfolio.constraints.maxRisk}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
