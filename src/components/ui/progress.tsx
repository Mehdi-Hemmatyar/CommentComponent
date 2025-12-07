import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";

import { cn } from "@/lib/utils";

function Progress({
  className,
  value,
  icon,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root> & {
  icon?: React.ReactNode;
}) {
  return (
    <div className="w-full relative">
      {icon && (
        <span className=" absolute bottom-0 translate-y-2 -right-3 z-10 w-6 h-6">{icon}</span>
      )}

      <ProgressPrimitive.Root
        data-slot="progress"
        className={cn(
          "bg-fekrooneh-mutate/80 relative h-2 w-full overflow-hidden rounded-full",
          className
        )}
        {...props}
      >
        <ProgressPrimitive.Indicator
          data-slot="progress-indicator"
          className="bg-fekrooneh-secondary  h-full w-full flex-1 rounded-full transition-all"
          style={{ transform: `translateX(${100 - (value || 0)}%)` }}
        />
      </ProgressPrimitive.Root>
    </div>
  );
}

export { Progress };
