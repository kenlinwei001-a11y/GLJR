import React, { useState } from "react";
import {
  Truck,
  Plus,
  CalendarClock,
  RotateCcw,
  ShieldCheck,
  FileSignature,
  AlertTriangle,
  Layers,
  X,
  CreditCard,
  Settings2
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

export function LeasingWorkspace() {
  const [selectedLease, setSelectedLease] = useState<number>(1);
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  const leases = [
    {
      id: 1,
      name: "三一重工泵车/挖掘机批次租赁",
      lessee: "四川某基建工程公司",
      amount: 850,
      type: "售后回租",
      status: "正常履约",
    },
    {
      id: 2,
      name: "医疗影像设备(CT/核磁)直租",
      lessee: "江浙某民营体检中心",
      amount: 1500,
      type: "直接租赁",
      status: "逾期警告",
    },
    {
      id: 3,
      name: "光伏发电组件设备租赁",
      lessee: "西北某新能源集团",
      amount: 3200,
      type: "售后回租",
      status: "正常履约",
    },
  ];

  return (
    <div className="flex h-full w-full overflow-hidden bg-background">
      {/* Sidebar */}
      <div className="w-80 shrink-0 border-r border-border/40 h-full flex flex-col bg-card/80 backdrop-blur-md">
        <div className="p-4 border-b border-border/40 shrink-0 flex items-center justify-between">
          <h2 className="text-sm font-semibold tracking-tight text-foreground/90 flex items-center gap-2">
            <Truck className="w-4 h-4 text-primary" />
            融资租赁业务台账
          </h2>
          <button className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-muted text-muted-foreground transition-colors">
            <Plus className="w-4 h-4" />
          </button>
        </div>
        <ScrollArea className="flex-1 p-2">
          <div className="flex flex-col gap-2">
            {leases.map((lease) => (
              <div
                key={lease.id}
                onClick={() => setSelectedLease(lease.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedLease === lease.id ? "border-primary bg-background shadow-sm" : "border-transparent hover:border-border/40 hover:bg-card/60"}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold text-sm tracking-tight leading-tight">
                    {lease.name}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mb-3 truncate">
                  {lease.lessee}
                </p>
                <div className="flex items-end justify-between mt-2">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] uppercase text-muted-foreground font-medium">
                      融资本金
                    </span>
                    <span className="text-xs font-mono font-bold">
                      ¥{lease.amount}万
                    </span>
                  </div>
                  <Badge
                    variant="outline"
                    className={`text-[9px] shadow-none ${lease.status === "逾期警告" ? "border-amber-500/20 bg-amber-500/5 text-amber-600" : "bg-muted/20"}`}
                  >
                    {lease.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Main Panel */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto relative bg-[#fafafc]">
        <div className="p-8 h-full flex flex-col max-w-6xl mx-auto w-full">
          <div className="flex items-start justify-between mb-8 shrink-0">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge
                  variant="outline"
                  className="font-mono text-[10px] bg-card"
                >
                  LEASE-PROJ-{selectedLease}
                </Badge>
                <Badge
                  variant="secondary"
                  className="text-[10px] bg-sky-500/10 text-sky-600 shadow-none"
                >
                  {leases.find((l) => l.id === selectedLease)?.type}
                </Badge>
              </div>
              <h1 className="text-3xl font-serif tracking-tight text-foreground/90 mb-2">
                {leases.find((l) => l.id === selectedLease)?.name}
              </h1>
              <p className="text-sm text-muted-foreground">
                管理租赁标的物权属、租金还款计划(PMT)与残值测算。
              </p>
            </div>
            <div className="flex gap-3">
              <button className="text-sm font-medium px-4 py-2 bg-card border border-border/60 rounded-xl hover:bg-muted shadow-sm transition-all flex items-center gap-2">
                <FileSignature className="w-4 h-4" /> 租赁合同/中登网
              </button>
              <button onClick={() => setShowScheduleModal(true)} className="text-sm font-medium px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 shadow-sm transition-all flex items-center gap-2">
                <CalendarClock className="w-4 h-4" /> 生成租金计划表
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 flex-1 min-h-0">
            {/* Asset Details */}
            <div className="col-span-1 flex flex-col gap-6">
              <div className="bg-card border border-border/40 rounded-2xl p-6 shadow-sm">
                <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  租赁物权属与残值
                </h4>

                <div className="space-y-4 font-mono text-sm">
                  <div className="flex flex-col gap-1 border-b border-border/50 pb-3">
                    <span className="text-[10px] uppercase text-muted-foreground font-sans">
                      设备总价值 / 发票金额
                    </span>
                    <span className="font-semibold text-foreground">
                      ¥10,000,000
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 border-b border-border/50 pb-3">
                    <span className="text-[10px] uppercase text-muted-foreground font-sans">
                      当前折旧测算价值
                    </span>
                    <span className="font-semibold text-amber-600">
                      ¥7,850,000
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 border-b border-border/50 pb-3">
                    <span className="text-[10px] uppercase text-muted-foreground font-sans">
                      期末留购价 (残值)
                    </span>
                    <span className="font-semibold text-foreground">
                      ¥10,000
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 pt-1">
                    <span className="text-[10px] uppercase text-muted-foreground font-sans">
                      承租人保证金池
                    </span>
                    <span className="font-semibold text-foreground">
                      ¥500,000
                    </span>
                  </div>
                </div>
              </div>

              {selectedLease === 2 && (
                <div className="bg-amber-500/5 border border-amber-500/30 rounded-2xl p-4 shadow-sm">
                  <h4 className="text-sm font-semibold text-amber-600 flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4" /> 逾期管理警告
                  </h4>
                  <p className="text-xs text-amber-700/80 mb-3">
                    第 12 期租金已逾期 5 天，涉及金额
                    ¥45,000，系统已自动触发催收工单。
                  </p>
                  <button className="text-xs font-semibold px-3 py-1.5 bg-amber-500 text-white rounded-lg shadow-sm">
                    查看催收日志
                  </button>
                </div>
              )}
            </div>

            {/* Repayment Schedule */}
            <div className="col-span-2 bg-card border border-border/40 rounded-2xl shadow-sm overflow-hidden flex flex-col">
              <div className="p-4 border-b border-border/40 bg-muted/5 flex items-center justify-between">
                <h3 className="text-sm font-semibold flex items-center gap-2">
                  <CalendarClock className="w-4 h-4" /> 等额本息租金计划表
                  (Amortization Schedule)
                </h3>
              </div>
              <div className="flex-1 overflow-auto p-4">
                <table className="w-full text-sm text-center">
                  <thead className="bg-muted/30 text-xs text-muted-foreground font-medium">
                    <tr>
                      <th className="p-3 text-left">期数</th>
                      <th className="p-3 text-left">还款日</th>
                      <th className="p-3 text-right">应收租金 (PMT)</th>
                      <th className="p-3 text-right">其中本金</th>
                      <th className="p-3 text-right">其中利息</th>
                      <th className="p-3 text-right">剩余本金</th>
                      <th className="p-3">状态</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40 font-mono text-xs">
                    <tr className="hover:bg-muted/10 opacity-60">
                      <td className="p-3 text-left">1</td>
                      <td className="p-3 text-left">2026-01-15</td>
                      <td className="p-3 text-right">¥125,500.00</td>
                      <td className="p-3 text-right">¥95,000.00</td>
                      <td className="p-3 text-right">¥30,500.00</td>
                      <td className="p-3 text-right">¥8,405,000.00</td>
                      <td className="p-3 text-emerald-600 font-sans">已核销</td>
                    </tr>
                    <tr className="hover:bg-muted/10 opacity-60">
                      <td className="p-3 text-left">2</td>
                      <td className="p-3 text-left">2026-02-15</td>
                      <td className="p-3 text-right">¥125,500.00</td>
                      <td className="p-3 text-right">¥95,450.00</td>
                      <td className="p-3 text-right">¥30,050.00</td>
                      <td className="p-3 text-right">¥8,309,550.00</td>
                      <td className="p-3 text-emerald-600 font-sans">已核销</td>
                    </tr>
                    <tr className="hover:bg-muted/10">
                      <td className="p-3 text-left font-bold text-foreground">
                        3
                      </td>
                      <td className="p-3 text-left font-bold text-foreground">
                        2026-03-15
                      </td>
                      <td className="p-3 text-right font-bold text-foreground">
                        ¥125,500.00
                      </td>
                      <td className="p-3 text-right">¥95,900.00</td>
                      <td className="p-3 text-right">¥29,600.00</td>
                      <td className="p-3 text-right">¥8,213,650.00</td>
                      <td className="p-3 text-amber-600 font-sans font-bold">
                        待收
                      </td>
                    </tr>
                    <tr className="hover:bg-muted/10">
                      <td className="p-3 text-left">4</td>
                      <td className="p-3 text-left">2026-04-15</td>
                      <td className="p-3 text-right">¥125,500.00</td>
                      <td className="p-3 text-right">¥96,350.00</td>
                      <td className="p-3 text-right">¥29,150.00</td>
                      <td className="p-3 text-right">¥8,117,300.00</td>
                      <td className="p-3 text-muted-foreground font-sans">
                        未到期
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 生成租金计划表 Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center animate-in fade-in duration-200">
          <div className="bg-card w-full max-w-2xl rounded-2xl border border-border/60 shadow-xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
            <div className="p-4 border-b border-border/40 flex items-center justify-between bg-muted/10">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <CalendarClock className="w-4 h-4 text-primary" />
                生成租金计划表 (PMT Generator)
              </h3>
              <button onClick={() => setShowScheduleModal(false)} className="text-muted-foreground hover:text-foreground p-1 rounded-md hover:bg-muted transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 grid grid-cols-2 gap-6">
               <div className="space-y-4">
                 <h4 className="text-sm font-semibold flex items-center gap-2 mb-3">
                   <Settings2 className="w-4 h-4" /> 基础参数配置
                 </h4>
                 <div className="space-y-2">
                   <label className="text-xs font-medium text-muted-foreground">融资本金 (¥)</label>
                   <input type="text" defaultValue="8,500,000" className="w-full bg-background border border-border/60 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-primary" />
                 </div>
                 <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-muted-foreground">期限 (月)</label>
                      <input type="number" defaultValue={24} className="w-full bg-background border border-border/60 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-primary" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-muted-foreground">年化利率 (%)</label>
                      <input type="text" defaultValue="6.5" className="w-full bg-background border border-border/60 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-primary" />
                    </div>
                 </div>
                 <div className="space-y-2">
                   <label className="text-xs font-medium text-muted-foreground">还款方式</label>
                   <select className="w-full bg-background border border-border/60 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-primary">
                     <option>等额本息 (PMT)</option>
                     <option>等额本金</option>
                     <option>先息后本</option>
                     <option>定制现金流</option>
                   </select>
                 </div>
               </div>
               
               <div className="bg-primary/5 border border-primary/20 rounded-xl p-5 flex flex-col justify-center">
                  <h4 className="text-xs font-semibold text-primary/80 uppercase tracking-wider mb-4">测算结果预览</h4>
                  <div className="space-y-4 mb-6">
                     <div className="flex justify-between items-end border-b border-primary/10 pb-2">
                        <span className="text-sm text-muted-foreground">月供金额:</span>
                        <span className="text-2xl font-mono font-bold text-primary">¥378,635</span>
                     </div>
                     <div className="flex justify-between items-end border-b border-primary/10 pb-2">
                        <span className="text-sm text-muted-foreground">总利息支出:</span>
                        <span className="text-lg font-mono font-semibold text-foreground">¥587,240</span>
                     </div>
                     <div className="flex justify-between items-end pb-2">
                        <span className="text-sm text-muted-foreground">XIRR (内部收益率):</span>
                        <span className="text-lg font-mono font-semibold text-emerald-600">6.69%</span>
                     </div>
                  </div>
                  <button onClick={() => setShowScheduleModal(false)} className="w-full py-2.5 bg-primary text-primary-foreground font-medium rounded-xl shadow-sm hover:bg-primary/90 transition-all">
                    确认并应用到台账
                  </button>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
