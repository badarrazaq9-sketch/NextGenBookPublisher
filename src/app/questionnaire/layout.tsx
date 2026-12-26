import { meta } from "@/lib/seo";

export const metadata = meta.questionnaire;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
