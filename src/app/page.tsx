import Navbar from "../components/Navbar";
import WeatherDashboard from "../components/weather/WeatherDashboard";

export default function HomePage() {
  return (
    <div className="app-shell">
      <Navbar />

      <main className="container dashboard-main">
        <section className="dashboard-heading fade-in">
          <span className="dashboard-eyebrow">ANTIKOR HAVA</span>

          <h1>Hava Durumu</h1>

          <p>
            Ankara ve Adıyaman için ilçe bazlı anlık meteoroloji verilerini,
            hava koşullarını ve saatlik hava durumu tahminlerini keşfedin.
          </p>

          <div className="dashboard-coverage">
            <span className="dashboard-coverage-item">
              <span className="dashboard-coverage-plate">06</span>
              Ankara
            </span>

            <span className="dashboard-coverage-item">
              <span className="dashboard-coverage-plate">02</span>
              Adıyaman
            </span>

            <span className="dashboard-coverage-divider" />

            <span className="dashboard-coverage-source">
              <span className="dashboard-coverage-dot" />
              MGM meteoroloji verileri
            </span>
          </div>
        </section>

        <WeatherDashboard />
      </main>
    </div>
  );
}
