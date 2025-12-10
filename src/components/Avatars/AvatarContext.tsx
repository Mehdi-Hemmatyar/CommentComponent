import type { MicahOptions } from "@/types/avatar";
import { createContext } from "react";

export type AvatarContextType = {
    avatarOptions : MicahOptions,
    changeAvatarOption? : (part: keyof MicahOptions, option: string)=>void
}

const AvatarContext = createContext<AvatarContextType | null>(null);

export default AvatarContext
