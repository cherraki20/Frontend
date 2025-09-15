import * as React from "react";
import * as RechartsPrimitive from "recharts";
import { cn } from "@/lib/utils"; // بدّل المسار إلا ما مهيّاش @

// THEME selectors: light = document, dark = .dark
const THEMES = { light: "", dark: ".dark" };

// ========================
// Chart context + helpers
// ========================
const ChartContext = React.createContext(null);

function useChart() {
  const context = React.useContext(ChartContext);
  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />");
  }
  return context;
}

/**
 * config example:
 * {
 *   sales: { label: "Sales", color: "#6366f1", icon: SomeIcon },
 *   views: { label: "Views", theme: { light: "#22c55e", dark: "#16a34a" } },
 * }
 */
function ChartStyle({ id, config }) {
  const colorEntries = Object.entries(config || {}).filter(
    ([, v]) => v?.color || v?.theme
  );
  if (!colorEntries.length) return null;

  const css = Object.entries(THEMES)
    .map(([theme, prefix]) => {
      const lines = colorEntries
        .map(([key, item]) => {
          const color =
            item?.theme?.[theme] ?? item?.color ?? null;
          return color ? `  --color-${key}: ${color};` : null;
        })
        .filter(Boolean)
        .join("\n");
      if (!lines) return "";
      return `${prefix} [data-chart="${id}"] {\n${lines}\n}`;
    })
    .filter(Boolean)
    .join("\n");

  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}

// ================
// Main container
// ================
const ChartContainer = React.forwardRef(function ChartContainer(
  { id, className, children, config = {}, ...props },
  ref
) {
  const uniqueId = React.useId();
  const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`;

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-chart={chartId}
        ref={ref}
        className={cn(
          "flex aspect-video justify-center text-xs",
          // بعض تحسينات للـ Recharts عبر CSS vars/classes
          "[&_.recharts-layer]:outline-none [&_.recharts-surface]:outline-none [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted",
          "[&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-sector[stroke='#fff']]:stroke-transparent",
          "[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50",
          className
        )}
        {...props}
      >
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer>{children}</RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
});
ChartContainer.displayName = "ChartContainer";

// ==============
// Tooltip (UI)
// ==============
const ChartTooltip = RechartsPrimitive.Tooltip;

const ChartTooltipContent = React.forwardRef(function ChartTooltipContent(
  {
    className,
    active,
    payload,
    label,
    hideLabel = false,
    hideIndicator = false,
    indicator = "dot", // "dot" | "line" | "dashed"
    labelFormatter,
    labelClassName,
    formatter, // (value, name, item, index, rawPayload) => ReactNode
    nameKey,
    labelKey,
    color,
    ...divProps
  },
  ref
) {
  const { config } = useChart();

  const tooltipLabel = React.useMemo(() => {
    if (hideLabel || !payload?.length) return null;

    const [item] = payload;
    const key = `${labelKey || item?.dataKey || item?.name || "value"}`;
    const itemConfig = getPayloadConfigFromPayload(config, item, key);
    const defaultLabel =
      !labelKey && typeof label === "string" ? label : itemConfig?.label;

    if (labelFormatter) {
      return (
        <div className={cn("font-medium", labelClassName)}>
          {labelFormatter(defaultLabel, payload)}
        </div>
      );
    }
    return defaultLabel ? (
      <div className={cn("font-medium", labelClassName)}>{defaultLabel}</div>
    ) : null;
  }, [label, labelFormatter, payload, hideLabel, labelClassName, config, labelKey]);

  if (!active || !payload?.length) return null;

  const nestLabel = payload.length === 1 && indicator !== "dot";

  return (
    <div
      ref={ref}
      className={cn(
        "grid min-w-[8rem] items-start gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl",
        className
      )}
      {...divProps}
    >
      {!nestLabel ? tooltipLabel : null}
      <div className="grid gap-1.5">
        {payload.map((item, index) => {
          const key = `${nameKey || item?.name || item?.dataKey || "value"}`;
          const itemConfig = getPayloadConfigFromPayload(config, item, key);
          const indicatorColor =
            color ?? item?.payload?.fill ?? item?.color ?? "currentColor";

          return (
            <div
              key={`${item?.dataKey ?? index}`}
              className={cn(
                "flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-muted-foreground",
                indicator === "dot" && "items-center"
              )}
            >
              {formatter && item?.value !== undefined && item?.name ? (
                formatter(item.value, item.name, item, index, item.payload)
              ) : (
                <>
                  {!hideIndicator && (
                    <div
                      className={cn(
                        "shrink-0 rounded-[2px] border-[--color-border] bg-[--color-bg]",
                        {
                          "h-2.5 w-2.5": indicator === "dot",
                          "w-1 h-2.5": indicator === "line",
                          "w-0 h-2.5 border-[1.5px] border-dashed bg-transparent":
                            indicator === "dashed",
                          "my-0.5": nestLabel && indicator === "dashed",
                        }
                      )}
                      style={{
                        "--color-bg": indicatorColor,
                        "--color-border": indicatorColor,
                      }}
                    />
                  )}
                  <div
                    className={cn(
                      "flex flex-1 justify-between leading-none",
                      nestLabel ? "items-end" : "items-center"
                    )}
                  >
                    <div className="grid gap-1.5">
                      {nestLabel ? tooltipLabel : null}
                      <span className="text-muted-foreground">
                        {itemConfig?.label || item?.name}
                      </span>
                    </div>
                    {item?.value !== undefined && (
                      <span className="font-mono font-medium tabular-nums text-foreground">
                        {Number(item.value).toLocaleString()}
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
});
ChartTooltipContent.displayName = "ChartTooltip";

// ============
// Legend (UI)
// ============
const ChartLegend = RechartsPrimitive.Legend;

const ChartLegendContent = React.forwardRef(function ChartLegendContent(
  { className, hideIcon = false, payload, verticalAlign = "bottom", nameKey, ...divProps },
  ref
) {
  const { config } = useChart();
  if (!payload?.length) return null;

  return (
    <div
      ref={ref}
      className={cn(
        "flex items-center justify-center gap-4",
        verticalAlign === "top" ? "pb-3" : "pt-3",
        className
      )}
      {...divProps}
    >
      {payload.map((item) => {
        const key = `${nameKey || item?.dataKey || "value"}`;
        const itemConfig = getPayloadConfigFromPayload(config, item, key);
        const bg = item?.color ?? item?.payload?.fill ?? "currentColor";

        return (
          <div
            key={`${item?.value ?? key}`}
            className="flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3 [&>svg]:text-muted-foreground"
          >
            {itemConfig?.icon && !hideIcon ? (
              <itemConfig.icon />
            ) : (
              <div
                className="h-2 w-2 shrink-0 rounded-[2px]"
                style={{ backgroundColor: bg }}
              />
            )}
            <span>{itemConfig?.label ?? item?.value ?? key}</span>
          </div>
        );
      })}
    </div>
  );
});
ChartLegendContent.displayName = "ChartLegend";

// =====================
// Internal tiny helper
// =====================
function getPayloadConfigFromPayload(config, item, fallbackKey) {
  if (!config || typeof item !== "object" || item === null) return undefined;
  const payload = item.payload && typeof item.payload === "object" ? item.payload : undefined;

  // prefer explicit keys in payload or payload.payload
  const tryKeys = [
    fallbackKey,
    item?.dataKey,
    item?.name,
    ...(payload ? Object.keys(payload) : []),
  ].filter(Boolean);

  for (const k of tryKeys) {
    if (k in (config || {})) return config[k];
  }
  return undefined;
}

export {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
};
