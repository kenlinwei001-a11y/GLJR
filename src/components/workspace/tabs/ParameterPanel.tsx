import React from "react";
import { useWorkspaceStore } from "../../../store/workspaceStore";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Database, Globe, Layers, Save, Tag } from "lucide-react";
import { Badge } from "@/components/ui/badge";

function ParamSlider({
  label,
  value,
  setValue,
  min,
  max,
  step,
  suffix,
}: {
  label: string;
  value: number;
  setValue: (val: number) => void;
  min: number;
  max: number;
  step: number;
  suffix: string;
}) {
  return (
    <div className="flex flex-col gap-3 py-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-foreground/80">{label}</span>
        <div className="flex items-center gap-1">
          <Input
            type="number"
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="w-16 h-7 text-xs text-right font-mono bg-background border-border/50 rounded-lg shadow-sm"
          />
          <span className="text-xs text-muted-foreground w-4">{suffix}</span>
        </div>
      </div>
      <Slider
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={(val) => setValue(val[0])}
        className="cursor-grab active:cursor-grabbing"
      />
    </div>
  );
}

export function ParameterPanel() {
  const { params, setGlobalParam, setAssetTypeParam, setAssetParam } =
    useWorkspaceStore();

  return (
    <div className="flex flex-col h-full bg-card rounded-2xl shadow-sm border border-border/40 overflow-y-auto">
      <div className="px-5 py-4 border-b border-border/40 bg-muted/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground/90">参数系统</h3>
        </div>
        <div className="flex items-center gap-2">
          <Badge
            variant="outline"
            className="text-[9px] font-mono shadow-sm bg-background"
          >
            v1.2.4
          </Badge>
          <button className="text-muted-foreground hover:text-primary transition-colors">
            <Save className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <Accordion
        type="multiple"
        defaultValue={["global", "asset_type", "asset"]}
        className="w-full"
      >
        <AccordionItem value="global" className="border-b-border/40">
          <AccordionTrigger className="px-5 py-3 hover:no-underline hover:bg-muted/30">
            <div className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs font-medium">全局参数 (Global)</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-5 pb-4 pt-1 flex flex-col gap-3">
            {params.global.map((p) => (
              <ParamSlider
                key={p.id}
                label={p.name}
                value={p.value}
                setValue={(v) => setGlobalParam(p.id, v)}
                min={p.min}
                max={p.max}
                step={p.step}
                suffix="%"
              />
            ))}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="asset_type" className="border-b-border/40">
          <AccordionTrigger className="px-5 py-3 hover:no-underline hover:bg-muted/30">
            <div className="flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs font-medium">
                资产类参数 (Asset Type)
              </span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-5 pb-4 pt-1 flex flex-col gap-3">
            {params.assetType.map((p) => (
              <ParamSlider
                key={p.id}
                label={p.name}
                value={p.value}
                setValue={(v) => setAssetTypeParam(p.id, v)}
                min={p.min}
                max={p.max}
                step={p.step}
                suffix="%"
              />
            ))}
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="asset" className="border-b-0">
          <AccordionTrigger className="px-5 py-3 hover:no-underline hover:bg-muted/30">
            <div className="flex items-center gap-2">
              <Tag className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs font-medium">标的参数 (Asset)</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-5 pb-4 pt-1 flex flex-col gap-3">
            {params.asset.map((p) => (
              <ParamSlider
                key={p.id}
                label={p.name}
                value={p.value}
                setValue={(v) => setAssetParam(p.id, v)}
                min={p.min}
                max={p.max}
                step={p.step}
                suffix="%"
              />
            ))}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
