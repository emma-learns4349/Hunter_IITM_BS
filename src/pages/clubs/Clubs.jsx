
import React from "react";
import { Link } from "react-router-dom";
import "./Clubs.css";

function Clubs() {
  const clubs = [
    {
      id: "coding",
      name: "Coding Club",
      icon: "💻",
      description: "Explore programming, development and technology.",
    },
    {
      id: "design",
      name: "Design Club",
      icon: "🎨",
      description: "Discover creativity, UI/UX and visual design.",
    },
    {
      id: "photography",
      name: "Photography Club",
      icon: "📸",
      description: "Capture moments and learn photography.",
    },
    {
      id: "music",
      name: "Music Club",
      icon: "🎵",
      description: "Connect through music, singing and instruments.",
    },
  ];

  return (
    <div className="clubs-page">
      <section className="clubs-hero">
        <p>HUNTER COMMUNITY</p>
        <h1>Discover Your Club</h1>
        <p>
          Find your interests, meet new people and explore
          exciting opportunities.
        </p>
      </section>

      <section className="clubs-container">
        <h2>Explore Clubs</h2>

        <div className="clubs-grid">
          {clubs.map((club) => (
            <div className="club-card" key={club.id}>
              <div className="club-icon">{club.icon}</div>
              <h3>{club.name}</h3>
              <p>{club.description}</p>

              <Link
                to={`/clubs/${club.id}`}
                className="explore-club-button"
              >
                Explore Club →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Clubs;
