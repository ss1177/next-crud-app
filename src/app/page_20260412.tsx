'use client'; // ブラウザで動くボタンなどを作るために必要

import { useEffect, useState } from 'react';

export default function Home() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  // 【1】 データを取得する関数
  const fetchUsers = async () => {
    const res = await fetch('/api/users');
    const data = await res.json();
    setUsers(data);
  };

  // 画面が開いた時にデータを取る
  useEffect(() => {
    fetchUsers();
  }, []);

  // 【2】 データを登録する関数
  const addUser = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email }),
    });
    setName('');
    setEmail('');
    fetchUsers(); // 登録後に一覧を再読み込み
  };

  return (
    <main style={{ padding: '20px' }}>
      <h1>ユーザー管理システム</h1>

      {/* 登録フォーム */}
      <form onSubmit={addUser} style={{ marginBottom: '20px' }}>
        <input 
          placeholder="名前" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
        />
        <input 
          placeholder="メール" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
        />
        <button type="submit">登録</button>
      </form>

      {/* 一覧表示 */}
      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>ID</th>
            <th>名前</th>
            <th>メール</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user: any) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
            </tr>
        ))}
        </tbody>
      </table>
    </main>
  );
}