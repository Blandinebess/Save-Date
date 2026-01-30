import React, { useState, useEffect } from "react";
import "./SaveTheDate.css";

// Slideshow images
import photo1 from "./photo1.jpeg";
import photo2 from "./photo2.jpeg";
import photo3 from "./photo3.jpeg";

const SaveTheDate = () => {
  const [lang, setLang] = useState("en");
  const [index, setIndex] = useState(0);

  const photos = [photo1, photo2, photo3];

  // Slideshow logic
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % photos.length);
    }, 5000); // 5 seconds per slide

    return () => clearInterval(timer);
  }, [photos.length]);

  return (
    <section className="save-the-date-showcase">
      {/* Left: Full Couple Photo */}
      <div className="couple-photo">
        <img src={photos[index]} alt="Blandine and Fouad" className="fade" />
      </div>

      {/* Right: Smartphone Save-the-Date */}
      <div className="phone-card">
        <div className="phone-frame glow">
          <div
            className="phone-screen fade"
            style={{
              backgroundImage: `url(${photos[index]})`,
            }}
          >
            <div className="overlay fade">
              {lang === "en" ? (
                <>
                  <h2>Save the Date</h2>
                  <p className="names">Blandine &amp; Fouad</p>
                  <p className="date">June 20, 2026</p>
                  <p className="location">Statesville, North Carolina</p>
                  <p className="note">
                    Formal invitation & wedding website coming soon.
                  </p>
                  <p className="credit">Designed & coded by the bride</p>
                </>
              ) : (
                <>
                  <h2>Réservez la Date</h2>
                  <p className="names">Blandine &amp; Fouad</p>
                  <p className="date">20 Juin 2026</p>
                  <p className="location">Statesville, Caroline du Nord</p>
                  <p className="note">
                    Invitation officielle & site web du mariage à venir.
                  </p>
                  <p className="credit">
                    Conçu & codé avec amour par la mariée
                  </p>
                </>
              )}

              {/* Language Toggle Button */}
              <button
                className="lang-toggle"
                onClick={() => setLang(lang === "en" ? "fr" : "en")}
              >
                {lang === "en" ? "FR" : "EN"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SaveTheDate;
