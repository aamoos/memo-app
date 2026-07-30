import { createMemo } from "../actions";

export default function NewMemoPage() {
  return (
    <main>
      <h1>새 메모</h1>

      <form action={createMemo}>
        <p>
          <label>
            제목
            <br />
            <input type="text" name="title" required />
          </label>
        </p>

        <p>
          <label>
            내용
            <br />
            <textarea name="content" rows={5} required />
          </label>
        </p>

        <button type="submit">저장</button>
      </form>
    </main>
  );
}
