import { cn } from "@/lib/utils";
import moment, { type MomentInput } from "jalali-moment";
import * as React from "react";

const TimePassedComponent = ({
  time,
  className,
  ...props
}: React.ComponentProps<"p"> & { time: MomentInput }) => {
  const now = moment();
  const target = moment(time);
  const diffDays = now.diff(target, "days");

  const displayTime =
    diffDays <= 3
      ? target.locale("fa").fromNow()
      : diffDays <= 7
      ? target.locale("fa").format("dddd HH:mm")
      : target.locale("fa").format("dddd MM/DD");

  return (
    <p className={cn("text-sm", className)} {...props} data-slot="time-passed">
      {displayTime}
    </p>
  );
};

export default TimePassedComponent;
