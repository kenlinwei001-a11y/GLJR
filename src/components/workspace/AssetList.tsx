import React, { useState } from "react";
import { Asset } from "../../data/mockData";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Filter,
  AlertCircle,
  CheckCircle2,
  Clock,
  Activity,
  CheckSquare,
  Layers
} from "lucide-react";
import { Input } from "@/components/ui/input";

interface AssetListProps {
  assets: Asset[];
  selectedAssetId: string | null;
  onSelectAsset: (id: string) => void;
}

export function AssetList({
  assets,
  selectedAssetId,
  onSelectAsset,
}: AssetListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const filteredAssets = assets.filter(
    (a) =>
      a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.id.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const toggleSelect = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "ready":
        return <CheckCircle2 className="w-3.5 h-3.5 text-primary" />;
      case "error":
        return <AlertCircle className="w-3.5 h-3.5 text-destructive" />;
      case "loading":
        return <Activity className="w-3.5 h-3.5 text-primary animate-pulse" />;
      case "idle":
      default:
        return <Clock className="w-3.5 h-3.5 text-muted-foreground" />;
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "High":
        return "bg-destructive/10 text-destructive border-transparent";
      case "Medium":
        return "bg-amber-500/10 text-amber-500 border-transparent";
      case "Low":
        return "bg-primary/10 text-primary border-transparent";
      default:
        return "bg-muted text-muted-foreground border-transparent";
    }
  };

  const formatAmount = (val: number) => {
    const inWan = val / 10000;
    return `¥${new Intl.NumberFormat("zh-CN", {
      maximumFractionDigits: 2,
    }).format(inWan)}万`;
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-transparent">
      <div className="p-5 border-b border-black/5 shrink-0 flex flex-col gap-4 bg-transparent">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold tracking-tight text-foreground/90">
            活跃资产
          </h2>
          <Badge
            variant="secondary"
            className="px-1.5 py-0 min-w-5 justify-center text-[10px] bg-muted text-muted-foreground"
          >
            {assets.length}
          </Badge>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              placeholder="搜索编号或名称"
              className="pl-9 h-9 text-xs bg-muted/50 border-transparent focus-visible:bg-background focus-visible:border-primary shadow-none rounded-xl text-foreground"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="h-9 w-9 flex items-center justify-center rounded-xl bg-muted/50 hover:bg-muted text-foreground transition-colors shrink-0 border border-transparent">
            <Filter className="h-4 w-4" />
          </button>
        </div>
        
        {selectedIds.size > 0 && (
          <div className="flex items-center justify-between bg-primary/10 p-2 rounded-lg border border-primary/20">
             <span className="text-xs font-medium text-primary ml-1">已选 {selectedIds.size} 项</span>
             <button className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 bg-primary text-primary-foreground rounded hover:bg-primary/90 flex items-center gap-1">
                <Layers className="w-3 h-3" />
                批量分析
             </button>
          </div>
        )}
      </div>

      <ScrollArea className="flex-1">
        <div className="p-2 flex flex-col gap-1">
          {filteredAssets.length === 0 ? (
            <div className="text-center py-10 text-xs text-muted-foreground">
              未找到资产。
            </div>
          ) : (
            filteredAssets.map((asset) => {
              const checked = selectedIds.has(asset.id);
              return (
                <div
                  key={asset.id}
                  onClick={() => onSelectAsset(asset.id)}
                  className={`group relative flex flex-col gap-2 p-4 rounded-[20px] text-left cursor-pointer transition-all duration-300 border ${
                    selectedAssetId === asset.id
                      ? "bg-white shadow-[0_8px_30px_rgb(0,0,0,0.06)] border-transparent scale-[1.02] -translate-y-0.5 z-10"
                      : "border-transparent bg-transparent hover:bg-white/40 hover:shadow-sm"
                  } ${checked ? "bg-primary/5 ring-1 ring-primary/20" : ""}`}
                >
                  <div 
                    className={`absolute top-3 right-3 w-4 h-4 rounded border flex items-center justify-center transition-colors cursor-pointer ${checked ? 'bg-primary border-primary' : 'border-border/50 group-hover:border-primary/50'}`}
                    onClick={(e) => toggleSelect(e, asset.id)}
                  >
                    {checked && <CheckSquare className="w-3 h-3 text-primary-foreground" />}
                  </div>

                  <div className="flex justify-between items-start gap-2 w-full pr-6">
                    <div className="flex flex-col overflow-hidden min-w-0">
                      <div className="flex gap-1.5 items-center">
                        <span className="text-[10px] font-mono text-muted-foreground">
                          {asset.id}
                        </span>
                        {getStatusIcon(asset.status)}
                      </div>
                      <span className="text-[13px] tracking-tight font-semibold truncate mt-1 text-foreground/90">
                        {asset.name}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-end justify-between w-full mt-1">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-medium">
                        金额
                      </span>
                      <span className="text-xs font-mono font-semibold text-foreground/90">
                        {formatAmount(asset.amount)}
                      </span>
                    </div>
                    <Badge
                      variant="outline"
                      className={`text-[10px] px-1.5 py-0 h-4 rounded-sm shadow-none ${getRiskColor(asset.risk_level)}`}
                    >
                      风险: {asset.risk_level === 'High' ? '高' : asset.risk_level === 'Medium' ? '中' : '低'}
                    </Badge>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
