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
    { name: "系统偏好", icon: Settings },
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
    <div className="flex h-screen bg-background overflow-hidden text-foreground font-sans selection:bg-primary/20">
      {/* Far Left Sidebar - System Navigation */}
      <div className="w-16 sm:w-20 bg-card border-r border-border/60 flex flex-col items-center py-6 gap-8 shrink-0 z-20 shadow-sm relative">
        <div className="flex flex-col items-center gap-2">
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary font-serif text-xl ring-1 ring-primary/20 relative overflow-hidden group hover:scale-105 hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer">
            G
          </div>
          <span className="text-[10px] hidden sm:block font-serif tracking-tight text-muted-foreground font-semibold">
            GLJR OS
          </span>
        </div>

        <div className="flex flex-col gap-4 w-full px-2 sm:px-3 flex-1 mt-4">
          {systemNav.map((item) => {
            const isActive = activeSystemTab === item.name;
            return (
              <button
                key={item.name}
                onClick={() => setActiveSystemTab(item.name)}
                className={`relative p-3 rounded-xl flex flex-col items-center gap-1.5 transition-all duration-200 group ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                }`}
                title={item.name}
              >
                <item.icon
                  className={`w-5 h-5 ${
                    isActive ? "" : "group-hover:scale-110 transition-transform"
                  }`}
                />
                <span className="text-[10px] font-medium hidden sm:block tracking-wide">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-4 w-full px-2 sm:px-3 mb-4 items-center">
          <button className="w-10 h-10 rounded-full bg-muted border border-border/50 text-foreground flex items-center justify-center text-xs font-semibold shadow-sm hover:scale-105 transition-transform">
            KL
          </button>
        </div>
      </div>

      {/* Main App Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#fafafc]">
        {activeSystemTab === "项目中心" ? (
          <div className="flex flex-col h-full">
            {/* Project Header / Top Nav Bar */}
            <div className="h-14 border-b border-border/60 bg-white flex items-center px-4 justify-between shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.02)] z-10">
              <div className="flex items-center gap-6 h-full min-w-0">
                {/* Project Selector */}
                <div className="flex items-center gap-2.5 hover:bg-muted/40 px-3 py-1.5 rounded-lg cursor-pointer transition-colors border border-transparent hover:border-border/40 shrink-0">
                  <div className="w-7 h-7 bg-primary/10 text-primary border border-primary/20 rounded-md flex items-center justify-center shrink-0">
                    <FolderGit2 className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col max-w-[120px] md:max-w-[200px]">
                    <span className="text-[10px] text-muted-foreground leading-none mb-0.5 uppercase tracking-wider font-semibold">
                      当前工作组 (Workspace)
                    </span>
                    <span className="font-semibold text-sm leading-none flex items-center gap-1 truncate">
                      星源汽车 ABS/ABN 发行项目
                      <ChevronDown className="w-3 h-3 text-muted-foreground shrink-0" />
                    </span>
                  </div>
                </div>

                <div className="w-px h-6 bg-border/60 mx-1 hidden md:block shrink-0"></div>

                {/* Tool Tabs (Horizontal Menu) */}
                <div className="hidden md:flex items-center gap-1 h-full overflow-x-auto hide-scrollbar">
                  {workspaceTools.map((tool) => {
                    const isActive = activeTool === tool.name;
                    return (
                      <button
                        key={tool.name}
                        onClick={() => setActiveTool(tool.name)}
                        className={`h-full px-4 text-sm font-medium border-b-[3px] flex items-center gap-2 transition-all whitespace-nowrap ${
                          isActive
                            ? "border-primary text-primary bg-primary/5"
                            : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/30"
                        }`}
                      >
                        <tool.icon
                          className={`w-4 h-4 ${
                            isActive
                              ? "text-primary"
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
                <button className="flex items-center gap-2 px-3 py-1.5 bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-semibold rounded-lg hover:bg-indigo-100 transition-colors shadow-sm">
                  <Bot className="w-4 h-4 text-indigo-500" />
                  <span className="hidden sm:inline">GLJR Copilot</span>
                </button>
              </div>
            </div>

            {/* Mobile Tool Selector */}
            <div className="md:hidden flex overflow-x-auto border-b border-border bg-white px-2 py-2 gap-2 hide-scrollbar shrink-0">
              {workspaceTools.map((tool) => (
                <button
                  key={tool.name}
                  onClick={() => setActiveTool(tool.name)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-full flex items-center gap-1.5 whitespace-nowrap border ${
                    activeTool === tool.name
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-muted/30 text-muted-foreground border-transparent"
                  }`}
                >
                  <tool.icon className="w-3.5 h-3.5" />
                  {tool.name}
                </button>
              ))}
            </div>

            {/* Tool Canvas view (Inner Workspace context) */}
            <div className="flex-1 overflow-hidden relative">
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
