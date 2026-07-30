import { notFound } from "next/navigation";
import { getMemoById } from "@/lib/memos";
import { updateMemoAction } from "@/app/memos/actions";

type EditMemoPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditMemoPage({ params }: EditMemoPageProps) {
  const { id } = await params;
  const memo = await getMemoById(id);

  if (!memo) {
    notFound();
  }

  return (
    <main>
      <h1>메모 수정</h1>

      <form action={updateMemoAction}>
        <input type="hidden" name="id" value={memo.id} />

        <p>
          <label>
            제목
            <br />
            <input
              type="text"
              name="title"
              defaultValue={memo.title}
              required
            />
          </label>
        </p>

        <p>
          <label>
            내용
            <br />
            <textarea
              name="content"
              rows={5}
              defaultValue={memo.content}
              required
            />
          </label>
        </p>

        <button type="submit">저장</button>
      </form>
    </main>
  );
}
