import AnimatedNumbers from "react-animated-numbers";
import AddCommentDialog from "./AddCommentDialog";
import { Progress } from "../ui/progress";
import HeartEyeIcon from "../Icons/heart-eyes.svg?react";
import NeutralFace from "../Icons/neutral-face.svg?react";
import SpiralFace from "../Icons/spiral-eyes.svg?react";

export type CommentOverviewProps = {
  averagePoint: number;
  maxPoint?: number;
  topPointPercentage: number;
  mediumPointPercentage: number;
  lowPointPercentage: number;
  totalPoints: number;
};

const CommentOverview = ({
  averagePoint,
  maxPoint = 5,
  lowPointPercentage,
  mediumPointPercentage,
  topPointPercentage,
  totalPoints,
}: CommentOverviewProps) => {
  return (
    <div className="w-full flex items-center justify-start gap-5">
      <div className="flex flex-col items-start justify-between gap-3">
        <div dir="ltr">
          {maxPoint}
          /
          <AnimatedNumbers
            animateToNumber={averagePoint}
            className="pr-2"
            locale="fa"
            fontStyle={{ fontSize: 26, width: 12 }}
          />
        </div>
        <div className="text-xs">
          براساس
          <span dir="ltr">
            <AnimatedNumbers
              animateToNumber={totalPoints}
              className="px-px"
              locale="fa"
            />
          </span>
          + امتیاز
        </div>
        <AddCommentDialog />
      </div>
      <div
        className="flex-1 flex flex-col items-center justify-center gap-6"
        dir="ltr"
      >
        <Progress
          value={topPointPercentage}
          icon={<HeartEyeIcon className="w-full h-full" />}
        />
        <Progress
          value={mediumPointPercentage}
          icon={<NeutralFace className="w-full h-full" />}
        />
        <Progress
          value={lowPointPercentage}
          icon={<SpiralFace className="w-full h-full" />}
        />
      </div>
    </div>
  );
};

export default CommentOverview;
