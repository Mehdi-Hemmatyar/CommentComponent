import type { MicahOptions } from "@/types/avatar";
import AvatarColorBox from "./AvatarColorBox";

type AvatarColorPickerProps = {
  label: string;
  colors: string[];
  part: keyof MicahOptions;
};

const AvatarColorPicker = ({ label, colors, part }: AvatarColorPickerProps) => {
  return (
    <div className="w-full flex flex-col gap-2 items-start justify-center">
      <p>{label}</p>
      <div className="w-full flex flex-wrap items-center justify-start gap-4">
        {colors.map((item, idx) => {
          return <AvatarColorBox key={idx + 1} color={item} part={part} />;
        })}
      </div>
    </div>
  );
};

export default AvatarColorPicker;
