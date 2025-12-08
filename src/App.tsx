import "./App.css";
import Comment from "./components/Comments/Comment";
import CommentOverview from "./components/Comments/CommentOverview";
import CommentsList from "./components/Comments/CommentsList";
import type { CommentProps } from "./components/Comments/Comment";
import { useState } from "react";

const mockComments: CommentProps[] = [
  {
    id: "1",
    userName: "کاربر ۱",
    point: 5,
    comment: "محصول عالی است، بسیار راضی هستم.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1), // 1 day ago
    likes: { likeCount: 12, dislikeCount: 2, userEmo: "like" },
  },
  {
    id: "2",
    userName: "کاربر ۲",
    point: 4,
    comment: "کیفیت خوبی دارد، اما قیمت کمی بالاست.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
    likes: { likeCount: 8, dislikeCount: 1, userEmo: "dislike" },
  },
  {
    id: "3",
    userName: "کاربر ۳",
    point: 3,
    comment: "متوسط است، انتظاراتم را برآورده نکرد.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
    likes: { likeCount: 5, dislikeCount: 3, userEmo: "unknown" },
  },
  {
    id: "4",
    userName: "کاربر ۴",
    point: 5,
    comment: "بسیار خوب، حتماً توصیه می‌کنم.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4),
    likes: { likeCount: 15, dislikeCount: 0, userEmo: "unknown" },
  },
  {
    id: "5",
    userName: "کاربر ۵",
    point: 4,
    comment: "ارزش خرید دارد.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
    likes: { likeCount: 10, dislikeCount: 2, userEmo: "unknown" },
  },
  {
    id: "6",
    userName: "کاربر ۶",
    point: 2,
    comment: "کیفیت پایین، ناراضی هستم.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 6),
    likes: { likeCount: 2, dislikeCount: 8, userEmo: "unknown" },
  },
  {
    id: "7",
    userName: "کاربر ۷",
    point: 5,
    comment: "عالی، بهترین خریدم بوده.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7),
    likes: { likeCount: 20, dislikeCount: 1, userEmo: "unknown" },
  },
  {
    id: "8",
    userName: "کاربر ۸",
    point: 4,
    comment: "خوب است، اما می‌توانست بهتر باشد.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 8),
    likes: { likeCount: 7, dislikeCount: 1, userEmo: "unknown" },
  },
  {
    id: "9",
    userName: "کاربر ۹",
    point: 3,
    comment: "متوسط، نه خوب نه بد.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 9),
    likes: { likeCount: 4, dislikeCount: 2, userEmo: "unknown" },
  },
  {
    id: "10",
    userName: "کاربر ۱۰",
    point: 5,
    comment: "بسیار رضایت‌بخش.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10),
    likes: { likeCount: 18, dislikeCount: 0, userEmo: "unknown" },
  },
  {
    id: "11",
    userName: "کاربر ۱۱",
    point: 4,
    comment: "کیفیت مناسب قیمت.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 11),
    likes: { likeCount: 9, dislikeCount: 1, userEmo: "unknown" },
  },
  {
    id: "12",
    userName: "کاربر ۱۲",
    point: 2,
    comment: "دوباره خرید نمی‌کنم.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12),
    likes: { likeCount: 1, dislikeCount: 10, userEmo: "unknown" },
  },
  {
    id: "13",
    userName: "کاربر ۱۳",
    point: 5,
    comment: "عالی، فوق‌العاده.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 13),
    likes: { likeCount: 22, dislikeCount: 0, userEmo: "unknown" },
  },
  {
    id: "14",
    userName: "کاربر ۱۴",
    point: 4,
    comment: "خوب، اما کمی گران.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14),
    likes: { likeCount: 6, dislikeCount: 2, userEmo: "unknown" },
  },
  {
    id: "15",
    userName: "کاربر ۱۵",
    point: 3,
    comment: "متوسط، قابل قبول.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 15),
    likes: { likeCount: 3, dislikeCount: 1, userEmo: "unknown" },
  },
  {
    id: "16",
    userName: "کاربر ۱۶",
    point: 5,
    comment: "بسیار عالی، ممنون.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 16),
    likes: { likeCount: 19, dislikeCount: 1, userEmo: "unknown" },
  },
  {
    id: "17",
    userName: "کاربر ۱۷",
    point: 4,
    comment: "رضایت‌بخش است.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 17),
    likes: { likeCount: 11, dislikeCount: 0, userEmo: "unknown" },
  },
  {
    id: "18",
    userName: "کاربر ۱۸",
    point: 2,
    comment: "کیفیت ضعیف.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 18),
    likes: { likeCount: 0, dislikeCount: 12, userEmo: "unknown" },
  },
  {
    id: "19",
    userName: "کاربر ۱۹",
    point: 5,
    comment: "بهترین محصول.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 19),
    likes: { likeCount: 25, dislikeCount: 0, userEmo: "unknown" },
  },
  {
    id: "20",
    userName: "کاربر ۲۰",
    point: 4,
    comment: "خوب، اما نیاز به بهبود دارد.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 20),
    likes: { likeCount: 8, dislikeCount: 3, userEmo: "unknown" },
  },
];

function App() {
  const [visibleCount, setVisibleCount] = useState(4);

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + 4, mockComments.length));
  };

   const visibleComments = mockComments.slice(0, visibleCount);

  return (
    <div dir="rtl">
      <CommentOverview
        averagePoint={4.6}
        lowPointPercentage={10}
        topPointPercentage={80}
        mediumPointPercentage={10}
        totalPoints={1000}
      />
      <CommentsList
        totalCount={mockComments.length}
        onShowMore={handleShowMore}
        comments={visibleComments}
      />
    </div>
  );
}

export default App;
