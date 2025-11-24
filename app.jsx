import SplitText from "./components/SplitText";
import "./style.css";

export default function App() {
  const handleAnimationComplete = () => {
    console.log("All letters have animated!");
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="content">
          {/* Animasi judul */}
          <SplitText
            text="Ngopi Dulu Biar Semangat"
            className="hero-title"
            delay={100}
            duration={0.6}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="left"
            onLetterAnimationComplete={handleAnimationComplete}
            tag="h1"
          />

          {/* Deskripsi */}
          <SplitText
            text="Nikmati secangkir kopi hangat dengan suasana nyaman."
            className="hero-subtitle"
            delay={50}
            duration={0.5}
            ease="power2.out"
            splitType="words"
            from={{ opacity: 0, y: 20 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="left"
            tag="p"
          />

          {/* Tombol CTA */}
          <a href="#menu" className="cta">
            Lihat Menu
          </a>
        </div>
      </section>
    </div>
  );
}