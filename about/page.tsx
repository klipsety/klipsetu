import Link from "next/link";

export default function About() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#090a10",
      color: "#f4f4fa",
      padding: "30px 20px",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{ maxWidth: "900px", margin: "auto" }}>
        <Link href="/" style={{ color: "#a78bfa", textDecoration: "none" }}>
          ← Back to Klipsetu
        </Link>

        <div style={{ marginTop: "90px" }}>
          <p style={{ color: "#82f0cf", letterSpacing: "3px" }}>
            ABOUT KLIPSETU
          </p>

          <h1 style={{ fontSize: "clamp(42px, 8vw, 72px)", lineHeight: 1.1 }}>
            Creativity deserves
            <br />
            <span style={{ color: "#a78bfa" }}>better resources.</span>
          </h1>

          <p style={{ color: "#989bad", fontSize: "18px", lineHeight: 1.9, maxWidth: "700px" }}>
            Klipsetu is a creator-focused resource library designed
            to make content creation easier. We bring useful editing
            resources, visual assets, sounds, templates and creative
            elements together in one place.
          </p>

          <section style={{
            marginTop: "55px",
            padding: "30px",
            background: "#11131d",
            border: "1px solid #242737",
            borderRadius: "18px"
          }}>
            <h2>Our Mission</h2>
            <p style={{ color: "#989bad", lineHeight: 1.8 }}>
              Our mission is to help creators discover useful resources,
              save time and focus more on creating amazing content.
            </p>
          </section>

          <section style={{ marginTop: "35px" }}>
            <h2>Made for creators.</h2>
            <p style={{ color: "#989bad", lineHeight: 1.8 }}>
              Whether you create videos, reels or digital content,
              Klipsetu aims to make your creative journey simpler.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}