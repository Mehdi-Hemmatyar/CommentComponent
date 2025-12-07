import type { MomentInput } from "jalali-moment";
import TimePassedComponent from "../Time/TimePassedComponent";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Separator } from "../ui/separator";
import CommentLikes, { type CommentLikesProps } from "./CommentLikes";
import CommentStarDesc from "./CommentStarDesc";
// import defaultPic from

export type CommentProps = {
  id: string;
  userName: string;
  userImage?: string;
  point: number;
  comment: string;
  createdAt: MomentInput;
  likes: CommentLikesProps;
};

const Comment = ({
  comment,
  createdAt,
  likes,
  point,
  userImage,
  userName,
}: CommentProps) => {
  const likeChange = (isLike: boolean) => {
    console.log(userName + " liked this Comment? ", isLike);
  };
  return (
    <Card>
      <CardHeader className="w-full flex items-center justify-between">
        <div className="flex items-center justify-center gap-2 text-sm">
          <img
            src={userImage ?? "/Sample_User_Icon.png"}
            className="w-6 h-6 rounded-full border"
          />
          <p>{userName}</p>
        </div>
        <CommentStarDesc star={point} size="sm" />
      </CardHeader>
      <CardContent className=" flex-1 flex flex-col gap-4">
        <p>{comment}</p>
        <Separator />
        <div className="w-full flex items-center justify-between gap-3 mt-auto">
          <TimePassedComponent time={createdAt} />
          <CommentLikes {...likes} onLikeChange={likeChange} />
        </div>
      </CardContent>
    </Card>
  );
};

export default Comment;
