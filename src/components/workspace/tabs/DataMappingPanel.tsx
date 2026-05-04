import React, { useState } from 'react';
import { Database, ArrowRight, FileJson, CheckCircle2, AlertTriangle, Workflow } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

export function DataMappingPanel() {
  const [selectedRule, setSelectedRule] = useState<number>(0);

  const rules = [
    { sourceField: 'invoice_amt', targetField: 'principal', transform: 'value * 1.0', status: 'success', confidence: '100%' },
    { sourceField: 'due_date_str', targetField: 'maturity_date', transform: 'parseDate(value, "yyyy-MM-dd")', status: 'success', confidence: '100%' },
    { sourceField: 'debtor_rating_raw', targetField: 'debtor.rating', transform: 'mapRating(value)', status: 'warning', confidence: '78%' },
    { sourceField: 'collateral_estimated_val', targetField: 'collateral.value', transform: 'value * 0.8', status: 'success', confidence: '95%' },
  ];

  return (
    <div className="flex flex-col h-full bg-card rounded-2xl shadow-sm border border-border/40 overflow-hidden">
      <div className="px-6 py-4 border-b border-border/40 bg-muted/10 flex justify-between items-center shrink-0">
        <h3 className="text-sm font-semibold flex items-center gap-2">
          <Workflow className="w-4 h-4 text-primary" /> 数据映射规则引擎 (Data Mapping)
        </h3>
        <Badge variant="outline" className="font-mono text-xs bg-card shadow-sm">
          目标模型: Standard_Asset_v3
        </Badge>
      </div>

      <div className="flex-1 flex overflow-hidden">
         {/* Left Side: Rule List */}
         <div className="w-1/2 border-r border-border/40 flex flex-col">
            <div className="p-4 border-b border-border/40 shrink-0 bg-muted/5 flex items-center justify-between">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">客户系统字段</span>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">标准模型</span>
            </div>
            <ScrollArea className="flex-1">
               <div className="p-2 space-y-2">
                 {rules.map((rule, idx) => (
                    <div 
                      key={idx}
                      onClick={() => setSelectedRule(idx)}
                      className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between transition-colors ${selectedRule === idx ? 'border-primary bg-primary/5' : 'border-border/40 hover:bg-muted/30'}`}
                    >
                      <div className="flex flex-col gap-1 w-[40%]">
                        <span className="font-mono text-xs font-medium text-muted-foreground bg-muted/50 px-1 py-0.5 rounded w-max">{rule.sourceField}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground/40" />
                      <div className="flex flex-col gap-1 w-[40%] items-end">
                        <span className="font-mono text-xs font-semibold text-primary">{rule.targetField}</span>
                        {rule.status === 'success' ? (
                           <span className="text-[10px] text-emerald-600 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> 映射成功</span>
                        ) : (
                           <span className="text-[10px] text-amber-600 flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> 需确认 ({rule.confidence})</span>
                        )}
                      </div>
                    </div>
                 ))}
               </div>
            </ScrollArea>
         </div>

         {/* Right Side: Rule Details */}
         <div className="w-1/2 flex flex-col bg-[#fafafa]">
           <div className="p-6 flex-1">
              <h4 className="text-sm font-semibold mb-6 flex items-center gap-2">
                <FileJson className="w-4 h-4" /> 转换规则详情
              </h4>
              <div className="bg-card border border-border/60 rounded-xl p-4 shadow-sm overflow-hidden mb-6">
                <div className="font-mono text-xs text-muted-foreground mb-2">Transform Function:</div>
                <div className="font-mono text-sm">
                   <span className="text-primary">function</span> <span className="text-blue-600">applyRule</span>(value) {'{\n'}
                   <div className="pl-4 py-2 bg-muted/20 my-2 rounded text-emerald-700 dark:text-emerald-400 font-semibold border-l-2 border-emerald-500">
                     return {rules[selectedRule].transform};
                   </div>
                   {'}'}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                 <span className="text-sm font-medium">字段置信度</span>
                 <div className="flex items-center gap-4">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                       <div className={`h-full ${rules[selectedRule].status === 'success' ? 'bg-primary' : 'bg-amber-500'}`} style={{ width: rules[selectedRule].confidence }}></div>
                    </div>
                    <span className="font-mono text-sm">{rules[selectedRule].confidence}</span>
                 </div>
                 {rules[selectedRule].status !== 'success' && (
                   <p className="text-xs text-muted-foreground mt-2 bg-amber-500/10 p-3 rounded-lg border border-amber-500/20">
                     模型在提取客户非结构化数据评级时信心不足，建议人工介入确认映射逻辑。
                   </p>
                 )}
              </div>
           </div>
           
           <div className="p-4 border-t border-border/40 shrink-0 bg-card flex justify-end gap-3">
             <button className="px-4 py-2 rounded-xl text-sm font-medium bg-muted text-secondary-foreground hover:bg-muted/80 transition-colors">
               重置
             </button>
             <button className="px-4 py-2 rounded-xl text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm">
               保存并生效映射
             </button>
           </div>
         </div>
      </div>
    </div>
  );
}
