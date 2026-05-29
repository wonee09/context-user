"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../contexts/AuthContext";

const API_URL = "http://localhost:3000";

export default function NewProductPage() {
  const { user, isLoggedIn } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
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
      const res = await fetch(`${API_URL}/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, price: Number(price) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message ?? `HTTP ${res.status}`);
      router.push(`/products/${data.id}`);
    } catch (err) {
      setMessage(`실패: ${err.message}`);
    }
  }

  return (
    <main>
      <h1>상품 등록</h1>
      {user && (
        <p>
          <strong>{user.name}</strong>님으로 등록합니다.
        </p>
      )}
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            상품명:{" "}
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>
        </div>
        <div>
          <label>
            가격:{" "}
            <input
              type="number"
              min="0"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </label>
        </div>
        <button type="submit">등록</button>
      </form>
      {message && <p>{message}</p>}
    </main>
  );
}
