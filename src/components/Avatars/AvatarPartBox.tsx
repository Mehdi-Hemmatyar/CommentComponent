import type { AvatarPart } from "@/types/avatar";
import { useContext, type CSSProperties } from "react";
import AvatarContext from "./AvatarContext";

type AvatarPartBoxProps = {
  svg: string;
  option: string;
  part: AvatarPart;
  backgroundColor: CSSProperties["backgroundColor"];
  scale? : number
};

const AvatarPartBox = ({
  svg,
  option,
  part,
  backgroundColor,
  scale 
}: AvatarPartBoxProps) => {

  const context = useContext(AvatarContext)

  const handleClick = ()=>{
    if(context && context.changeAvatarOption)
      context.changeAvatarOption(part , option)
  }

  return (
    <button onClick={handleClick} className="w-24 h-24 cursor-pointer flex items-center justify-center rounded-md border border-gray-500 shadow shadow-gray-500">
      <div
        className=" w-12 h-12 rounded "
        style={{ backgroundColor , transform :`scale(${scale})`}}
        dangerouslySetInnerHTML={{ __html: svg }}
      ></div>
    </button>
  );
};

export default AvatarPartBox;
