import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

/* Shared blog shell. RULE for every future blog: the article page
   writes only the article. The website navbar always sits on top
   and the website footer is always the last thing on the page,
   exactly once each, guaranteed here. Do not add Navbar or Footer
   inside blog pages again. */
export default function BlogLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
