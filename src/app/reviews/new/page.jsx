"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "../../../contexts/AuthContext";

const API_URL = "http://localhost:3000";

export default function NewReviewPage() {
  const { user, isLoggedIn } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialProductId = searchParams.get("productId") ?? "";

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [rating, setRating] = useState(5);
  const [productId, setProductId] = useState(initialProductId);
  const [message, setMessage] = useState("");

  if (!isLoggedIn) {
    return (
      <main>
        <p>로그인이 필요합니다. <Link href="/login">로그인</Link></p>
      </main>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    try {
      const token = window.localStorage.getItem("accessToken");
      const res = await fetch(`${API_URL}/reviews`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          description,
          rating: Number(rating),
          productId: Number(productId),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message ?? `HTTP ${res.status}`);
      setMessage(`작성 완료 (id: ${data.id})`);
      router.push("/reviews");
    } catch (err) {
      setMessage(`실패: ${err.message}`);
    }
  }

  return (
    <main>
      <h1>리뷰 작성</h1>
      {user && <p>작성자: <strong>{user.name}</strong></p>}
      <p>
        <a href="/products">상품 목록에서 고르기</a>
      </p>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            상품 ID:{" "}
            <input
              type="number"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              required
            />
          </label>
        </div>
        <div>
          <label>
            제목:{" "}
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </label>
        </div>
        <div>
          <label>
            내용:{" "}
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </label>
        </div>
        <div>
          <label>
            평점:{" "}
            <input
              type="number"
              min="1"
              max="5"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              required
            />
          </label>
        </div>
        <button type="submit">작성</button>
      </form>
      {message && <p>{message}</p>}
    </main>
  );
}
