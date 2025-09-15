import * as React from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import { cn } from "@/lib/utils";
import { toggleVariants } from "@/components/ui/toggle";

// Share variant/size from the group to its items
const ToggleGroupContext = React.createContext({
  variant: undefined,
  size: undefined,
});

const ToggleGroup = React.forwardRef(function ToggleGroup(
  { className, variant, size, children, ...props },
  ref
) {
  return (
    <ToggleGroupPrimitive.Root
      ref={ref}
      className={cn("flex items-center justify-center gap-1", className)}
      {...props}
    >
      <ToggleGroupContext.Provider value={{ variant, size }}>
        {children}
      </ToggleGroupContext.Provider>
    </ToggleGroupPrimitive.Root>
  );
});
ToggleGroup.displayName =
  ToggleGroupPrimitive.Root.displayName || "ToggleGroup";

const ToggleGroupItem = React.forwardRef(function ToggleGroupItem(
  { className, children, variant, size, ...props },
  ref
) {
  const ctx = React.useContext(ToggleGroupContext);

  const resolvedVariant = variant ?? ctx.variant;
  const resolvedSize = size ?? ctx.size;

  return (
    <ToggleGroupPrimitive.Item
      ref={ref}
      className={cn(
        toggleVariants({ variant: resolvedVariant, size: resolvedSize }),
        className
      )}
      {...props}
    >
      {children}
    </ToggleGroupPrimitive.Item>
  );
});
ToggleGroupItem.displayName =
  ToggleGroupPrimitive.Item.displayName || "ToggleGroupItem";

export { ToggleGroup, ToggleGroupItem };
