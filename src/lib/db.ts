import mysql from 'mysql2/promise';

// 接続設定（Docker上のMySQLを指す設定）
const pool = mysql.createPool({
  host: '127.0.0.1',     // Docker Composeで立ち上げたDBにローカルから繋ぐ場合
  user: 'root',
  password: 'rootroot',
  database: 'myapp',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export default pool;
