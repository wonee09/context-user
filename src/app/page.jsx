"use client";

import Link from "next/link";
import { useAuth } from "../contexts/AuthContext";

export default function Home() {
  const { user, isLoggedIn } = useAuth();

  return (
    <main>
      <h1>홈</h1>
      {isLoggedIn ? (
        <p>
          {user ? <><strong>{user.name}</strong>님 </> : null}
          환영합니다.
        </p>
      ) : (
        <p>로그인이 필요합니다.</p>
      )}
      <ul>
        <li><Link href="/products">상품 둘러보기</Link></li>
        <li><Link href="/reviews">전체 리뷰 보기</Link></li>
        <li><Link href="/reviews/new">리뷰 작성하기</Link> (로그인 필요)</li>
        <li><Link href="/profile">내 정보 보기</Link></li>
      </ul>
    </main>
  );
}
