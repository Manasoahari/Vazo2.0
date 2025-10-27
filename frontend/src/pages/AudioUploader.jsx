import { useState } from "react";

export default function AudioUploader() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState("");

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Choisis un fichier audio d’abord !");
      return;
    }

    const formData = new FormData();
    formData.append("audio", selectedFile);

    try {
      const response = await fetch("http://localhost:5050/upload", {
        method: "POST",
        body: formData
      });

      const data = await response.json();
      setUploadStatus(`✅ ${data.message} (${data.filename})`);
      console.log("Reponse du backend: ", data.filename)
    } catch (err) {
      console.error("Erreur upload :", err);
      setUploadStatus("❌ Erreur lors de l’upload");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Uploader un fichier audio</h1>

      <input type="file" accept="audio/*" onChange={handleFileChange} />
      <button onClick={handleUpload}>Envoyer</button>

      {uploadStatus && <p>{uploadStatus}</p>}
    </div>
  );
}
