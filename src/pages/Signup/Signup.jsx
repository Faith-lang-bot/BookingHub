import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Calendar, Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { signInWithPopup } from "firebase/auth";
import { FcGoogle } from "react-icons/fc"; // Google logo
import { FaGithub } from "react-icons/fa";


import styles from "./Signup.module.css";
import { useSignup } from "../../hooks/useSignup";
import {
  auth,
  googleProvider,
  githubProvider,
} from "../../firebase/firebase";

function Signup() {
  const navigate = useNavigate();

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
  } = useSignup({
    redirectTo: "/dashboard",
  });

  // 🔵 GOOGLE SIGNUP
  const handleGoogleSignup = async () => {
    try {
      const result = await signInWithPopup(
        auth,
        googleProvider
      );

      localStorage.setItem(
        "user",
        JSON.stringify(result.user)
      );

      navigate("/dashboard");
    } catch (error) {
      console.error("Google Signup Error:", error);
      alert(error.message);
    }
  };

  // 🟣 GITHUB SIGNUP
  const handleGithubSignup = async () => {
    try {
      const result = await signInWithPopup(
        auth,
        githubProvider
      );

      localStorage.setItem(
        "user",
        JSON.stringify(result.user)
      );

      navigate("/dashboard");
    } catch (error) {
      console.error("GitHub Signup Error:", error);
      alert(error.message);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.logoIcon}>
          <Calendar size={24} strokeWidth={2.5} color="#ffffff" />
        </div>

        <h1 className={styles.brandName}>
          BookingHub
        </h1>

        <p className={styles.brandSub}>
          Create your account to get started
        </p>
      </div>

      <div className={styles.card}>
        <h2 className={styles.title}>
          Create Account
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className={styles.formGroup}>
            <label className={styles.label}>
              Full Name
            </label>

            <div className={styles.inputWrapper}>
              <User
                className={styles.inputIcon}
                size={18}
              />

              <input
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`${styles.input} ${
                  touched.fullName &&
                  errors.fullName
                    ? styles.inputError
                    : ""
                }`}
                placeholder="John Doe"
              />
            </div>

            {touched.fullName &&
              errors.fullName && (
                <p className={styles.errorText}>
                  {errors.fullName}
                </p>
              )}
          </div>

          {/* Email */}
          <div className={styles.formGroup}>
            <label className={styles.label}>
              Email Address
            </label>

            <div className={styles.inputWrapper}>
              <Mail
                className={styles.inputIcon}
                size={18}
              />

              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`${styles.input} ${
                  touched.email &&
                  errors.email
                    ? styles.inputError
                    : ""
                }`}
                placeholder="john@example.com"
              />
            </div>

            {touched.email && errors.email && (
              <p className={styles.errorText}>
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className={styles.formGroup}>
            <label className={styles.label}>
              Password
            </label>

            <div className={styles.inputWrapper}>
              <Lock
                className={styles.inputIcon}
                size={18}
              />

              <input
                name="password"
                type={
                  passwordVisibility.password
                    ? "text"
                    : "password"
                }
                value={form.password}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`${styles.input} ${
                  touched.password &&
                  errors.password
                    ? styles.inputError
                    : ""
                }`}
                placeholder="••••••••"
              />

              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() =>
                  togglePasswordVisibility(
                    "password"
                  )
                }
              >
                {passwordVisibility.password ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            {touched.password &&
              errors.password && (
                <p className={styles.errorText}>
                  {errors.password}
                </p>
              )}
          </div>

          {/* Confirm Password */}
          <div className={styles.formGroup}>
            <label className={styles.label}>
              Confirm Password
            </label>

            <div className={styles.inputWrapper}>
              <Lock
                className={styles.inputIcon}
                size={18}
              />

              <input
                name="confirmPassword"
                type={
                  passwordVisibility.confirmPassword
                    ? "text"
                    : "password"
                }
                value={form.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`${styles.input} ${
                  touched.confirmPassword &&
                  errors.confirmPassword
                    ? styles.inputError
                    : ""
                }`}
                placeholder="••••••••"
              />

              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() =>
                  togglePasswordVisibility(
                    "confirmPassword"
                  )
                }
              >
                {passwordVisibility.confirmPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>

            {touched.confirmPassword &&
              errors.confirmPassword && (
                <p className={styles.errorText}>
                  {errors.confirmPassword}
                </p>
              )}
          </div>

          {/* Terms */}
          <div className={styles.termsRow}>
            <input
              type="checkbox"
              name="agreeTerms"
              id="terms"
              checked={form.agreeTerms}
              onChange={handleChange}
              onBlur={handleBlur}
              className={styles.checkbox}
            />

            <label
              htmlFor="terms"
              className={styles.termsLabel}
            >
              I agree to the{" "}
              <span className={styles.link}>
                Terms of Service
              </span>{" "}
              and{" "}
              <span className={styles.link}>
                Privacy Policy
              </span>
            </label>
          </div>

          <button
            type="submit"
            className={styles.submitBtn}
            disabled={
              !isValid &&
              Object.keys(touched).length > 0
            }
          >
            Create Account
          </button>
        </form>

        {/* SOCIAL LOGIN */}
        <div className={styles.divider}>
          <div className={styles.line}></div>
          <span className={styles.dividerText}>
            or
          </span>
          <div className={styles.line}></div>
        </div>

        <div className={styles.socials}>
          <button
            className={styles.socialBtn}
            type="button"
            onClick={handleGoogleSignup}
          >
            <FcGoogle size={18} style={{ marginRight: "8px" }} />
            Google
          </button>

          <button
            className={styles.socialBtn}
            type="button"
            onClick={handleGithubSignup}
          >
            <FaGithub size={18} style={{ marginRight: "8px" }} />
            GitHub
          </button>
        </div>

        <p className={styles.footerText}>
          Already have an account?{" "}
          <NavLink
            to="/login"
            className={styles.link}
          >
            Sign in
          </NavLink>
        </p>
      </div>
    </div>
  );
}

export default Signup;