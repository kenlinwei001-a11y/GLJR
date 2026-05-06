import { create } from "zustand";

export interface Parameter {
  id: string;
  name: string;
  value: number;
  min: number;
  max: number;
  step: number;
  level: "global" | "asset_type" | "asset";
}

export interface ParameterSet {
  global: Parameter[];
  assetType: Parameter[];
  asset: Parameter[];
}

export interface Strategy {
  id: string;
  name: string;
  type: string;
  irr: number;
  npv: number;
  risk: number;
  duration: number;
  liquidity: "High" | "Medium" | "Low";
  recommended?: boolean;
}

export interface PortfolioItem {
  strategyId: string;
  weight: number; // 0 to 1
}

export interface Portfolio {
  id: string;
  items: PortfolioItem[];
  metrics: {
    irr: number;
    npv: number;
    risk: number;
  };
  constraints: {
    maxDuration: number;
    maxRisk: number;
  };
}

export interface TraceNode {
  id: string;
  name: string;
  inputs: Record<string, any>;
  output: any;
  note?: string;
  children?: TraceNode[];
}

export interface Lineage {
  field: string;
  source: string;
  time: string;
  confidence: number;
}

export interface Explainability {
  trace: TraceNode[];
  lineage: Lineage[];
  assumptions: Record<string, any>;
  recommendationReason: string[];
}

interface WorkspaceState {
  params: ParameterSet;
  strategies: Strategy[];
  portfolio: Portfolio | null;
  explain: Explainability | null;
  loading: boolean;
  selectedStrategyId: string | null;

  setGlobalParam: (id: string, value: number) => void;
  setAssetTypeParam: (id: string, value: number) => void;
  setAssetParam: (id: string, value: number) => void;
  setPortfolioWeight: (strategyId: string, weight: number) => void;
  optimizePortfolio: () => void;
  setSelectedStrategy: (id: string | null) => void;
  loadAssetData: (assetId: string) => void;
  recalculate: () => void;
}

const generateMockParams = (seed: number): ParameterSet => ({
  global: [
    { id: "risk_free_rate", name: "无风险利率", value: 2.0 + (seed % 3), min: 0, max: 10, step: 0.1, level: "global" },
    { id: "tax_rate", name: "企业税率", value: 25, min: 0, max: 40, step: 1, level: "global" },
  ],
  assetType: [
    { id: "industry_premium", name: "行业信用利差", value: 1.0 + (seed % 5), min: 0, max: 10, step: 0.1, level: "asset_type" },
    { id: "default_prob", name: "基础违约率", value: 2.0 + (seed % 4), min: 0, max: 20, step: 0.1, level: "asset_type" },
  ],
  asset: [
    { id: "discount_rate", name: "折现率", value: 6.0 + (seed % 6), min: 0, max: 25, step: 0.1, level: "asset" },
    { id: "recovery_rate", name: "回收率", value: 40 + (seed % 40), min: 0, max: 100, step: 1, level: "asset" },
  ],
});

const generateMockStrategies = (seed: number): Strategy[] => [
  {
    id: `s1-${seed}`,
    name: seed % 2 === 0 ? "资产重组 (A)" : "庭外和解 (A)",
    type: "restructure",
    irr: 10.0 + (seed % 8),
    npv: 2000000 + (seed * 100000),
    risk: 50 + (seed % 30),
    duration: 12 + (seed % 24),
    liquidity: "Medium",
    recommended: true,
  },
  {
    id: `s2-${seed}`,
    name: "加速处置 (B)",
    type: "sell",
    irr: 6.0 + (seed % 5),
    npv: 1500000 + (seed * 80000),
    risk: 30 + (seed % 20),
    duration: 6 + (seed % 6),
    liquidity: "High",
  },
  {
    id: `s3-${seed}`,
    name: "持有到期 (C)",
    type: "hold",
    irr: 12.0 + (seed % 6),
    npv: 2800000 + (seed * 150000),
    risk: 70 + (seed % 20),
    duration: 36 + (seed % 24),
    liquidity: "Low",
  },
  {
    id: `s4-${seed}`,
    name: "法律诉讼 (D)",
    type: "litigation",
    irr: -2.0 - (seed % 5),
    npv: 500000 + (seed * 20000),
    risk: 90 + (seed % 10),
    duration: 24 + (seed % 24),
    liquidity: "Low",
  },
];

const generateMockPortfolio = (strategies: Strategy[]): Portfolio => ({
  id: `p-${strategies[0].id}`,
  items: [
    { strategyId: strategies[0].id, weight: 0.6 },
    { strategyId: strategies[1].id, weight: 0.4 },
  ],
  metrics: { 
    irr: (strategies[0].irr * 0.6) + (strategies[1].irr * 0.4), 
    npv: (strategies[0].npv * 0.6) + (strategies[1].npv * 0.4), 
    risk: (strategies[0].risk * 0.6) + (strategies[1].risk * 0.4) 
  },
  constraints: { maxDuration: 48, maxRisk: 80 },
});

const generateMockExplain = (seed: number): Explainability => ({
  trace: [
    {
      id: `t1-${seed}`,
      name: "现金流预测 (Cashflow Projection)",
      inputs: { principal: 5000000 + (seed * 10000), default_rate: `${2.0 + (seed % 4)}%` },
      output: `$${10 + (seed % 10)}.5M / 年`,
      children: [
        {
          id: `t1-1-${seed}`,
          name: "行业调整系数",
          inputs: { industry: seed % 2 === 0 ? "Real Estate" : "Manufacturing" },
          output: `${0.8 + ((seed % 4) / 10)}x`,
        },
      ],
    },
    {
      id: `t2-${seed}`,
      name: "估值核心计算 (DCF Engine)",
      inputs: { discount_rate: `${6.0 + (seed % 6)}%`, recovery_rate: `${40 + (seed % 40)}%` },
      output: `NPV = $${2.0 + (seed % 3)}.${seed % 99}M`,
      note: seed % 2 === 0 ? "由于法律状态，回收率已下调" : "资产抵押物充足，上调置信度",
    },
  ],
  lineage: [
    {
      field: "principal",
      source: "Core_Banking_API",
      time: "2026-05-04 10:00:00",
      confidence: 0.99,
    },
    {
      field: "debtor_rating",
      source: "Risk_Management_Sys",
      time: "2026-05-03 14:30:00",
      confidence: 0.85,
    },
  ],
  assumptions: {
    宏观经济: seed % 2 === 0 ? "平稳偏乐观 (GDP Growth 4.5%)" : "震荡下行预期",
    政策监管: "无重大变动",
    抵押物价值: `折价 ${10 + (seed % 20)}% 出售`,
  },
  recommendationReason: [
    "IRR 表现最佳且风险在可控范围内",
    `重组周期 (${12 + (seed % 24)}个月) 符合产品要求`,
    "预测现金流能最大化抵御行业下行风险",
  ],
});

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  params: generateMockParams(0),
  strategies: generateMockStrategies(0),
  portfolio: generateMockPortfolio(generateMockStrategies(0)),
  explain: generateMockExplain(0),
  loading: false,
  selectedStrategyId: generateMockStrategies(0)[0].id,

  loadAssetData: (assetId: string) => {
    set({ loading: true });
    // Use assetId string length + char code as a simple seed
    const seed = assetId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    
    setTimeout(() => {
      const strategies = generateMockStrategies(seed);
      set({
        loading: false,
        params: generateMockParams(seed),
        strategies: strategies,
        portfolio: generateMockPortfolio(strategies),
        explain: generateMockExplain(seed),
        selectedStrategyId: strategies[0].id,
      });
    }, 400); // Simulate network latency
  },

  setGlobalParam: (id, value) => {
    set((state) => ({
      params: {
        ...state.params,
        global: state.params.global.map((p) =>
          p.id === id ? { ...p, value } : p,
        ),
      },
    }));
    get().recalculate();
  },
  setAssetTypeParam: (id, value) => {
    set((state) => ({
      params: {
        ...state.params,
        assetType: state.params.assetType.map((p) =>
          p.id === id ? { ...p, value } : p,
        ),
      },
    }));
    get().recalculate();
  },
  setAssetParam: (id, value) => {
    set((state) => ({
      params: {
        ...state.params,
        asset: state.params.asset.map((p) =>
          p.id === id ? { ...p, value } : p,
        ),
      },
    }));
    get().recalculate();
  },
  setPortfolioWeight: (strategyId, weight) => {
    set((state) => {
      if (!state.portfolio) return state;
      const items = state.portfolio.items.map((item) =>
        item.strategyId === strategyId ? { ...item, weight } : item,
      );
      // Auto-normalize weights (for a real app, this would be more complex)
      return {
        portfolio: {
          ...state.portfolio,
          items,
        },
      };
    });
  },
  optimizePortfolio: () => {
    // Mock optimization
    set({ loading: true });
    setTimeout(() => {
      set((state) => ({
        loading: false,
        portfolio: {
          ...state.portfolio!,
          items: [
            { strategyId: "s1", weight: 0.7 },
            { strategyId: "s2", weight: 0.3 },
          ],
          metrics: { irr: 11.21, npv: 2255000, risk: 56 },
        },
      }));
    }, 800);
  },
  setSelectedStrategy: (id) => set({ selectedStrategyId: id }),
  recalculate: () => {
    // Mock recalculation
    set({ loading: true });
    setTimeout(() => {
      set({ loading: false });
    }, 500);
  },
}));
