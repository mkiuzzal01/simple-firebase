import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  updateProfile,
} from "firebase/auth";
import auth from "../../firebase.config/firebase.config";
import { useState } from "react";
import { FiEye } from "react-icons/fi";
import { LuEyeOff } from "react-icons/lu";
import { Link } from "react-router-dom";

const Sign_In = () => {
  const [signInError, setSignInError] = useState("");
  const [signInSuccess, setSignInSuccess] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handelSignIn = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const name = e.target.name.value;
    const password = e.target.password.value;
    const accept = e.target.Terms.checked;
    setSignInError("");
    setSignInSuccess("");

    // validation password
    if (password.length < 6) {
      setSignInError("Password should be at least 6 characters or longer");
      return;
    } else if (!/[A-Z]/.test(password)) {
      setSignInError("Should be use at least one Upper Case");
      return;
    } else if (!accept) {
      setSignInError("Accept Terms and condition");
      return;
    }

  };
  return <div></div>;
};

export default Sign_In;