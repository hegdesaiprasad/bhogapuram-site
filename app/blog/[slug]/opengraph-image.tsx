import { ImageResponse } from "next/og";

import { allPosts, getPost } from "@/lib/blog";
import { siteConfig } from "@/lib/site";

export const alt = "Bhogaapuram.com article";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return allPosts.map((post) => ({ slug: post.slug }));
}

const TONE: Record<string, string> = {
  azure: "linear-gradient(135deg, #0b1526 0%, #16305c 55%, #1e4a86 100%)",
  gold: "linear-gradient(135deg, #1a0d05 0%, #7a3a08 55%, #ff7a00 100%)",
  sea: "linear-gradient(135deg, #06181c 0%, #0f3f4a 55%, #14647a 100%)",
  ink: "linear-gradient(135deg, #05090f 0%, #101c30 55%, #1b2f52 100%)",
};

export default async function BlogOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: TONE[post?.tone ?? "azure"],
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700 }}>
            <span>Bhogaapuram</span>
            <span style={{ color: "#ff7a00" }}>.com</span>
          </div>
          <div
            style={{
              display: "flex",
              border: "1px solid rgba(255,255,255,0.3)",
              borderRadius: 999,
              padding: "8px 20px",
              fontSize: 22,
              color: "#ff7a00",
            }}
          >
            {post?.category ?? "Guide"}
          </div>
        </div>

        <div
          style={{
            fontSize: post && post.title.length > 62 ? 54 : 64,
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: -1.4,
            maxWidth: 1000,
          }}
        >
          {post?.title ?? siteConfig.tagline}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, color: "#c3d2e8" }}>
          <div style={{ display: "flex", width: 44, height: 4, background: "#ff7a00" }} />
          <div style={{ display: "flex" }}>
            {post ? `${post.readingMinutes} min read · bhogaapuram.com` : "bhogaapuram.com"}
          </div>
        </div>
      </div>
    ),
    size
  );
}
