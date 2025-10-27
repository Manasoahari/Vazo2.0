import { useState } from "react";

export  default function TeleverserPage() {
  const [name, setName] = useState("");
  const [album, setAlbum] = useState("");
  const [responseMessage, setResponseMessage] = useState("");

  const envoyerDonnees = async () => {
    const dataToSend = {
      name: name || "Steeven",
      album: album || "Mon Premier Album",
      songs: [
        { title: "Song 1", duration: 180 },
        { title: "Song 2", duration: 210 }
      ]
    };

    try {
      const response = await fetch("http://localhost:5000/api/save-data", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(dataToSend)
      });

      const result = await response.json();
      console.log("✅ Réponse du backend :", result);
      setResponseMessage(result.message);
    } catch (error) {
      console.error("❌ Erreur d'envoi :", error);
      setResponseMessage("Erreur lors de l'envoi");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Envoyer des données JSON au backend Flask</h1>

      <label>Nom :</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Ton nom"
        style={{ display: "block", marginBottom: "10px" }}
      />

      <label>Nom de l'album :</label>
      <input
        type="text"
        value={album}
        onChange={(e) => setAlbum(e.target.value)}
        placeholder="Nom de l'album"
        style={{ display: "block", marginBottom: "20px" }}
      />

      <button
        onClick={envoyerDonnees}
        style={{
          padding: "10px 20px",
          background: "blue",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer"
        }}
      >
        Envoyer au backend
      </button>

      {responseMessage && (
        <p style={{ marginTop: "20px", color: "green" }}>
          ✅ {responseMessage}
        </p>
      )}
    </div>
  );
}
