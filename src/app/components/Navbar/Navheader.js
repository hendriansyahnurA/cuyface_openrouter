import React from "react";

function Navheader() {
  return (
    <header className="text-center">
      <h1
        className="text-4xl font-extrabold bg-gradient-to-r from-orange-300 via-blue-400 to-pink-500 text-transparent bg-clip-text  inline-block"
        style={{ filter: "drop-shadow(0 0 10 rgba(235, 200, 50, 0.7))" }}
      >
        1 CUYFACE | PREDICT YOUR FACE
      </h1>
      <p className="text-white">Ramal Berdasarkan Wajah Jelekmu</p>
    </header>
  );
}

export default Navheader;
