//prisma読み込み
require("dotenv/config");
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

// 投稿一覧（トップページ）表示
module.exports = async(req, res) => {
  const posts =  await prisma.post.findMany(); //全ての投稿を取得
  res.render("posts/allPosts", {posts})
}