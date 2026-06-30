import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {auth, signInWithEmailAndPassword} from "../firebase/firebase";


// Centralized validation engine tucked safely inside logic layer
const runValidation = (values) => {
  const errors = {};
  if (!values.email) {
    errors.email = "Email is required";
  } else if (!values.email.includes("@")) {
    errors.email = "Invalid email address";
  }

  if (!values.password) {
    errors.password = "Password is required";
  }
  return errors;
};

export function useForm({ initialValues, redirectTo }) {
  const [form, setForm] = useState(initialValues);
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

    const updatedForm = { ...form, [name]: nextValue };
    setForm(updatedForm);
    
    // Validates dynamically on each keypress cleanly
    setErrors(runValidation(updatedForm));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(runValidation(form));
  };

  const togglePasswordVisibility = (field) => {
    setPasswordVisibility((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const allTouched = Object.keys(form).reduce((acc, key) => {
    acc[key] = true;
    return acc;
  }, {});

  setTouched(allTouched);

  const validationErrors = runValidation(form);
  setErrors(validationErrors);

  if (Object.keys(validationErrors).length > 0) {
    return;
  }

  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      form.email,
      form.password
    );

    localStorage.setItem(
      "user",
      JSON.stringify(userCredential.user)
    );

    if (redirectTo) {
      navigate(redirectTo);
    }
  } catch (error) {
    alert(error.message);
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