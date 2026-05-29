"use client";

import Link from "next/link";
import { useAuth } from "../../contexts/AuthContext";

export default function ProfilePage() {
  const { user, isLoggedIn, accessToken } = useAuth();

  if (!isLoggedIn) {
    return (
      <main>
        <p>로그인이 필요합니다. <Link href="/login">로그인</Link></p>
      </main>
    );
  }

  return (
    <main>
      <h1>내 정보</h1>
      {user ? (
        <dl>
          <dt>ID</dt>
          <dd>{user.id}</dd>
          <dt>이름</dt>
          <dd>{user.name}</dd>
          <dt>이메일</dt>
          <dd>{user.email}</dd>
        </dl>
      ) : (
        <p>새로고침 후에는 다시 로그인하면 사용자 정보를 볼 수 있어요.</p>
      )}
      <p>Access Token (앞 20자): <code>{accessToken?.slice(0, 20)}...</code></p>
    </main>
  );
}
