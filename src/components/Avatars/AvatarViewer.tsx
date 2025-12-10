import React, { useContext, useMemo } from "react";
import AvatarContext from "./AvatarContext";
import { createAvatar } from "@dicebear/core";
import { micah } from "@dicebear/collection";

const AvatarViewer = () => {
  const context = useContext(AvatarContext);

  const avatar = useMemo(() => {
    if (!context || !context.avatarOptions) {
      return null;
    }
    const { avatarOptions } = context;
    

    return createAvatar(micah, {
      ...avatarOptions,
      glassesProbability: avatarOptions.glasses ? 100 : 0,
      facialHairProbability: avatarOptions.facialHair ? 100 : 0,
      hairProbability: avatarOptions.hair ? 100 : 0,
      earringsProbability: avatarOptions.earrings ? 100 : 0,
    }).toDataUri();
  }, [context]);

  return (
    <div className="w-full flex items-center justify-center h-96 bg-[#2c2c2c] rounded-md">
      {avatar && <img src={avatar} alt="userAvatar" className="h-full" />}
    </div>
  );
};

export default AvatarViewer;
