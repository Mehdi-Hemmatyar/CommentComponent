import * as React from "react";
import { Card, CardContent, CardHeader } from "../ui/card";
import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import SpiralEyesSvg from "../Icons/spiral-eyes.svg?react";
import HeartEyeSvg from "../Icons/heart-eyes.svg?react";
import NeutralFaceSvg from "../Icons/neutral-face.svg?react";
import LikeSvg from "../Icons/like-fill.svg?react";
import DislikeSvg from "../Icons/dislike.svg?react";

const Comment = ({ className, ...props }: React.ComponentProps<"div">) => {
  return (
    <Card data-slot="comment" className={cn("gap-4", className)} {...props} />
  );
};

const CommentHeader = ({
  className,
  ...props
}: React.ComponentProps<"div">) => {
  return (
    <CardHeader
      className={cn("w-full flex items-center justify-between", className)}
      data-slot="comment-header"
      {...props}
    />
  );
};

const CommentUserDetail = ({
  className,
  asChild,
  ...props
}: React.ComponentProps<"div"> & { asChild?: boolean }) => {
  const Comp = asChild ? Slot : "div";
  return (
    <Comp
      className={cn(
        "flex items-center justify-center gap-2 text-sm",
        className
      )}
      data-slot="comment-user"
      {...props}
    />
  );
};

const commentUserImageVariants = cva("rounded-full border", {
  variants: {
    size: {
      sm: "w-6 h-6",
      md: "w-8 h-8",
      lg: "w-10 h-10",
    },
  },
  defaultVariants: {
    size: "sm",
  },
});

const CommentUserImage = ({
  className,
  src,
  size,
  ...props
}: React.ComponentProps<"img"> &
  VariantProps<typeof commentUserImageVariants>) => {
  return (
    <img
      data-slot="comment-user-image"
      src={src}
      className={cn(commentUserImageVariants({ size, className }))}
      {...props}
    />
  );
};

const commentStarVariants = cva("", {
  variants: {
    size: {
      sm: "w-6 h-6",
      md: "w-8 h-8",
      lg: "w-10 h-10",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

type CommentStarDescProps = {
  star: number;
  showText?: boolean;
  showSvg: boolean;
};

const CommentStarDesc = ({
  star,
  showText,
  showSvg = true,
  size = "md",
  className,
  ...props
}: CommentStarDescProps &
  React.ComponentProps<"div"> &
  VariantProps<typeof commentStarVariants>) => {

  const renderStarSvg = (star: number) => {
    switch (star) {
      case 1:
      case 2:
        return [
          <SpiralEyesSvg className={commentStarVariants({ size })} />,
          "ضعیف",
        ];

      case 3:
        return [
          <NeutralFaceSvg className={commentStarVariants({ size })} />,
          "معمولی",
        ];

      case 4:
      case 5:
        return [
          <HeartEyeSvg className={commentStarVariants({ size })} />,
          "عالی",
        ];

      default:
        return [];
    }
  };

  const [svg, text] = renderStarSvg(star);

  return (
    <div
      data-slot="comment-star-desc"
      className={cn(
        "flex items-center justify-start gap-2 text-xs min-h-8",
        className
      )}
      {...props}
    >
      {showSvg && svg}
      {showText && text}
    </div>
  );
};

const CommentBody = ({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) => {
  return (
    <CardContent
      className={cn("flex-1 flex flex-col gap-4", className)}
      data-slot="comment-body"
      {...props}
    >
      <p>{children}</p>
    </CardContent>
  );
};

const CommentFooter = ({
  className,
  ...props
}: React.ComponentProps<"div">) => {
  return (
    <div
      className={cn(
        "w-full flex items-center justify-between gap-3 mt-auto px-6",
        className
      )}
      data-slot="comment-footer"
      {...props}
    />
  );
};

type userEmo = "like" | "dislike" | "unknown";
type CommentLikesProps = {
  likeCount?: number;
  dislikeCount?: number;
  userEmo?: userEmo;
};

const CommentLikes = ({
  dislikeCount,
  likeCount,
  userEmo = "unknown",
  onLikeChange,
}: CommentLikesProps & { onLikeChange?: (userEmo: userEmo) => void }) => {
  const handleLikeChange = React.useCallback(
    (emo: userEmo) => {
      if (onLikeChange) {
        switch (emo) {
          case "like":
            if (userEmo === "like") {
              onLikeChange("unknown");
              break;
            }
            onLikeChange(emo);
            break;
          case "dislike":
            if (userEmo === "dislike") {
              onLikeChange("unknown");
              break;
            }
            onLikeChange(emo);
            break;
          default:
            break;
        }
      }
    },
    [onLikeChange]
  );

  return (
    <div className="flex items-center justify-center gap-3 ">
      <button className="flex flex-col items-center justify-center gap-2 text-xs cursor-pointer ">
        <LikeSvg
          className={
            userEmo === "like"
              ? "[&_g>path]:fill-fekrooneh-primary"
              : "[&_g>path]:fill-[#B9B9B9]"
          }
          onClick={() => handleLikeChange("like")}
        />
        {likeCount}
      </button>
      <button className="flex flex-col items-center justify-center gap-2 text-xs cursor-pointer">
        <DislikeSvg
          className={
            userEmo === "dislike" ? "[&_g>path]:fill-fekrooneh-primary" : ""
          }
          onClick={() => handleLikeChange("dislike")}
        />
        {dislikeCount}
      </button>
    </div>
  );
};

export {
  Comment,
  CommentHeader,
  CommentBody,
  CommentFooter,
  CommentLikes,
  CommentUserDetail,
  CommentUserImage,
  CommentStarDesc,
};
