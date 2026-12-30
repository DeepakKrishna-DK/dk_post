import { Metadata } from "next";
import BlogClient from "./BlogClient";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CyberCanvas from "@/components/canvas/CyberCanvas";
import { getAllPosts } from "@/lib/mdx";
import { PERSONAL_INFO, SITE_URL } from "@/lib/data";

export const metadata: Metadata = {
  title: `Blog | ${PERSONAL_INFO.name} — Cybersecurity Research & Insights`,
  description:
    "Research papers, technical write-ups, CTF solutions, and cybersecurity insights from real-world engagements.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: `Blog | ${PERSONAL_INFO.name} — Cybersecurity Research & Insights`,
    description:
      "Research papers, technical write-ups, CTF solutions, and cybersecurity insights from real-world engagements.",
    url: `${SITE_URL}/blog`,
    type: "website",
    images: [{ url: "/port-logo.png", width: 512, height: 512, alt: PERSONAL_INFO.name }],
  },
};

export default function BlogPage() {
  const postsData = getAllPosts();
  const posts = postsData.map((p) => ({ ...p.meta, slug: p.slug }));

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <CyberCanvas />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <BlogClient posts={posts} />
      </main>
      <Footer />
    </div>
  );
}
