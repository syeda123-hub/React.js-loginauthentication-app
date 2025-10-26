import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, facebookProvider, signInWithPopup } from "./firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  fetchSignInMethodsForEmail,
} from "firebase/auth";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import "./AuthForm.css";
import "./style.css";

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ email: "", password: "", name: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [resetEmail, setResetEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);
  const [showResetForm, setShowResetForm] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(""); // Clear error when typing
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password, confirmPassword } = formData;

    const passwordRegex = /^(?=.*\d).{12,}$/;
    if (!passwordRegex.test(password)) {
      setError("Password must be at least 12 characters long and contain at least one number.");
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const emailLower = email.trim().toLowerCase();

      if (isLogin) {
        await signInWithEmailAndPassword(auth, emailLower, password);
        alert("Login Successful!");
        navigate("/upload");
      } else {
        await createUserWithEmailAndPassword(auth, emailLower, password);
        alert("Signup Successful!");
        setIsLogin(true);
        setFormData({ email: "", password: "", name: "", confirmPassword: "" });
      }
    } catch (err) {
      if (err.code === "auth/weak-password") {
        setError("Password should be at least 6 characters.");
      } else if (err.code === "auth/email-already-in-use") {
        setError("This email is already in use.");
      } else if (err.code === "auth/invalid-email") {
        setError("Invalid email format.");
      } else {
        setError(err.message);
      }
    }
  };

  const handleFacebookLogin = async () => {
    try {
      const result = await signInWithPopup(auth, facebookProvider);
      alert(`Welcome ${result.user.displayName || "User"}!`);
      navigate("/Dashboard");
    } catch (err) {
      console.error("Facebook Login Error:", err);
      setError("Facebook login failed. Try again.");
    }
  };

  // ✅ Fixed Password Reset Function
  const handlePasswordReset = async () => {
    if (!resetEmail) {
      setError("Please enter a valid email!");
      return;
    }

    try {
      const emailLower = resetEmail.trim().toLowerCase();
      const methods = await fetchSignInMethodsForEmail(auth, emailLower);

      if (methods.length === 0) {
        setError("No user found with this email.");
        return;
      }

      await sendPasswordResetEmail(auth, emailLower);
      setResetSent(true);
      setError("");
    } catch (err) {
      if (err.code === "auth/invalid-email") {
        setError("Invalid email format.");
      } else if (err.code === "auth/missing-android-pkg-name" || err.code === "auth/missing-ios-bundle-id") {
        setError("Password reset failed due to configuration issue.");
      } else {
        setError(err.message);
      }
    }
  };

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setFormData({ email: "", password: "", name: "", confirmPassword: "" });
    setError("");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>{isLogin ? "Login" : "Sign Up"}</h2>
        {error && <p className="error-message">{error}</p>}

        {showResetForm ? (
          <>
            <input
              type="email"
              placeholder="Enter your email"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              className="auth-input"
            />
            <button className="auth-button" onClick={handlePasswordReset}>
              Send Reset Link
            </button>
            {resetSent && <p className="success-message">Reset link sent! Check your email.</p>}
            <p className="auth-footer">
              Back to <span className="auth-toggle" onClick={() => setShowResetForm(false)}>Login</span>
            </p>
          </>
        ) : (
          <>
            {!isLogin && (
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                className="auth-input"
              />
            )}

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="auth-input"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="auth-input"
            />

            {!isLogin && (
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="auth-input"
              />
            )}

            <button className="auth-button" onClick={handleSubmit}>
              {isLogin ? "Login" : "Sign Up"}
            </button>

            {isLogin && (
              <p className="auth-forgot" onClick={() => setShowResetForm(true)}>
                Forgot Password?
              </p>
            )}

            <p className="auth-footer">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <span className="auth-toggle" onClick={toggleAuthMode}>
                {isLogin ? "Sign Up" : "Login"}
              </span>
            </p>

            <div className="social-login">
              <p>Or continue with</p>
              <div className="social-icons">
                <button onClick={handleFacebookLogin} className="social-btn">
                  <FaFacebook size={30} className="text-blue-600 hover:text-blue-800" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
