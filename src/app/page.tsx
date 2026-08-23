"use client";

const categories = [
  { id: "jungle",   badge: "Jungle Safari",      title: "Jungle Safari",      cls: "jungle"   },
  { id: "mountain", badge: "Mountain Adventure",  title: "Mountain Adventure", cls: "mountain" },
  { id: "desert",   badge: "Desert Madness",      title: "Desert Madness",     cls: "desert"   },
  { id: "sea",      badge: "Chill by the Sea",    title: "Chill by the Sea",   cls: "sea"      },
  { id: "culture",  badge: "Cultural Essence",    title: "Cultural Essence",   cls: "culture"  },
];

export default function Home() {
  return (
    <>
      {/* Golden Navbar */}
      <nav className="golden-navbar">
        <div className="navbar-logo">TRIP5IVE</div>
        <div className="user-profile">
          <div className="avatar">U</div>
          <span className="username">User</span>
        </div>
      </nav>

      {/* Hero Video Section */}
      <section className="hero-video-section">
        <video autoPlay muted loop playsInline className="bg-video">
          <source src="/hero_video.mp4" type="video/mp4" />
        </video>

        <div className="video-overlay" />

        <div className="hero-content">
          <h1 className="welcome-text">Welcome</h1>
          <p className="hero-subtitle">Discover India&apos;s Finest Horizons</p>
        </div>

        <div className="scroll-indicator">
          <span>Scroll Down</span>
          <div className="arrow">↓</div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="landing-container">
        <h2 className="hero-text">What&apos;s in your mind today?</h2>

        <div className="category-container">
          {categories.map((cat) => (
            <div key={cat.id} className={`card ${cat.cls}`}>
              <div className="tile-popup">
                <div className="popup-badge">{cat.badge}</div>
                <p>Curated stays, handpicked experiences and seamless planning.</p>
                <a href="#" className="explore-btn">Explore</a>
              </div>
              <div className="glass-panel">
                <h2>{cat.title}</h2>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
