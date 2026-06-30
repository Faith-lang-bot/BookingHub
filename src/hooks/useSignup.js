import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebase";

// Decoupled specific signup validation rules
const runSignupValidation = (values) => {
  const errors = {};
  if (!values.fullName?.trim()) {
    errors.fullName = "Full name is required";
  }
  if (!values.email?.includes("@")) {
    errors.email = "Invalid email address";
  }
  if (!values.password || values.password.length < 6) {
    errors.password = "Password must be at least 6 chars";
  }
  if (values.password !== values.confirmPassword) {
    errors.confirmPassword = "Passwords do not match";
  }
  if (!values.agreeTerms) {
    errors.agreeTerms = "Required";
  }
  return errors;
};

export function useSignup({ redirectTo }) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });
  
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [passwordVisibility, setPasswordVisibility] = useState({
    password: false,
    confirmPassword: false,
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const nextValue = type === "checkbox" ? checked : value;

    // Secure local variable to prevent race conditions during real-time validation updates
    const updatedForm = { ...form, [name]: nextValue };
    setForm(updatedForm);
    
    setErrors(runSignupValidation(updatedForm));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(runSignupValidation(form));
  };

  const togglePasswordVisibility = (field) => {
    setPasswordVisibility((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Explicitly focus and touch all nodes to intercept outstanding layout bugs
    const allTouched = Object.keys(form).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    const validationErrors = runSignupValidation(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
  try {
    const userCredential =
      await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

    console.log("User created:", userCredential.user);

    if (redirectTo) {
      navigate(redirectTo);
    }
  } catch (error) {
    console.error(error);

    if (error.code === "auth/email-already-in-use") {
      alert("This email is already registered.");
    } else if (error.code === "auth/weak-password") {
      alert("Password is too weak.");
    } else {
      alert(error.message);
    }
  }
}
  };

  const isValid = Object.keys(errors).length === 0;

  return {
    form,
    errors,
    touched,
    isValid,
    passwordVisibility,
    handleChange,
    handleBlur,
    handleSubmit,
    togglePasswordVisibility,
  };
}