import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Calendar, Mail, Lock, Eye, EyeOff} from "lucide-react";
import { signInWithPopup } from "firebase/auth";
import { FcGoogle } from "react-icons/fc"; // Google logo
import { FaGithub } from "react-icons/fa";


import styles from "./Login.module.css";
import { useForm } from "../../hooks/useForm";
import {
  auth,
  googleProvider,
  githubProvider,
} from "../../firebase/firebase";

function Login() {
  const navigate = useNavigate();
  // State to manage loading and prevent multiple concurrent popup requests
  const [isProcessing, setIsProcessing] = useState(false);

  const {
    form,
    errors,
    touched,
    isValid,
    passwordVisibility,
    handleChange,
    handleBlur,
    handleSubmit,
    togglePasswordVisibility,
  } = useForm({
    initialValues: { email: "", password: "" },
    redirectTo: "/dashboard",
  });

  // Unified social login handler
  const handleSocialLogin = async (provider, providerName) => {
    if (isProcessing) return; // Prevent double-clicks

    setIsProcessing(true);
    try {
      const result = await signInWithPopup(auth, provider);
      localStorage.setItem("user", JSON.stringify(result.user));
      navigate("/dashboard");
    } catch (error) {
      console.error(`${providerName} Login Error:`, error);
      // Ignore the specific error where the user closes the popup
      if (error.code !== "auth/cancelled-popup-request") {
        alert(`${providerName} Login failed: ${error.message}`);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.logoIcon}>
          <Calendar size={24} strokeWidth={2.5} color="#ffffff" />
        </div>
        <h1 className={styles.brandName}>BookingHub</h1>
        <p className={styles.brandSub}>Sign in to manage your bookings</p>
      </div>

      <div className={styles.card}>
        <h2 className={styles.welcomeText}>Welcome Back</h2>

        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Email Address</label>
            <div className={styles.inputWrapper}>
              <Mail className={styles.inputIcon} size={18} />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`${styles.input} ${touched.email && errors.email ? styles.inputError : ""}`}
                placeholder="john@example.com"
              />
            </div>
            {touched.email && errors.email && <p className={styles.errorText}>{errors.email}</p>}
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Password</label>
            <div className={styles.inputWrapper}>
              <Lock className={styles.inputIcon} size={18} />
              <input
                type={passwordVisibility.password ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`${styles.input} ${touched.password && errors.password ? styles.inputError : ""}`}
                placeholder="••••••••"
              />
              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() => togglePasswordVisibility("password")}
              >
                {passwordVisibility.password ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {touched.password && errors.password && <p className={styles.errorText}>{errors.password}</p>}
          </div>

          <button
            type="submit"
            className={styles.signInBtn}
            disabled={isProcessing || (!isValid && Object.keys(touched).length > 0)}
          >
            {isProcessing ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <div className={styles.divider}>
          <span className={styles.dividerLine}></span>
          <span className={styles.dividerText}>or</span>
          <span className={styles.dividerLine}></span>
        </div>

        <div className={styles.socials}>
          <button
            className={styles.socialBtn}
            type="button"
            disabled={isProcessing}
            onClick={() => handleSocialLogin(googleProvider, "Google")}
          >
            <FcGoogle size={18} style={{ marginRight: "8px" }} />
            <span>Google</span>
          </button>

          <button
            className={styles.socialBtn}
            type="button"
            disabled={isProcessing}
            onClick={() => handleSocialLogin(githubProvider, "GitHub")}
          >
            <FaGithub size={18} style={{ marginRight: "8px" }} />
            <span>GitHub</span>
          </button>
        </div>

        <p className={styles.footerText}>
          Don't have an account?{" "}
          <NavLink to="/signup" className={styles.signupLink}>Sign up</NavLink>
        </p>
      </div>
    </div>
  );
}

export default Login;