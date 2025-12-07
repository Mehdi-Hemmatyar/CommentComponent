import { cva, type VariantProps } from "class-variance-authority";
import SpiralEyesSvg from "../Icons/spiral-eyes.svg?react";
import HeartEyeSvg from "../Icons/heart-eyes.svg?react";
import NeutralFaceSvg from "../Icons/neutral-face.svg?react";


type CommentStarDescProps = {
  star : number,
  showText? : boolean
}
const sizeVariants = cva("", {
  variants: {
    size: {
      sm: "w-6 h-6",
      md: "w-8 h-8",
      lg: "w-10 h-10"
    }
  },
  defaultVariants: {
    size: "md"
  }
});

const CommentStarDesc = ({ star , showText, size = "md" }: CommentStarDescProps & VariantProps<typeof sizeVariants >) => {
  const sizeClass = sizeVariants({ size });
  const renderStarSvg = (star: number) => {
    switch (star) {
      case 1:
      case 2:
        return [<SpiralEyesSvg className={sizeClass} />, "ضعیف"];

      case 3:
        return [<NeutralFaceSvg className={sizeClass} />, "معمولی"];

      case 4:
      case 5:
        return [<HeartEyeSvg className={sizeClass} />, "عالی"];

      default:
        return [];
    }
  };
  const [svg, text] = renderStarSvg(star);
  return (
    <div className="flex items-center justify-start gap-2 text-xs min-h-8" >
      {svg}
      {showText && text}
    </div>
  );
};

export default CommentStarDesc;
