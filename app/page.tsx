import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <h1>Memo App</h1>
      <p>Next.js + Typescript 시리즈 실습 프로젝트</p>
      <p>
        <Link href="/memos">메모 목록 보기</Link>
      </p>
    </main>
  );
}
