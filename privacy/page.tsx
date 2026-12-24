import Link from "next/link";

export default function Privacy() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#090a10",
      color: "#f4f4fa",
      padding: "35px 20px",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{ maxWidth: "850px", margin: "auto" }}>
        <Link href="/" style={{ color: "#a78bfa", textDecoration: "none" }}>
          ← Back to Klipsetu
        </Link>

        <div style={{ marginTop: "65px" }}>
          <p style={{ color: "#82f0cf", letterSpacing: "3px" }}>
            KLIPSETU
          </p>

          <h1 style={{ fontSize: "48px" }}>Privacy Policy</h1>

          <p style={{ color: "#989bad" }}>Last updated: December 24, 2026</p>

          <section style={{ marginTop: "35px", lineHeight: 1.9 }}>
            <h2>1. Introduction</h2>
            <p>
              Welcome to Klipsetu. We respect your privacy and aim to
              protect the information you share while using our website.
            </p>

            <h2>2. Information We Collect</h2>
            <p>
              We may collect information you voluntarily provide, such as
              your email address when contacting us. Basic technical
              information may also be collected to operate and improve
              the website.
            </p>

            <h2>3. How We Use Information</h2>
            <p>
              Information may be used to respond to enquiries, maintain
              website security, improve our services and provide a
              better user experience.
            </p>

            <h2>4. Cookies</h2>
            <p>
              Our website or its service providers may use cookies or
              similar technologies for essential website functions.
            </p>

            <h2>5. Third-Party Services</h2>
            <p>
              Klipsetu uses third-party services to operate its website
              and store resources. These services may process information
              according to their own privacy policies.
            </p>

            <h2>6. Data Security</h2>
            <p>
              We take reasonable steps to protect information, but no
              internet transmission or storage system can be guaranteed
              to be completely secure.
            </p>

            <h2>7. Contact</h2>
            <p>
              For privacy-related questions, contact us at:
              {" "}
              <a href="mailto:heyyjitu@gmail.com" style={{ color: "#a78bfa" }}>
                heyyjitu@gmail.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}