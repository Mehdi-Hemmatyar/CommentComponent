import { useState, useEffect } from "react";
import { createAvatar } from "@dicebear/core";
import { micah } from "@dicebear/collection";
import type {
  AvatarHook,
  AvatarHookResponse,
  MicahOptions,
  AvatarPartOption,
  AvatarPart,
} from "@/types/avatar";
import { centerAvatarPart, removeAvatarNeck } from "@/lib/avatarHelper";

export function useAllPartVariations({
  part,
  seed,
  color = "5c2f15",
  flip = false,
  baseColor = "f9c9b6",
  renderType = "part",
}: AvatarHook): AvatarHookResponse[] {
  const [svgs, setSvgs] = useState<AvatarHookResponse[]>([]);

  useEffect(() => {
    const partSchema = (micah.schema.properties as any)[part];
    const options: AvatarPartOption<typeof part>[] = [
      ...((partSchema?.items?.enum as AvatarPartOption<typeof part>[]) || []),
    ];

    if (["facialHair", "earrings", "glasses"].includes(part)) {
      options.push("" as AvatarPartOption<typeof part>);
    }

    const generatedSvgs: AvatarHookResponse[] = [];

    options.forEach((option) => {
      const avatarOptions: MicahOptions = {
        seed: seed ?? "Avatar Seed",
        eyes: [],
        eyebrows: [],
        hair: [],
        ears: [],
        glasses: [],
        earrings: [],
        nose: [],
        mouth: [],
        shirt: [],
        base: [],
        facialHair: [],
        flip : renderType !== 'part' && flip,
        baseColor: [baseColor],
        clip: false,
        randomizeIds: true,
      };

      switch (part) {
        case "earrings":
          avatarOptions.ears = ["attached"];
          avatarOptions.earringsProbability = 100;
          avatarOptions.earringColor = [color];
          break;
        case "glasses":
          avatarOptions.eyes = ["eyes"];
          avatarOptions.glassesProbability = 100;
          avatarOptions.glassesColor = [color];
          break;

        case "hair":
          avatarOptions.hairColor = [color];
          avatarOptions.hairProbability = 100;
          break;

        case "facialHair":
          avatarOptions.facialHairColor = [color];
          avatarOptions.facialHairProbability = 100;
          avatarOptions.mouth = ["laughing"];
          break;

        case "shirt":
          avatarOptions.shirtColor = [color];
          break;

        default:
          break;
      }

      (avatarOptions as Record<AvatarPart, string[]>)[part] = [option];
      // console.log(avatarOptions , part);

      //set Avatar Base if Needed
      if (renderType !== "part") {
        avatarOptions.base = ["standard"];
        // console.log(123);
      }

      const avatarSvg = createAvatar(micah, avatarOptions).toString();
      let finalSvg: string = "";

      switch (renderType) {
        case "full":
          finalSvg = avatarSvg;
          break;
        case "neckLess":
          finalSvg = removeAvatarNeck(avatarSvg);
          break;

        case "part":
          finalSvg = centerAvatarPart(avatarSvg, part  , flip);
          break;

        default:
          break;
      }
      generatedSvgs.push({ svg: finalSvg, part, option });
    });

    setSvgs(generatedSvgs);
  }, [part, seed]);

  return svgs;
}
