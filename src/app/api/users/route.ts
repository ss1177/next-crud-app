import { NextResponse } from 'next/server';
import pool from '@/lib/db'; // さっき作ったDB接続用

// 【GET】 ユーザー一覧を取得する
export async function GET() {
  try {
    const [rows] = await pool.query('SELECT * FROM users');
    return NextResponse.json(rows);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// 【POST】 新しいユーザーを登録する
export async function POST(request: Request) {
  try {
    // 1. リクエストのボディ（JSON）を解析
    const { name, email } = await request.json();
    // 2. DBへ挿入
    const [result]: any = await pool.query(
      'INSERT INTO users (name, email) VALUES (?, ?)',
      [name, email]
    );
    // 3. 成功レスポンスを返す
    return NextResponse.json({ id: result.insertId, name, email }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
