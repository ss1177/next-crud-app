'use client';

import { useSession, signOut } from "next-auth/react"; // signOutを追加
import { useRouter } from "next/navigation";
import { useEffect, useState } from 'react';

export default function Home() {
  const { data: session, status } = useSession(); // セッション情報の取得
  const router = useRouter();
  
  // 中略（既存の users, name, email の useState など）

  // 【追加】ログインチェック
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login"); // ログインしていなければログイン画面へ
    }
  }, [status, router]);

  // ロード中は何も出さない、あるいはローディング表示
  if (status === "loading") return <p>Loading...</p>;
  if (!session) return null;

  return (
    <main style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h1>ユーザー管理システム</h1>
        {/* 【追加】ログアウトボタン */}
        <button onClick={() => signOut()}>ログアウト</button>
      </div>

      <p>ようこそ、{session.user?.name} さん！</p>
      
      {/* 以下、既存のフォームとテーブル */}
    </main>
  );
}