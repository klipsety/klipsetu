import Link from "next/link";
import { createClient } from "@supabase/supabase-js";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

type Resource = {
  id: string;
  title: string;
  description: string | null;
  category: string;
  thumbnail_url: string | null;
  is_free: boolean;
  is_published: boolean;
};

export default async function ResourcePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) notFound();

  const db = createClient(url, key);

  const { data: resource, error } = await db
    .from("resources")
    .select(
      "id,title,description,category,thumbnail_url,is_free,is_published"
    )
    .eq("id", id)
    .eq("is_published", true)
    .maybeSingle();

  if (error || !resource) notFound();

  const item = resource as Resource;

  return (
    <main className="detail-page">
      <div className="detail-wrap">
        <nav className="detail-nav">
          <Link href="/" className="brand">
            klip<span>setu</span><i>.</i>
          </Link>

          <Link href="/" className="detail-back">
            ← Back to library
          </Link>
        </nav>

        <section className="detail-layout">
          <div className="detail-preview">
            {item.thumbnail_url ? (
              <img
                src={item.thumbnail_url}
                alt={item.title}
              />
            ) : (
              <span className="detail-placeholder">✳</span>
            )}
          </div>

          <div className="detail-info">
            <p className="detail-eyebrow">
              KLIPSETU RESOURCE
            </p>

            <h1>{item.title}</h1>

            <div className="detail-tags">
              <span className="pill">{item.category}</span>
              <span className="pill">
                {item.is_free ? "FREE DOWNLOAD" : "PREMIUM"}
              </span>
            </div>

            <p className="detail-description">
              {item.description ||
                "A useful creator asset for your next project."}
            </p>

            {item.is_free ? (
              <a
                href={`/api/download/${item.id}`}
                className="detail-download"
              >
                Download Resource <span>↗</span>
              </a>
            ) : (
              <button className="detail-download" disabled>
                Premium access coming soon
              </button>
            )}

            <div className="detail-license">
              <span>✳</span>
              Made for creators. Check the usage licence before
              using or redistributing this asset.
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}