import { useState } from "react";

export default function Dashboard() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const uploadImage = async () => {
    if (!image) {
      alert("Select image first");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("image", image);

    try {
      const res = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        body: formData
      });

      const data = await res.json();
      setResult(data);
    } catch {
      alert("Backend error");
    }

    setLoading(false);
  };

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>SkinSync AI 🔥</h1>

      <button onClick={() => window.location.href = "/"}>
        Logout
      </button>

      <br /><br />

      <input type="file" onChange={(e) => setImage(e.target.files[0])} />

      {image && (
        <img
          src={URL.createObjectURL(image)}
          alt="preview"
          style={{ width: "200px", marginTop: "20px" }}
        />
      )}

      <br />

      <button onClick={uploadImage}>Analyze Face</button>

      {loading && <h3>Analyzing... 🔍</h3>}

      {result && (
        <div style={{ marginTop: "40px" }}>
          <h2>✨ Skin Type: {result.skinType}</h2>

          <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
            {result.recommendations.map((item, i) => (
              <div key={i} style={{ padding: "10px", background: "#eee" }}>
                {item}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}