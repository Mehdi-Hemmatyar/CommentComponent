import { useAllPartVariations } from "@/hooks/useAvatar";
import type { AvatarHook } from "@/types/avatar";
import AvatarPartBox from "./AvatarPartBox";
import type { CSSProperties } from "react";

type AvatarPartPickerProps = {
  label: string;
  backgroundColor?: CSSProperties["backgroundColor"];
  scale? : number
} & AvatarHook;

const AvatarPartPicker = ({
  label,
  part,
  renderType,
  baseColor,
  color,
  flip,
  seed,
  backgroundColor = '#f9c9b6',
  scale = 1
}: AvatarPartPickerProps) => {
  const avatarParts = useAllPartVariations({
    part,
    seed: seed ?? label,
    baseColor,
    color,
    flip,
    renderType,
  });
  return (
    <div className="w-full flex flex-col gap-2 items-start justify-center">
      <p>{label}</p>
      <div className="w-full flex flex-wrap items-center justify-start gap-4">
        {avatarParts.map((item, idx) => {
          return (
            <AvatarPartBox
              key={idx + 1}
              backgroundColor={backgroundColor}
              option={item.option}
              part={item.part}
              svg={item.svg}
              scale={scale}
            />
          );
        })}
      </div>
    </div>
  );
};

export default AvatarPartPicker;
