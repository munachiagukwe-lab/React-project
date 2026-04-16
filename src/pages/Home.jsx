
import Navbar from "../Components/Navbar/Navbar";
import Hero from "../Components/Hero/Hero";
import Footer from "../Components/Footer/Footer";
import Card from "../Components/Card/Card";

function Home() {
  return (
    <div>
      <Navbar />
      <Hero />

      <main style={{ padding: "20px" }}>
        <h2>Our Features</h2>

        <div style={{ display: "flex", gap: "20px" }}>
          <Card title="Fast" text="Lightning fast performance" />
          <Card title="Reusable" text="Component-based design" />
          <Card title="Scalable" text="Easy to scale apps" />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Home;