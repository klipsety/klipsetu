import Link from "next/link";
import { createClient } from "@supabase/supabase-js";
import ResourceFilters from "./resourcefilters";

export const dynamic = "force-dynamic";

type Resource = {
  id: string;
  title: string;
  description: string | null;
  category: string;
  thumbnail_url: string | null;
  is_free: boolean;
  created_at: string;
};

async function getResources(): Promise<Resource[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return [];

  const db = createClient(url, key);

  const { data, error } = await db
    .from("resources")
    .select("id,title,description,category,thumbnail_url,is_free,created_at")
    .eq("is_published", true)
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    console.error("Resource loading error:", error.message);
    return [];
  }

  return (data || []) as Resource[];
}

export default async function Home() {
  const resources = await getResources();

  return (
    <main>
      <nav className="nav wrap">
        <Link className="brand" href="/">
          <img
            src="/klipsetu-logo.png"
            alt="Klipsetu"
            style={{
              height: "55px",
              width: "auto",
              objectFit: "contain",
            }}
          />
        </Link>

        <div className="navlinks">
          <a href="#library">Explore</a>
          <Link href="/admin">Admin</Link>
        </div>
      </nav>

      <section className="hero wrap hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="pulse" /> THE CREATOR RESOURCE LIBRARY
          </div>

          <h1>
            Everything creators need.
            <br />
            <em>All in one place.</em>
          </h1>

          <p className="sub">
            Discover creator assets, editing resources, sounds,
            templates and visual elements — ready for your next idea.
          </p>

          <div className="hero-actions">
            <a className="primary" href="#library">
              Explore free resources <b>↗</b>
            </a>
          </div>

          <div className="hero-note">
            <span>✳</span> Curated for creators · Free to start
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-window">
            <div className="visual-top">
              <div className="visual-dots"><i /><i /><i /></div>
              <span>KLIPSETU / LIBRARY</span>
              <span>✳</span>
            </div>

            <div className="visual-content">
              <div className="visual-label">CREATOR TOOLKIT</div>
              <h3>Make something<br />remarkable.</h3>

              <div className="visual-grid">
                <div className="visual-tile tile-purple"><span>▶</span><small>GREEN SCREEN</small></div>
                <div className="visual-tile tile-green"><span>✳</span><small>OVERLAYS</small></div>
                <div className="visual-tile tile-dark"><span>♫</span><small>SOUNDS</small></div>
                <div className="visual-tile tile-blue"><span>▧</span><small>TEMPLATES</small></div>
              </div>

              <div className="visual-bottom">
                <span>YOUR NEXT IDEA STARTS HERE</span>
                <span>↗</span>
              </div>
            </div>
          </div>

          <div className="visual-float">
            <span>✳</span> Made for creators
          </div>
        </div>
      </section>

      <section id="library" className="library wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">THE LIBRARY</div>
            <h2>Find your next <em>creative edge.</em></h2>
          </div>

          <span className="count">{resources.length} RESOURCES</span>
        </div>

        <ResourceFilters resources={resources} />
      </section>

      <footer className="footer wrap">
        <div>
          <Link className="brand" href="/">
            klip<span>setu</span><i>.</i>
          </Link>
          <p>Made for creators, built to grow.</p>
        </div>

        <div style={{
          display: "flex",
          gap: "22px",
          flexWrap: "wrap",
          alignItems: "center"
        }}>
          <Link href="/about" style={{ color: "#989bad", textDecoration: "none" }}>
            About Us
          </Link>

          <Link href="/contact" style={{ color: "#989bad", textDecoration: "none" }}>
            Contact Us
          </Link>

          <Link href="/privacy" style={{ color: "#989bad", textDecoration: "none" }}>
            Privacy Policy
          </Link>

          <Link href="/terms" style={{ color: "#989bad", textDecoration: "none" }}>
            Terms & Conditions
          </Link>
        </div>

        <span>© {new Date().getFullYear()} Klipsetu</span>
      </footer>
    </main>
  );
}