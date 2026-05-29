"use client";

import Link from "next/link";
import { use, useEffect, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";

const API_URL = "http://localhost:3000";

export default function ProductDetailPage({ params }) {
  const { id } = use(params);
  const { user, isLoggedIn } = useAuth();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API_URL}/products/${id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message ?? `HTTP ${res.status}`);
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) return <main><p>불러오는 중...</p></main>;
  if (error) return <main><p>에러: {error}</p></main>;
  if (!product) return <main><p>상품을 찾을 수 없습니다.</p></main>;

  return (
    <main>
      <p><Link href="/products">← 상품 목록</Link></p>
      <h1>{product.name}</h1>
      <p>가격: {product.price}원</p>

      <h2>리뷰 ({product.reviews?.length ?? 0})</h2>
      {isLoggedIn ? (
        <p>
          <Link href={`/reviews/new?productId=${product.id}`}>
            + {user?.name}님으로 리뷰 쓰기
          </Link>
        </p>
      ) : (
        <p><Link href="/login">로그인</Link> 후 리뷰 작성 가능</p>
      )}

      {product.reviews?.length > 0 ? (
        <ul>
          {product.reviews.map((r) => {
            const isMine = user?.id === r.authorId;
            return (
              <li key={r.id}>
                <strong>{r.title}</strong> (★{r.rating}){" "}
                {isMine && <em>(내 리뷰)</em>} — {r.description}
                <br />
                <small>작성자: {r.author?.name ?? `id ${r.authorId}`}</small>
              </li>
            );
          })}
        </ul>
      ) : (
        <p>아직 리뷰가 없습니다.</p>
      )}
    </main>
  );
}
