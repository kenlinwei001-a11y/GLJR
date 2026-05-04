import React, { useState } from "react";
import { AssetList } from "./workspace/AssetList";
import { DecisionWorkspace } from "./workspace/DecisionWorkspace";
import { InsightPanel } from "./workspace/InsightPanel";
import { Asset, MOCK_ASSETS } from "../data/mockData";
import { Bot, PanelRightClose, PanelRightOpen } from "lucide-react";

export function Workspace() {
  const [selectedAssetId, setSelectedAssetId] = useState<string | null>(
    MOCK_ASSETS[0].id,
  );
  const [showAIPilot, setShowAIPilot] = useState(false);

  const selectedAsset =
    MOCK_ASSETS.find((a) => a.id === selectedAssetId) || null;

  return (
    <div className="flex h-full w-full overflow-hidden bg-background relative">
      {/* 左侧：列表 (List) */}
      <div className="w-80 shrink-0 border-r border-border/60 h-full flex flex-col bg-card/80 backdrop-blur-md z-20">
        <AssetList
          assets={MOCK_ASSETS}
          selectedAssetId={selectedAssetId}
          onSelectAsset={setSelectedAssetId}
        />
      </div>

      {/* 中1：资产详情与基础分析 (Mid 1 - Asset Details) */}
      <div className="w-[400px] shrink-0 border-r border-border/60 h-full flex flex-col bg-background/50 relative z-10 overflow-hidden">
        {selectedAsset ? (
          <div className="p-6 h-full overflow-y-auto flex flex-col gap-6">
            <div className="mb-2">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-mono text-[10px] px-2 py-0.5 rounded-sm bg-muted/50 border border-border/40 shadow-sm">
                  {selectedAsset.id}
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-sm bg-primary/10 text-primary">
                  {selectedAsset.type}
                </span>
              </div>
              <h2 className="font-serif text-2xl tracking-tight text-foreground/90">
                {selectedAsset.name}
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-background rounded-lg border border-border/50 flex flex-col gap-1">
                <span className="text-[10px] text-muted-foreground uppercase font-medium">
                  本金规模 (万)
                </span>
                <span className="text-sm font-mono font-semibold">
                  ¥ {(selectedAsset.principal / 10000).toFixed(0)}
                </span>
              </div>
              <div className="p-3 bg-background rounded-lg border border-border/50 flex flex-col gap-1">
                <span className="text-[10px] text-muted-foreground uppercase font-medium">
                  抵押物价值 (万)
                </span>
                <span className="text-sm font-mono font-semibold">
                  ¥ {(selectedAsset.collateral_value / 10000).toFixed(0)}
                </span>
              </div>
              <div className="p-3 bg-background rounded-lg border border-border/50 flex flex-col gap-1">
                <span className="text-[10px] text-muted-foreground uppercase font-medium">
                  现金流总额 (万)
                </span>
                <span className="text-sm font-mono font-semibold">
                  ¥ {(selectedAsset.cashflow_total / 10000).toFixed(0)}
                </span>
              </div>
              <div className="p-3 bg-primary/5 rounded-lg border border-primary/20 flex flex-col gap-1">
                <span className="text-[10px] text-primary/80 uppercase font-medium">
                  预期 IRR
                </span>
                <span className="text-sm font-mono font-semibold text-primary">
                  {selectedAsset.irr}%
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-card rounded-xl border border-border/40 shadow-sm flex flex-col gap-1">
                <span className="text-xs uppercase text-muted-foreground font-semibold tracking-wider">
                  债务人核心指标
                </span>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm font-medium">债务人评级</span>
                  <span className="text-sm font-mono font-bold text-primary">
                    {selectedAsset.debtor_rating}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-sm font-medium">当前本金 (万)</span>
                  <span className="text-sm font-mono font-bold">
                    ¥ {(selectedAsset.principal / 10000).toFixed(0)}
                  </span>
                </div>
              </div>

              <div className="p-4 bg-card rounded-xl border border-border/40 shadow-sm flex flex-col gap-1">
                <span className="text-xs uppercase text-muted-foreground font-semibold tracking-wider">
                  抵押物与状况
                </span>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm font-medium">抵押物估值 (万)</span>
                  <span className="text-sm font-mono font-bold">
                    ¥ {(selectedAsset.collateral_value / 10000).toFixed(0)}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-1 text-amber-600">
                  <span className="text-sm font-medium">法律状态</span>
                  <span className="text-sm font-mono font-bold">
                    {selectedAsset.legal_status}
                  </span>
                </div>
              </div>

              <div className="p-4 bg-primary/5 rounded-xl border border-primary/10 shadow-sm flex flex-col gap-1">
                <span className="text-xs uppercase text-primary/80 font-semibold tracking-wider">
                  数据完备性 (Data Quality)
                </span>
                <div className="mt-3 w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-primary h-full"
                    style={{ width: `${selectedAsset.data_completeness}%` }}
                  ></div>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-muted-foreground">
                    当前评分
                  </span>
                  <span className="text-xs font-mono font-bold text-primary">
                    {selectedAsset.data_completeness}/100
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground">
            <span className="text-sm">尚未选择资产</span>
          </div>
        )}
      </div>

      {/* 中2：决策模型与深度分析 (Mid 2 - Decision Workspace) */}
      <div className="flex-1 min-w-0 h-full flex flex-col overflow-hidden relative bg-[#fafafc]">
        {/* Toggle AI Pilot Button Floating Action */}
        <div className="absolute top-4 right-6 z-50">
          <button
            onClick={() => setShowAIPilot(!showAIPilot)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border shadow-sm transition-all text-sm font-medium ${
              showAIPilot
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-background text-foreground/80 border-border/60 hover:bg-muted"
            }`}
          >
            <Bot className="w-4 h-4" />
            {showAIPilot ? "关闭 AI Pilot" : "召唤 AI Pilot"}
          </button>
        </div>

        <DecisionWorkspace asset={selectedAsset} />
      </div>

      {/* 右侧：AI Pilot (Insight Panel) - 按需出现 */}
      {showAIPilot && (
        <div className="w-80 2xl:w-96 shrink-0 border-l border-border/60 h-full flex flex-col bg-card shadow-[-5px_0_20px_rgba(0,0,0,0.03)] z-30 animate-in slide-in-from-right-8 duration-300">
          <div className="p-4 border-b border-border/40 shrink-0 flex items-center justify-between bg-muted/10">
            <h2 className="text-sm font-semibold tracking-tight text-foreground/90 flex items-center gap-2">
              <Bot className="w-4 h-4 text-primary" />
              AI Pilot 智能助理
            </h2>
            <button
              onClick={() => setShowAIPilot(false)}
              className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-muted text-muted-foreground transition-colors"
            >
              <PanelRightClose className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 overflow-hidden">
            <InsightPanel asset={selectedAsset} />
          </div>
        </div>
      )}
    </div>
  );
}
