import type { MicahOptions } from "@/types/avatar";
import AvatarTabProvider from "./AvatarTabProvider";
import { useState } from "react";
import AvatarViewer from "./AvatarViewer";
import AvatarContext from "./AvatarContext";



const AvatarProvider = () => {
  const [avatarOptions, setAvatarOptions] = useState<MicahOptions>({});

  const changeAvatarOption = (part: keyof MicahOptions, option: string) => {
    setAvatarOptions((prev) => ({ ...prev, [part]: [option] }));
  };

  const avatarContextvalue = { avatarOptions, changeAvatarOption };


  return (
    <AvatarContext value={avatarContextvalue}>
      <div className="w-full space-y-5">
        <AvatarViewer />
        <AvatarTabProvider />
      </div>
    </AvatarContext>
  );
};

export default AvatarProvider;
