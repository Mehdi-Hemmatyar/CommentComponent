import { useEffect, useRef, useState } from "react";
import type { CommentProps } from "./Comment";
import { Comment, CommentBody, CommentFooter, CommentHeader, CommentLikes, CommentStarDesc, CommentUserDetail, CommentUserImage } from "../CommentCom/Comment";
import { Separator } from "../ui/separator";
import TimePassedComponent from "../Time/TimePassedComponent";
// import Comment from "./Comment";

const CommentsList = ({ comments }: { comments: CommentProps[] }) => {
  const [visibleCount, setVisibleCount] = useState(4);
  const bottomRef = useRef<HTMLButtonElement>(null)

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + 4, comments.length));

    const bottom = bottomRef.current;
    if(bottom)
      bottom.scrollIntoView({ behavior: "smooth", block: "nearest" });
    // list.scrollTo({
    //   top: list.clientHeight,
    //   behavior: "smooth",
    // });
  };
  const visibleComments = comments.slice(0, visibleCount);

  useEffect(()=>{
     const bottom = bottomRef.current;
    if(bottom)
      bottom.scrollIntoView({ behavior: "smooth", block: "nearest" });
  },[visibleComments.length])


  return (
    <div
      className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 py-5 overflow-hidden"
    >
      {comments.length > 0
        ? visibleComments.map((item) => {
            return <Comment key={item.id}>
              <CommentHeader>
                <CommentUserDetail>
                  <CommentUserImage src={item.userImage ?? "/Sample_User_Icon.png"} />
                  {item.userName}
                </CommentUserDetail>
                <CommentStarDesc star={item.point} showText={false} showSvg size={'sm'}/>
              </CommentHeader>
              <CommentBody>
                {item.comment}
              </CommentBody>
              <Separator />
              <CommentFooter >
                <TimePassedComponent time={item.createdAt} />
                <CommentLikes {...item.likes} />
              </CommentFooter>
            </Comment>
          })
        : "هنوز نظری ثبت نشده است."}
        <div className={`col-span-full flex items-center justify-center overflow-hidden ${visibleCount === comments.length && 'h-0' }`}>
          <button
            onClick={handleShowMore}
            className="text-blue-500 hover:underline"
            ref={bottomRef}
          >
            نمایش بیشتر
          </button>
        </div>
    </div>
  );
};

export default CommentsList;
