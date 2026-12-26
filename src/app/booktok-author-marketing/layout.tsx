import { meta } from "@/lib/seo";

export const metadata = meta.booktok;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
