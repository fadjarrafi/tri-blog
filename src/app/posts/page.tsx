import { getAllPosts } from "@/lib/api";
import Container from "@/app/_components/container";
import { PostsGrid } from "@/app/_components/posts-grid";
import Header from "../_components/header";

export const metadata = {
  title: "All Posts | DIYPROJECTLABS",
  description: "Browse all articles and tutorials",
};

export default function PostsPage() {
  const allPosts = getAllPosts("en");

  return (
    <main>
      <Container>
        <Header />
        <PostsGrid posts={allPosts} />
      </Container>
    </main>
  );
}
