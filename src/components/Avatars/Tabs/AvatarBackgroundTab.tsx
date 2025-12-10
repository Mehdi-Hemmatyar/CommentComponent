import React from "react";
import AvatarColorPicker from "../AvatarColorPicker";
import { testColors } from "../AvatarTabProvider";

export const AvatarBackgroundTab = () => {
  return (
    <div className=" p-3 space-y-5">
      <AvatarColorPicker
        colors={testColors}
        label="رنگ پس زمینه"
        part="backgroundColor"
      />
    </div>
  );
};
