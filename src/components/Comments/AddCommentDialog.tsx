import { ArrowBigRight, XIcon } from "lucide-react";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import StarOutline from "../Icons/star-outline.svg?react";
import Star from "../Icons/star.svg?react";

import { useForm, type SubmitHandler } from "react-hook-form";
import { Field, FieldError, FieldLabel, FieldSet } from "../ui/field";
import CommentStarDesc from "./CommentStarDesc";
import { Separator } from "../ui/separator";
import { Textarea } from "../ui/textarea";
import { useEffect } from "react";
import { Rating, RatingButton } from "../ui/shadcn-io/rating";

type AddCommentForm = {
  star: number;
  comment: string;
};

const AddCommentDialog = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    unregister,
  } = useForm<AddCommentForm>({ reValidateMode: "onChange" });

  const onSubmit: SubmitHandler<AddCommentForm> = (data) => {
    console.log(data);
  };

  useEffect(() => {
    register("star", { required: "میزان امتیاز را مشخص نمایید" });

    return () => unregister("star");
  }, []);

  const selectedStar = watch("star");

  const handleStarChange = (star: number) => {
    setValue("star", star, { shouldValidate: true });
  };
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant={"fekroonePrimary"} size={"sm"}>
          ثبت نظر
        </Button>
      </DialogTrigger>
      <DialogContent className="p-0" dir="rtl" showCloseButton={false}>
        <DialogHeader className="border-b py-3 px-5">
          <DialogTitle className="w-full flex items-center justify-between">
            ثبت نظر و امتیاز
            <DialogClose asChild>
              <Button variant={"outline"}>
                <XIcon />
              </Button>
            </DialogClose>
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="py-3 px-5">
          <FieldSet className="gap-3">
            <Field orientation={"horizontal"}>
              <FieldLabel className="flex-none max-w-max">
                <p>
                  امتیاز به این کوییز:
                  <span className="text-red-500 inline">*</span>
                </p>
              </FieldLabel>
              <div className="flex-1 flex items-center justify-center gap-3">
                {/* <Rating>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <RatingButton className="text-yellow-500" key={index} />
                  ))}
                </Rating> */}
                {Array.from({ length: 5 }, (_, i) => i + 1).map((item) => {
                  return (
                    <div
                      key={item}
                      className="flex flex-col gap-px items-center justify-center"
                    >
                      <button
                        className="cursor-pointer"
                        type="button"
                        onClick={() => handleStarChange(item)}
                      >
                        {selectedStar >= item ? (
                          <Star className="w-8 h-8" />
                        ) : (
                          <StarOutline className="hover:stroke-yellow-500 stroke-2 w-8 h-8" />
                        )}
                      </button>
                      {item}
                    </div>
                  );
                })}
              </div>
            </Field>
            {errors.star && (
              <FieldError className="text-xs">{errors.star.message}</FieldError>
            )}
          </FieldSet>
          <CommentStarDesc star={selectedStar} showText />
          <Separator className="my-2" />
          <FieldSet>
            <Field>
              <FieldLabel>
                <p>
                  متن نظر:
                  <span className="text-red-500 inline">*</span>
                </p>
              </FieldLabel>
              <Textarea
                className="resize-none"
                {...register("comment", {
                  required: "متن نظر را وارد نمایید.",
                })}
                rows={5}
                placeholder="نظر خودرا درمورد این کوییز با کاربران به اشتراک بگذارید"
              />
              {errors?.comment && (
                <FieldError className="text-xs">
                  {errors?.comment.message}
                </FieldError>
              )}
            </Field>
            <Button variant={"fekroonePrimary"} className="w-full">
              <ArrowBigRight />
              ثبت نظر و امتیاز
            </Button>
          </FieldSet>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddCommentDialog;
