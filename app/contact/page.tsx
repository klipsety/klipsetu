import Link from "next/link";

export default function Contact() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#090a10",
      color: "#f4f4fa",
      padding: "30px 20px",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{ maxWidth: "850px", margin: "auto" }}>
        <Link href="/" style={{ color: "#a78bfa", textDecoration: "none" }}>
          ← Back to Klipsetu
        </Link>

        <div style={{ marginTop: "90px" }}>
          <p style={{ color: "#82f0cf", letterSpacing: "3px" }}>
            GET IN TOUCH
          </p>

          <h1 style={{ fontSize: "clamp(42px, 8vw, 68px)" }}>
            Let's talk.
            <br />
            <span style={{ color: "#a78bfa" }}>We're listening.</span>
          </h1>

          <p style={{ color: "#989bad", fontSize: "18px", lineHeight: 1.8 }}>
            Have a question, suggestion, or want to report an issue?
            We'd love to hear from you.
          </p>

          <div style={{
            marginTop: "45px",
            padding: "30px",
            background: "#11131d",
            border: "1px solid #242737",
            borderRadius: "18px"
          }}>
            <h2>Contact us</h2>
            <p style={{ color: "#989bad", lineHeight: 1.8 }}>
              For general enquiries and support, reach us through email.
            </p>

            <a
              href="mailto:heyyjitu@gmail.com"
              style={{
                color: "#a78bfa",
                fontSize: "18px",
                textDecoration: "none"
              }}
            >
              heyyjitu@gmail.com ↗
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}