export default function robots() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://kafe-kayna.vercel.app";

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/qr-codes"],
        disallow: ["/admin", "/kitchen"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
