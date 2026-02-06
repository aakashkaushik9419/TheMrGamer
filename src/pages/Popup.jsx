import React, { useEffect, useState } from "react";

const Popup = () => {
  const [showPopup, setShowPopup] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPopup(false);
    }, 15000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setShowPopup(false);
  };

  if (!showPopup) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: "0",
        left: "0",
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
        backgroundColor: "rgba(0, 0, 0, 0.6)",
      }}
    >
      <div
        style={{
          position: "relative",
          background: "linear-gradient(145deg, #ff1a1a, #ff8300, #ffcc33)",
          borderRadius: "15px",
          padding: "30px",
          textAlign: "center",
          boxShadow: "0 0 25px rgba(255, 115, 0, 0.8), 0 0 40px rgba(255, 204, 51, 0.7)",
          width: "90%",
          maxWidth: "700px",
          color: "#fff",
        }}
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          style={{
            position: "absolute",
            top: "15px",
            right: "20px",
            background: "none",
            border: "2px solid #ffc400",
            borderRadius: "50%",
            color: "#fff",
            fontSize: "18px",
            width: "35px",
            height: "35px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            textShadow: "0 0 10px #ffc400",
          }}
        >
          ✖
        </button>

        {/* Header */}
        <h1
          style={{
            fontFamily: "'Orbitron', sans-serif",
            fontSize: "3.6rem",
            marginBottom: "15px",
            textShadow: "0 0 10px #000, 0 0 25px #000, 0 0 45px #fff",
          }}
        >
          🎉 <span style={{ color: "#fff" }}>HAPPY NEW YEAR 2025</span> 🎆
        </h1>

        {/* Decorative Separator */}
        <div
          style={{
            width: "80%",
            height: "5px",
            margin: "20px auto",
            background:
              "linear-gradient(90deg, #ff0000 0%, #ffc400 50%, #ff7300 100%)",
            borderRadius: "5px",
            boxShadow: "0 0 10px rgba(255, 255, 255, 0.7)",
          }}
        ></div>

        {/* Message */}
        <p
          style={{
            fontSize: "1.5rem",
            fontFamily: "'Roboto', sans-serif",
            color: "#fff",
            marginBottom: "20px",
            lineHeight: "1.5",
            textShadow: "0 0 5px #000, 0 0 15px rgba(0, 0, 0, 0.6)",
          }}
        >
          Welcome to the <strong style={{ color: "#ffcc33" }}>NEW VERSION</strong> of{" "}
          <span style={{ fontWeight: "bold", color: "#ffcc37" }}>The Mr. Gamer</span>!
        </p>

        <p
          style={{
            fontSize: "1.3rem",
            fontFamily: "'Roboto', sans-serif",
            lineHeight: "1.6",
            marginBottom: "30px",
            color: "#fffdc2",
            textShadow: "0 0 5px #000",
          }}
        >
          Blogs and updates from the old version will soon be available on this portal.
          Let’s embark on an exciting new journey together!
        </p>

        {/* Action */}
        <button
          style={{
            padding: "12px 30px",
            fontSize: "1.2rem",
            color: "#000",
            background: "linear-gradient(145deg, #ffc400, #ffcc33)",
            border: "none",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 0 10px #fff",
          }}
          onMouseEnter={(e) => {
            e.target.style.boxShadow = "0 0 20px #fff";
            e.target.style.transform = "scale(1.1)";
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = "0 0 10px #fff";
            e.target.style.transform = "scale(1)";
          }}
        >
          Let's Explore
        </button>
      </div>
    </div>
  );
};

export default Popup;
