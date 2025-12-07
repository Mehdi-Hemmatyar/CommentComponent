import LikeSvg from "../Icons/like-fill.svg?react";
import DislikeSvg from "../Icons/dislike.svg?react";
import { useCallback } from "react";

export type CommentLikesProps = {
  likeCount?: number;
  dislikeCount?: number;
  userEmo?: "like" | "dislike" | "unknown";
};

const CommentLikes = ({
  dislikeCount,
  likeCount,
  userEmo = "unknown",
  onLikeChange,
}: CommentLikesProps & {onLikeChange : (isLike: boolean) => void}) => {

  const handleLikeChange = useCallback((isLike : boolean)=>{
    if(onLikeChange){
      onLikeChange(isLike)
    }
  },[onLikeChange])


  return (
    <div className="flex items-center justify-center gap-3 ">
      <button className="flex flex-col items-center justify-center gap-2 text-xs cursor-pointer ">
        <LikeSvg
          className={
            userEmo === "like"
              ? "[&_g>path]:fill-fekrooneh-primary"
              : "[&_g>path]:fill-[#B9B9B9]"
          }
          onClick={()=>handleLikeChange(true)}
        />
        {likeCount}
      </button>
      <button className="flex flex-col items-center justify-center gap-2 text-xs cursor-pointer">
        <DislikeSvg
          className={
            userEmo === "dislike" ? "[&_g>path]:fill-fekrooneh-primary" : ""
          }
          onClick={()=>handleLikeChange(false)}
        />
        {dislikeCount}
      </button>
    </div>
  );
};

export default CommentLikes;
