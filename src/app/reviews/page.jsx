"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "../../contexts/AuthContext";

const API_URL = "http://localhost:3000";

export default function ReviewsPage() {
  const { user, isLoggedIn } = useAuth();
  const [onlyMine, setOnlyMine] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API_URL}/reviews`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message ?? `HTTP ${res.status}`);
        setReviews(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <main>
      <h1>리뷰 목록</h1>
      {isLoggedIn && (
        <>
          <p><Link href="/reviews/new">+ 새 리뷰 작성</Link></p>
          <p>
            <label>
              <input
                type="checkbox"
                checked={onlyMine}
                onChange={(e) => setOnlyMine(e.target.checked)}
              />{" "}
              내 리뷰만 보기 ({user?.name})
            </label>
          </p>
        </>
      )}
      {loading && <p>불러오는 중...</p>}
      {error && <p>에러: {error}</p>}
      {(() => {
        const visible = onlyMine
          ? reviews.filter((r) => r.authorId === user?.id)
          : reviews;
        if (!loading && visible.length === 0) return <p>리뷰가 없습니다.</p>;
        return (
          <ul>
            {visible.map((r) => {
              const isMine = user?.id === r.authorId;
              return (
                <li key={r.id}>
                  <strong>{r.title}</strong> (★{r.rating}){" "}
                  {isMine && <em>(내 리뷰)</em>} — {r.description}
                  <br />
                  <small>
                    productId: {r.productId} / authorId: {r.authorId}
                  </small>
                </li>
              );
            })}
          </ul>
        );
      })()}
    </main>
  );
}
