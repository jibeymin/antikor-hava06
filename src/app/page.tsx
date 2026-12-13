export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
      }}
    >
      <section
        style={{
          maxWidth: "560px",
          width: "100%",
          padding: "24px",
          border: "1px solid var(--color-border)",
          borderRadius: "var(--radius-base)",
        }}
      >
        <h1 style={{ marginTop: 0 }}>Antikor Hava — Ankara Backend</h1>
        <p style={{ color: "var(--color-icon)", lineHeight: 1.5 }}>
          Backend API ve saatlik GitHub botu hazır. Beyza kendi UI
          bileşenlerini bu sayfaya bağlayabilir.
        </p>
        <p style={{ marginBottom: 0 }}>
          API Endpoint:{" "}
          <a href="/api/weather" style={{ color: "var(--color-text)" }}>
            <code>/api/weather</code>
          </a>
        </p>
      </section>
    </main>
  );
}
