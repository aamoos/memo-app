"use client";

import { useState } from "react";

export default function LikeButton() {
  const [likes, setLikes] = useState(0);

  return (
    <button type="button" onClick={() => setLikes((prev) => prev + 1)}>
      좋아요 {likes}
    </button>
  );
}
