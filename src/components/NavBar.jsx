"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../contexts/AuthContext";

export default function NavBar() {
  const { user, isLoggedIn, logout } = useAuth();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <nav style={{ borderBottom: "1px solid #ccc", paddingBottom: 8, marginBottom: 16 }}>
      <Link href="/">홈</Link>
      {" | "}
      <Link href="/products">상품</Link>
      {" | "}
      <Link href="/reviews">리뷰</Link>
      {" | "}
      <Link href="/profile">내 정보</Link>
      {" | "}
      {isLoggedIn ? (
        <>
          {user && <span>안녕하세요, {user.name}님 </span>}
          <button type="button" onClick={handleLogout}>로그아웃</button>
        </>
      ) : (
        <>
          <Link href="/login">로그인</Link>
          {" | "}
          <Link href="/signup">회원가입</Link>
        </>
      )}
    </nav>
  );
}
