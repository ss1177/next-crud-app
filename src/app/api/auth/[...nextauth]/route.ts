import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import pool from "@/lib/db";
import bcrypt from "bcrypt";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Email and Password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        console.log("--- ログイン試行開始 ---");
        
        // ★【デバッグ用】この環境のbcryptが生成する本物のハッシュ値をターミナルに出力
        const debugHash = await bcrypt.hash("password123", 10);
        console.log("システムが生成した正しいハッシュ値はこれです 👇\n", debugHash);
        
        console.log("入力Email:", credentials?.email);

        // 1. DBからユーザーを探す
        const [rows]: any = await pool.query("SELECT * FROM users WHERE email = ?", [credentials?.email]);
        const user = rows[0];

        if (!user) {
          console.log("結果: ユーザーが見つかりません");
          return null;
        }

        console.log("DBから見つかったユーザー:", user.email);
  
        // 2. パスワードの照合
        const isMatch = await bcrypt.compare(credentials!.password, user.password);
        console.log("パスワード照合結果:", isMatch);

        if (isMatch) {
          return { id: user.id.toString(), name: user.name, email: user.email };
        } else {
          console.log("結果: パスワードが一致しません");
          return null;
        }
      } // ← 抜けていた authorize の閉じカッコ
    }) // ← 抜けていた CredentialsProvider の閉じカッコ
  ],
  pages: {
    signIn: "/login", 
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };