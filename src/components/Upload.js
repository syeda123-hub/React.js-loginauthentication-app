import { useState } from "react";
import { auth } from "../firebase"; // Keep auth for user validation
import { CLOUDINARY_UPLOAD_URL, CLOUDINARY_UPLOAD_PRESET } from "../firebase";
import "./Upload.css";

const accessToken = process.env.REACT_APP_FACEBOOK_ACCESS_TOKEN; // Fetch token from .env

const uploadToFacebook = async (imageUrl, message) => {
  if (!accessToken) {
    console.error("❌ Facebook access token is missing!");
    return;
  }

  const userId = "me"; // Upload to logged-in user's profile
  const url = `https://graph.facebook.com/${userId}/photos`;

  const formData = new FormData();
  formData.append("url", imageUrl);
  formData.append("message", message);
  formData.append("access_token", accessToken);

  try {
    const response = await fetch(url, {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    if (data.id) {
      console.log("✅ Facebook Post Success:", data);
      alert("Post uploaded to Facebook successfully!");
    } else {
      console.error("❌ Facebook Upload Failed:", data);
    }
  } catch (error) {
    console.error("❌ Facebook Upload Error:", error);
  }
};

export default function Upload() {
  const [file, setFile] = useState(null);
  const [previewURL, setPreviewURL] = useState("");
  const [description, setDescription] = useState("");
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreviewURL(URL.createObjectURL(selectedFile));
    }
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file first.");
      return;
    }

    const user = auth.currentUser;
    if (!user) {
      alert("You must be logged in to upload files.");
      return;
    }

    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
    formData.append("folder", `uploads/${user.uid}`);

    try {
      console.log("🚀 Uploading to Cloudinary...");
      
      const response = await fetch(CLOUDINARY_UPLOAD_URL, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      console.log("🔍 Cloudinary Response:", data);

      if (data.error) {
        console.error("❌ Cloudinary Upload Error:", data.error);
        alert(`Upload failed: ${data.error.message}`);
        return;
      }

      console.log("✅ File uploaded successfully:", data.secure_url);
      alert("File uploaded successfully!");

      // Upload to Facebook
      await uploadToFacebook(data.secure_url, description);

      // Clear file selection
      setFile(null);
      setPreviewURL("");
      setDescription("");
    } catch (error) {
      console.error("❌ Upload failed:", error);
      alert("Upload failed. Check console for errors.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="upload-container">
      <h2 className="upload-title">📤 Upload Your Media</h2>

      <div className="upload-box">
        <label className="file-input-container">
          <input type="file" accept="image/*" onChange={handleFileChange} className="file-input" />
          <span>📂 Click to select a file</span>
        </label>

        {file && (
          <div className="file-preview">
            <p className="file-name">📄 {file.name}</p>
            {file.type.startsWith("image/") && <img src={previewURL} alt="Preview" className="preview-image" />}
          </div>
        )}

        <textarea
          placeholder="Enter a description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="upload-textarea"
        />

        <button className="upload-button" onClick={handleUpload} disabled={uploading}>
          {uploading ? "Uploading..." : "Upload"}
        </button>
      </div>
    </div>
  );
}
