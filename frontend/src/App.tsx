import React, { useState } from "react";
import axios from "axios";

function App() {

  const [files, setFiles] = useState<FileList | null>(null);

   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFiles(e.target.files);
  };

  const handleUpload = async () => {
    if (!files) return;

    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append("images", files[i]);
    }

    try {
      const response = await axios.post("http://127.0.0.1:5000/convert", formData, {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "output.pdf");
      document.body.appendChild(link);
      link.click();
    } catch (err) {
      console.error(err);
      alert("Failed to convert images.");
    }
  };


  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Image to PDF Converter</h1>
      <input type="file" multiple onChange={handleFileChange} />
      <br />
      <button onClick={handleUpload} style={{ marginTop: "20px", padding: "10px 20px" }}>
        Convert to PDF
      </button>
    </div>
  );
}

export default App;
