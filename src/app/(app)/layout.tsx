import { AppShell } from "@/components/layout/app-shell";
import { PostsProvider } from "@/features/posts/posts-store";

export default function AppLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <AppShell>
      <PostsProvider>{children}</PostsProvider>
    </AppShell>
  );
}
