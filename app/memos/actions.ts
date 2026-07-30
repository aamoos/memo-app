"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { addMemo, deleteMemo, updateMemo } from "@/lib/memos";

export async function createMemo(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();

  if (!title || !content) {
    throw new Error("제목과 내용을 모두 입력하세요");
  }

  await addMemo({ title, content });

  revalidatePath("/memos");
  redirect("/memos");
}

export async function updateMemoAction(formData: FormData) {
  const id = String(formData.get("id") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();

  if (!id || !title || !content) {
    throw new Error("제목과 내용을 모두 입력하세요");
  }

  const updated = await updateMemo(id, { title, content });

  if (!updated) {
    throw new Error("메모를 찾을 수 없습니다");
  }

  revalidatePath("/memos");
  revalidatePath(`/memos/${id}`);
  redirect(`/memos/${id}`);
}

export async function deleteMemoAction(formData: FormData) {
  const id = String(formData.get("id") ?? "").trim();

  if (!id) {
    throw new Error("삭제할 메모 id가 없습니다");
  }

  const deleted = await deleteMemo(id);

  if (!deleted) {
    throw new Error("메모를 찾을 수 없습니다");
  }

  revalidatePath("/memos");
  redirect("/memos");
}
