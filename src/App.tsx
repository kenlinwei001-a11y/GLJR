import {
  LayoutDashboard,
  Briefcase,
  Layers,
  Network,
  Landmark,
  ReceiptText,
  Truck,
  Settings,
  Search,
  PieChart,
  FileSearch,
  User,
  ChevronDown,
  Bot,
  FolderGit2,
} from "lucide-react";
import React, { useState } from "react";
import { Workspace } from "./components/Workspace";
import { PortfolioWorkspace } from "./components/workspace/PortfolioWorkspace";
import { AuditWorkspace } from "./components/workspace/AuditWorkspace";
import { IntegrationWorkspace } from "./components/workspace/IntegrationWorkspace";
import { PoolWorkspace } from "./components/workspace/PoolWorkspace";
import { DealWorkspace } from "./components/workspace/DealWorkspace";
import { CapitalWorkspace } from "./components/workspace/CapitalWorkspace";
import { FactoringWorkspace } from "./components/workspace/FactoringWorkspace";
import { LeasingWorkspace } from "./components/workspace/LeasingWorkspace";

export default function App() {
  const [activeSystemTab, setActiveSystemTab] = useState("项目中心");
  const [activeTool, setActiveTool] = useState("资产分析");

  const systemNav = [
    { name: "项目中心", icon: LayoutDashboard },
    { name: "系统设置", icon: Settings },
  ];

  const workspaceTools = [
    { name: "资产分析", icon: Briefcase },
    { name: "保理底稿", icon: ReceiptText },
    { name: "租赁台账", icon: Truck },
    { name: "资产池构建", icon: Layers },
    { name: "交易结构", icon: Network },
    { name: "资金测算", icon: Landmark },
    { name: "组合决策", icon: PieChart },
    { name: "合规审计", icon: FileSearch },
  ];

  return (
    <div className="flex h-screen bg-[#DFE2E6] overflow-hidden text-foreground font-sans selection:bg-primary/20 p-4 gap-4">
      {/* Far Left Sidebar - System Navigation */}
      <div className="w-16 sm:w-20 bg-[#353434] rounded-[32px] flex flex-col items-center py-6 gap-8 shrink-0 z-20 shadow-2xl relative text-white">
        <div className="flex flex-col items-center gap-2">
          <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-primary-foreground font-serif text-xl ring-1 ring-white/10 relative overflow-hidden group hover:scale-105 hover:bg-primary transition-all cursor-pointer">
            G
          </div>
          <span className="text-[10px] hidden sm:block font-serif tracking-tight text-white/50 font-semibold">
            GLJR OS
          </span>
        </div>

        <div className="flex flex-col gap-5 w-full px-2 sm:px-3 flex-1 mt-4">
          {systemNav.map((item) => {
            const isActive = activeSystemTab === item.name;
            return (
              <button
                key={item.name}
                onClick={() => setActiveSystemTab(item.name)}
                className={`relative p-3 rounded-full flex flex-col items-center gap-1.5 transition-all duration-200 group ${
                  isActive
                    ? "bg-white/20 text-white shadow-sm"
                    : "text-white/40 hover:bg-white/10 hover:text-white"
                }`}
                title={item.name}
              >
                <item.icon
                  className={`w-5 h-5 ${
                    isActive ? "text-primary" : "group-hover:scale-110 transition-transform"
                  }`}
                />
                <span className="text-[10px] font-medium hidden sm:block tracking-wide whitespace-nowrap">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-4 w-full px-2 sm:px-3 mb-4 items-center">
          <button className="w-10 h-10 rounded-full bg-white/10 border border-white/10 text-white flex items-center justify-center text-xs font-semibold shadow-sm hover:scale-105 transition-transform">
            KL
          </button>
        </div>
      </div>

      {/* Main App Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-white/80 backdrop-blur-xl rounded-[32px] shadow-2xl overflow-hidden border border-white/40">
        {activeSystemTab === "项目中心" ? (
          <div className="flex flex-col h-full">
            {/* Project Header / Top Nav Bar */}
            <div className="h-16 border-b border-border/40 bg-white/50 flex items-center px-6 justify-between shrink-0 z-10">
              <div className="flex items-center gap-8 h-full min-w-0">
                {/* Project Selector */}
                <div className="flex items-center gap-3 hover:bg-white/60 px-4 py-2 rounded-2xl cursor-pointer transition-all border border-transparent hover:border-black/5 shrink-0 shadow-sm bg-white">
                  <div className="w-8 h-8 bg-black text-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                    <FolderGit2 className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col max-w-[120px] md:max-w-[200px]">
                    <span className="text-[10px] text-muted-foreground leading-none mb-1 uppercase tracking-widest font-bold">
                      当前工作组
                    </span>
                    <span className="font-bold text-sm leading-none flex items-center gap-1.5 truncate text-foreground">
                      星源汽车 ABS 项目
                      <ChevronDown className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                    </span>
                  </div>
                </div>

                <div className="w-px h-8 bg-border mx-2 hidden md:block shrink-0 opacity-50"></div>

                {/* Tool Tabs (Horizontal Menu) */}
                <div className="hidden md:flex items-center gap-2 h-full overflow-x-auto hide-scrollbar">
                  {workspaceTools.map((tool) => {
                    const isActive = activeTool === tool.name;
                    return (
                      <button
                        key={tool.name}
                        onClick={() => setActiveTool(tool.name)}
                        className={`h-9 px-4 text-xs font-semibold rounded-full flex items-center gap-2 transition-all whitespace-nowrap ${
                          isActive
                            ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-105"
                            : "bg-transparent text-muted-foreground hover:text-foreground hover:bg-black/5"
                        }`}
                      >
                        <tool.icon
                          className={`w-4 h-4 ${
                            isActive
                              ? "text-primary-foreground"
                              : "text-muted-foreground/70"
                          }`}
                        />
                        {tool.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0 ml-4">
                <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-orange-400 text-white text-xs font-bold rounded-full hover:opacity-90 transition-all shadow-lg shadow-primary/20">
                  <Bot className="w-4 h-4" />
                  <span className="hidden sm:inline">AI 助手</span>
                </button>
              </div>
            </div>

            {/* Mobile Tool Selector */}
            <div className="md:hidden flex overflow-x-auto border-b border-border/40 bg-white/50 px-4 py-3 gap-2 hide-scrollbar shrink-0">
              {workspaceTools.map((tool) => (
                <button
                  key={tool.name}
                  onClick={() => setActiveTool(tool.name)}
                  className={`px-4 py-2 text-xs font-semibold rounded-full flex items-center gap-1.5 whitespace-nowrap transition-all ${
                    activeTool === tool.name
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "bg-white text-muted-foreground border border-black/5"
                  }`}
                >
                  <tool.icon className="w-3.5 h-3.5" />
                  {tool.name}
                </button>
              ))}
            </div>

            {/* Tool Canvas view (Inner Workspace context) */}
            <div className="flex-1 overflow-hidden relative rounded-b-[32px]">
              {activeTool === "资产分析" && <Workspace />}
              {activeTool === "保理底稿" && <FactoringWorkspace />}
              {activeTool === "租赁台账" && <LeasingWorkspace />}
              {activeTool === "资产池构建" && <PoolWorkspace />}
              {activeTool === "交易结构" && <DealWorkspace />}
              {activeTool === "资金测算" && <CapitalWorkspace />}
              {activeTool === "组合决策" && <PortfolioWorkspace />}
              {activeTool === "合规审计" && <AuditWorkspace />}
            </div>
          </div>
        ) : (
          <IntegrationWorkspace />
        )}
      </div>
    </div>
  );
}
