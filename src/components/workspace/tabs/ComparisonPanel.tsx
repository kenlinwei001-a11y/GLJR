import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, History, Link2, GitCompare, Loader2, Search } from "lucide-react";
import { Asset } from "../../../data/mockData";

interface Props {
  asset: Asset;
}

export function ComparisonPanel({ asset }: Props) {
  const [isComparing, setIsComparing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [selectedHistory, setSelectedHistory] = useState<string[]>([]);

  const historyProjects = [
    { id: "HIS-2024-001", name: "2024Q1 供应链金融保理", match: "89%" },
    { id: "HIS-2023-112", name: "信托违约资产包处置", match: "76%" },
    { id: "EXT-2024-045", name: "某外部挂牌不良资产", match: "65%" },
  ];

  const handleCompare = () => {
    setIsComparing(true);
    setTimeout(() => {
      setIsComparing(false);
      setShowResult(true);
    }, 1500);
  };

  const toggleSelection = (id: string) => {
    if (selectedHistory.includes(id)) {
      setSelectedHistory(selectedHistory.filter((v) => v !== id));
    } else {
      setSelectedHistory([...selectedHistory, id]);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden p-6 gap-6">
      <div className="flex justify-between items-center shrink-0">
        <div>
          <h3 className="text-xl font-bold">历史与外部项目比对</h3>
          <p className="text-sm text-muted-foreground mt-1">
            连接知识图谱，提取相似的历史违约案例与外部在售不良资产进行横向估值比对。
          </p>
        </div>
        <button
          onClick={handleCompare}
          disabled={selectedHistory.length === 0 || isComparing}
          className="px-6 py-2 bg-primary text-primary-foreground font-medium rounded-full shadow-sm hover:bg-primary/90 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
        >
          {isComparing ? <Loader2 className="w-4 h-4 animate-spin" /> : <GitCompare className="w-4 h-4" />}
          {isComparing ? "比对计算中..." : "运行智能比对"}
        </button>
      </div>

      <div className="flex gap-6 min-h-0 flex-1">
        {/* 左侧：可选项目列表 */}
        <div className="w-1/3 border border-border/40 bg-card rounded-[24px] p-5 shadow-sm flex flex-col gap-4 overflow-y-auto">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
            <input
              type="text"
              placeholder="搜索历史项目库..."
              className="w-full bg-muted/30 border border-border/60 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          
          <div className="space-y-3">
            <span className="text-xs uppercase text-muted-foreground font-bold tracking-widest pl-1">
              推荐比对库
            </span>
            {historyProjects.map((proj) => (
              <div
                key={proj.id}
                onClick={() => toggleSelection(proj.id)}
                className={`p-3 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                  selectedHistory.includes(proj.id)
                    ? "border-primary bg-primary/5 shadow-sm"
                    : "border-border/60 bg-transparent hover:bg-muted/10"
                }`}
              >
                <div className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                  selectedHistory.includes(proj.id) ? "border-primary bg-primary" : "border-muted-foreground"
                }`}>
                  {selectedHistory.includes(proj.id) && <CheckCircle2 className="w-3 h-3 text-white" />}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium mb-1">{proj.name}</div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[9px] bg-white text-muted-foreground">
                      {proj.id}
                    </Badge>
                    <span className="text-[10px] text-emerald-600 font-medium">相似度 {proj.match}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 右侧：比对结果表格 */}
        <div className="w-2/3 border border-border/40 bg-card rounded-[24px] p-5 shadow-sm overflow-hidden flex flex-col">
          {showResult ? (
            <div className="flex-1 overflow-x-auto overflow-y-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-muted-foreground uppercase bg-muted/20 sticky top-0">
                  <tr>
                    <th className="px-4 py-3 font-semibold rounded-tl-xl whitespace-nowrap">评价维度</th>
                    <th className="px-4 py-3 font-semibold whitespace-nowrap">当前项: {asset.name}</th>
                    {selectedHistory.map((id) => (
                      <th key={id} className="px-4 py-3 font-semibold whitespace-nowrap">
                        {historyProjects.find((p) => p.id === id)?.name || id}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  <tr className="hover:bg-muted/5">
                    <td className="px-4 py-4 font-medium">本金规模 (万)</td>
                    <td className="px-4 py-4 font-mono font-medium text-foreground">{(asset.principal / 10000).toFixed(0)}</td>
                    {selectedHistory.map((id) => <td key={id} className="px-4 py-4 font-mono text-muted-foreground">A={id.length * 150}</td>)}
                  </tr>
                  <tr className="hover:bg-muted/5">
                    <td className="px-4 py-4 font-medium">抵押物估值 (万)</td>
                    <td className="px-4 py-4 font-mono font-medium text-foreground">{(asset.collateral_value / 10000).toFixed(0)}</td>
                    {selectedHistory.map((id) => <td key={id} className="px-4 py-4 font-mono text-muted-foreground">B={id.length * 120}</td>)}
                  </tr>
                  <tr className="hover:bg-muted/5">
                    <td className="px-4 py-4 font-medium">总金额 (万)</td>
                    <td className="px-4 py-4 font-mono font-medium text-foreground">{(asset.amount / 10000).toFixed(0)}</td>
                    {selectedHistory.map((id) => <td key={id} className="px-4 py-4 font-mono text-muted-foreground">{id.length * 10}</td>)}
                  </tr>
                  <tr className="hover:bg-muted/5">
                    <td className="px-4 py-4 font-medium">预期回收率</td>
                    <td className="px-4 py-4 font-mono font-bold text-primary">{asset.irr}%</td>
                    {selectedHistory.map((id) => <td key={id} className="px-4 py-4 font-mono text-emerald-600">{(Math.random() * 5 + 5).toFixed(1)}%</td>)}
                  </tr>
                  <tr className="hover:bg-muted/5">
                    <td className="px-4 py-4 font-medium">最终处置方案</td>
                    <td className="px-4 py-4 text-muted-foreground">-</td>
                    {selectedHistory.map((id) => <td key={id} className="px-4 py-4 text-foreground/80 text-xs">司法拍卖，折扣成交</td>)}
                  </tr>
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground gap-3">
              <History className="w-10 h-10 opacity-20" />
              <p className="text-sm">请在左侧选择历史项目并运行比对</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
