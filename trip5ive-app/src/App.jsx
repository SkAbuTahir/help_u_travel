import React from 'react';
import './index.css'; // Make sure your style.css is in the same folder

const Trip5ive = () => {
  // React best practice: Store card data in an array and map it!
  const categories = [
    { id: 'jungle', badge: 'Jungle Safari', title: 'Jungle Safari', className: 'jungle' },
    { id: 'mountain', badge: 'Mountain Adventure', title: 'Mountain Adventure', className: 'mountain' },
    { id: 'desert', badge: 'Desert Madness', title: 'Desert Madness', className: 'desert' },
    { id: 'sea', badge: 'Chill by the Sea', title: 'Chill by the Sea', className: 'sea' },
    { id: 'culture', badge: 'Cultural Essence', title: 'Cultural Essence', className: 'culture' },
  ];

  return (
    <>
      {/* --- Golden Navbar --- */}
      <nav className="golden-navbar">
        <div className="logo">TRIP5IVE</div>
        <div className="user-profile">
          <div className="avatar">U</div>
          <span className="username">User</span>
        </div>
      </nav>

      {/* --- Hero Video Background Section --- */}
      <section className="hero-video-section">
        {/* Note: React uses autoPlay and playsInline (camelCase) */}
        <video autoPlay muted loop playsInline className="bg-video">
          <source src="/hero_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        <div className="video-overlay"></div>
        
        <div className="hero-content">
          <h1 className="welcome-text">Welcome</h1>
          <p className="hero-subtitle">Discover India's Finest Horizons</p>
        </div>

        <div className="scroll-indicator">
          <span>Scroll Down</span>
          <div className="arrow">↓</div>
        </div>
      </section>

      {/* --- Main Categories Section --- */}
      <section className="landing-container">
        
        {/* Premium Hero Text with Animated Golden Underline */}
        <h2 className="hero-text">What's in your mind today?</h2>
        
        <div className="category-container">
          
          {/* Dynamically rendering cards using .map() */}
          {categories.map((category) => (
            <div key={category.id} className={`card ${category.className}`}>
              
              {/* Tile Popup (Hover Menu) */}
              <div className="tile-popup">
                <div className="popup-badge">{category.badge}</div>
                <p>Curated stays, handpicked experiences and seamless planning.</p>
                <a href="#" className="explore-btn">Explore</a>
              </div>
              
              {/* Bottom Glass Panel */}
              <div className="glass-panel">
                <h2>{category.title}</h2>
              </div>

            </div>
          ))}

        </div>
      </section>
    </>
  );
};

export default Trip5ive;