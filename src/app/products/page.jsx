"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "../../contexts/AuthContext";

const API_URL = "http://localhost:3000";

export default function ProductsPage() {
  const { isLoggedIn } = useAuth();
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`${API_URL}/products`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.message ?? `HTTP ${res.status}`);
        setProducts(Array.isArray(data) ? data : []);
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
      <h1>상품 목록</h1>
      {isLoggedIn && (
        <p><Link href="/products/new">+ 새 상품 등록</Link></p>
      )}
      {loading && <p>불러오는 중...</p>}
      {error && <p>에러: {error}</p>}
      {!loading && products.length === 0 && <p>상품이 없습니다.</p>}
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            <Link href={`/products/${p.id}`}>
              <strong>{p.name}</strong>
            </Link>{" "}
            — {p.price}원
          </li>
        ))}
      </ul>
    </main>
  );
}
