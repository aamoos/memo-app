import Link from "next/link";
import type { Memo } from "@/types/memo";
import LikeButton from "./LikeButton";

type MemoCardProps = {
  memo: Memo;
};

export default function MemoCard({ memo }: MemoCardProps) {
  return (
    <article>
      <h2>
        <Link href={`/memos/${memo.id}`}>{memo.title}</Link>
      </h2>
      <p>{memo.content}</p>
      <time dateTime={memo.createdAt}>{memo.createdAt}</time>
      <div>
        <LikeButton />
      </div>
    </article>
  );
}
