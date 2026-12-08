import { meta } from "@/lib/seo";

export const metadata = meta.ourbook;

export default function OurbookLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
