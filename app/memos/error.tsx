"use client";

type MemosErrorProps = {
  error: Error;
  reset: () => void;
};

export default function MemosError({ error, reset }: MemosErrorProps) {
  return (
    <main>
      <h1>메모를 불러오지 못헀습니다.</h1>
      <p>{error.message}</p>
      <button type="button" onClick={() => reset()}>
        다시 시도
      </button>
    </main>
  );
}
