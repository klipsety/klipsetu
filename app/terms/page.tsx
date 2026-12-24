import Link from "next/link";

export default function Terms() {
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

          <h1 style={{ fontSize: "48px" }}>Terms & Conditions</h1>

          <p style={{ color: "#989bad" }}>Last updated: December 24, 2026</p>

          <section style={{ marginTop: "35px", lineHeight: 1.9 }}>
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing or using Klipsetu, you agree to these
              Terms & Conditions. If you do not agree, please do not
              use the website.
            </p>

            <h2>2. Website Resources</h2>
            <p>
              Klipsetu provides creator resources such as editing assets,
              sounds, templates and visual elements. Resource availability
              may change at any time.
            </p>

            <h2>3. Permitted Use</h2>
            <p>
              You may use downloaded resources only according to their
              applicable licence and permissions. Do not assume that
              every resource can be redistributed or resold.
            </p>

            <h2>4. Prohibited Activities</h2>
            <p>
              You must not misuse the website, attempt unauthorized access,
              distribute harmful files, or copy and resell resources
              without permission.
            </p>

            <h2>5. Intellectual Property</h2>
            <p>
              Website branding, design and original content belong to
              their respective owners. Third-party resources remain
              subject to their respective ownership and licences.
            </p>

            <h2>6. Third-Party Services</h2>
            <p>
              The website may rely on third-party services. We are not
              responsible for their independent policies or availability.
            </p>

            <h2>7. Changes to Terms</h2>
            <p>
              We may update these terms when our website or services
              change. Updated terms will be published on this page.
            </p>

            <h2>8. Contact</h2>
            <p>
              Questions about these terms?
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