import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import AuthForm from "./AuthForm";
import Dashboard from "./components/Dashboard";
import Upload from "./components/Upload";
import Sidebar from "./components/Sidebar";
import { auth, storage } from "./firebase"; // Import Firebase auth & storage
import { ref, uploadBytes } from "firebase/storage";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // Function to test file upload
  async function testUpload() {
    const fileRef = ref(storage, "test-file.txt");
    const fileData = new Blob(["Hello, Firebase!"], { type: "text/plain" });

    try {
      await uploadBytes(fileRef, fileData);
      console.log("✅ File uploaded successfully!");
    } catch (error) {
      console.error("❌ Upload error:", error);
    }
  }

  return (
    <Router>
      {user ? (
        <div className="app-container">
          <Sidebar />
          <div className="main-content">
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/upload" element={<Upload />} />
              <Route path="*" element={<Navigate to="/dashboard" />} />
            </Routes>
            {/* Upload Test Button */}
            <button onClick={testUpload} style={{ margin: "20px", padding: "10px" }}>
              Upload Test File
            </button>
          </div>
        </div>
      ) : (
        <Routes>
          <Route path="/" element={<AuthForm />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      )}
    </Router>
  );
}

export default App;
