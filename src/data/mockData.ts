export type AssetStatus = "idle" | "loading" | "ready" | "error";
export type RiskLevel = "Low" | "Medium" | "High";

export interface Asset {
  id: string;
  name: string;
  type: string;
  status: AssetStatus;
  risk_level: RiskLevel;
  amount: number;
  irr: number;
  principal: number;
  cashflow_total: number;
  collateral_value: number;
  debtor_rating: string;
  legal_status: string;
  data_completeness: number; // 0-100
}

export const MOCK_ASSETS: Asset[] = [
  {
    id: "A-1001",
    name: "恒大商业地产",
    type: "房地产 REO",
    status: "ready",
    risk_level: "High",
    amount: 150000000,
    irr: 12.5,
    principal: 120000000,
    cashflow_total: 165000000,
    collateral_value: 90000000,
    debtor_rating: "CCC-",
    legal_status: "诉前",
    data_completeness: 85,
  },
  {
    id: "A-1002",
    name: "科技流供应链金融",
    type: "企业债务",
    status: "ready",
    risk_level: "Medium",
    amount: 45000000,
    irr: 8.2,
    principal: 45000000,
    cashflow_total: 48690000,
    collateral_value: 50000000,
    debtor_rating: "BB",
    legal_status: "履约中",
    data_completeness: 95,
  },
  {
    id: "A-1003",
    name: "海景物流枢纽",
    type: "基础设施",
    status: "loading",
    risk_level: "Low",
    amount: 210000000,
    irr: 6.5,
    principal: 200000000,
    cashflow_total: 213000000,
    collateral_value: 250000000,
    debtor_rating: "A-",
    legal_status: "履约中",
    data_completeness: 98,
  },
  {
    id: "A-1004",
    name: "日出零售不良资产",
    type: "NPL 组合",
    status: "error",
    risk_level: "High",
    amount: 18000000,
    irr: 15.0,
    principal: 10000000,
    cashflow_total: 11500000,
    collateral_value: 5000000,
    debtor_rating: "D",
    legal_status: "破产",
    data_completeness: 40,
  },
  {
    id: "A-1005",
    name: "绿色能源夹层",
    type: "结构化融资",
    status: "idle",
    risk_level: "Medium",
    amount: 85000000,
    irr: 9.8,
    principal: 80000000,
    cashflow_total: 87840000,
    collateral_value: 95000000,
    debtor_rating: "BBB+",
    legal_status: "履约中",
    data_completeness: 90,
  },
];

export interface Strategy {
  id: string;
  name: string;
  irr: number;
  npv: number;
  risk: number;
  duration: number;
  liquidity: number;
  capital_usage: number;
  recommended: boolean;
}

export const MOCK_STRATEGIES: Strategy[] = [
  {
    id: "S-1",
    name: "激进重组",
    irr: 18.5,
    npv: 24000000,
    risk: 85,
    duration: 24,
    liquidity: 30,
    capital_usage: 15000000,
    recommended: false,
  },
  {
    id: "S-2",
    name: "平衡退出",
    irr: 14.2,
    npv: 18500000,
    risk: 60,
    duration: 36,
    liquidity: 50,
    capital_usage: 8000000,
    recommended: true,
  },
  {
    id: "S-3",
    name: "加速清算",
    irr: 8.5,
    npv: 12000000,
    risk: 30,
    duration: 12,
    liquidity: 90,
    capital_usage: 2000000,
    recommended: false,
  },
];
