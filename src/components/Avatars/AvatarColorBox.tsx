import type { MicahOptions } from "@/types/avatar";
import { useContext } from "react";
import AvatarContext from "./AvatarContext";

const AvatarColorBox = ({
  color,
  part,
}: {
  color: string;
  part: keyof MicahOptions;
}) => {
  const context = useContext(AvatarContext);

  const handleClick = () => {
    if (context && context.changeAvatarOption)
      context.changeAvatarOption(part, color);
  };

  return (
    <button
      className="w-10 h-10 cursor-pointer p-1.5 rounded-md border  shadow shadow-gray-500"
      onClick={handleClick}
      style={{
        backgroundColor:
          context &&
          context.avatarOptions &&
          context.avatarOptions[part] === color
            ? "#6f4dcc"
            : undefined,
      }}
    >
      <div
        className="w-full h-full rounded"
        style={{ backgroundColor: "#" + color }}
      ></div>
    </button>
  );
};

export default AvatarColorBox;
