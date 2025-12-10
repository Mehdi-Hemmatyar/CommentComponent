
export type AvatarPart =
  | "mouth"
  | "nose"
  | "eyes"
  | "glasses"
  | "hair"
  | "eyebrows"
  | "ears"
  | "facialHair"
  | "shirt"
  | "base"
  | "earrings";

export type BaseOptions = "standard";
export type EarringsOptions = "hoop" | "stud" ;
export type EarsOptions = "attached" | "detached";
export type EyebrowsOptions = "up" | "down" | "eyelashesUp" | "eyelashesDown";
export type EyesOptions = "eyes" | "round" | "eyesShadow" | "smiling" | "smilingShadow";
export type FacialHairOptions = "beard" | "scruff";
export type GlassesOptions = "round" | "square";
export type HairOptions = "fonze" | "mrT" | "dougFunny" | "mrClean" | "dannyPhantom" | "full" | "turban" | "pixie";
export type MouthOptions = "surprised" | "laughing" | "nervous" | "smile" | "sad" | "pucker" | "frown" | "smirk";
export type NoseOptions = "curve" | "pointed" | "tound";
export type ShirtOptions = "open" | "crew" | "collared";
export type BackgroundTypeOptions = 'solid' | 'gradientLinear'

export type AvatarPartOptionsMap = {
  base: BaseOptions;
  earrings: EarringsOptions;
  ears: EarsOptions;
  eyebrows: EyebrowsOptions;
  eyes: EyesOptions;
  facialHair: FacialHairOptions;
  glasses: GlassesOptions;
  hair: HairOptions;
  mouth: MouthOptions;
  nose: NoseOptions;
  shirt: ShirtOptions;
};

export type AvatarPartOption<T extends AvatarPart> = AvatarPartOptionsMap[T];

export interface AvatarPartBBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface AvatarHook {
  part: AvatarPart;
  seed?: string;
  color?: string;
  baseColor?: string;
  flip?: boolean;
  renderType?: "full" | "part" | "neckLess";
}

export interface AvatarHookResponse {
  svg: string;
  part: AvatarPart;
  option: string;
}


export interface MicahOptions {
  // Base / general
  seed?: string;
  flip?: boolean;
  rotate?: number;
  scale?: number;
  radius?: number;
  size?: number;

  backgroundColor?: string[];  // hex or "transparent", array
  backgroundType?: BackgroundTypeOptions[];   // as defined by style
  backgroundRotation?: [number, number];  // gradient rotation range

  translateX?: number;
  translateY?: number;

  clip?: boolean;
  randomizeIds?: boolean;

  // Parts — arrays of strings
  base?: BaseOptions[];
  eyes?: EyesOptions[];
  eyebrows?: EyebrowsOptions[];
  hair?: HairOptions[];
  ears?: EarsOptions[];
  glasses?: GlassesOptions[];
  earrings?: EarringsOptions[];
  nose?: NoseOptions[];
  mouth?: MouthOptions[];
  shirt?: ShirtOptions[];
  facialHair?: FacialHairOptions[];

  // Colors for parts / elements — arrays of strings (hex or transparent)
  baseColor?: string[];
  hairColor?: string[];
  eyesColor?: string[];
  eyebrowsColor?: string[];
  eyeShadowColor?: string[];
  glassesColor?: string[];
  earringColor?: string[];
  facialHairColor?: string[];
  mouthColor?: string[];
  shirtColor?: string[];

  // Probabilities (or style-specific numeric flags)
  hairProbability?: number;
  facialHairProbability?: number;
  glassesProbability?: number;
  earringsProbability?: number;
}
