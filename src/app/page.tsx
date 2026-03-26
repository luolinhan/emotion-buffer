import { redirect } from "next/navigation";

export default function Home() {
  // MVP 阶段直接跳转到登录页
  redirect("/login");
}