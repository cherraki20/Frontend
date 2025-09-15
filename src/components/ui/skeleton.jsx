import * as React from "react";
import { cn } from "@/lib/utils"; // change to a relative path if you don't use "@"

function Skeleton({ className, ...props }) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  );
}

export { Skeleton };
