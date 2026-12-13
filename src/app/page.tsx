import Navbar from "../components/Navbar";
import WeatherDashboard from "../components/weather/WeatherDashboard";

export default function HomePage() {
  return (
    <div className="app-shell">
      <Navbar />

      <main className="container dashboard-main">
        <section className="dashboard-heading fade-in">
          <span className="dashboard-eyebrow">Antikor Hava 06</span>

          <h1>Ankara Hava Durumu</h1>

          <p>
            Ankara'nın ilçe bazlı anlık meteoroloji verilerini ve saatlik hava
            durumu tahminlerini keşfedin.
          </p>
        </section>

        <WeatherDashboard />
      </main>
    </div>
  );
}
