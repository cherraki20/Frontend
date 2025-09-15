import * as React from "react";
import { useTheme } from "next-themes";
import { Toaster as SonnerToaster, toast } from "sonner";

const Toaster = (props) => {
  const { resolvedTheme, theme } = useTheme();
  const mode = resolvedTheme || theme || "system"; // "light" | "dark" | "system"

  return (
    <SonnerToaster
      theme={mode}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast: "border bg-background text-foreground",
          title: "font-medium",
          description: "text-muted-foreground",
          actionButton: "bg-primary text-primary-foreground",
          cancelButton: "bg-muted text-muted-foreground",
        },
      }}
      {...props}
    />
  );
};

export { Toaster, toast };
