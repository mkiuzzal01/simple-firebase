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
  };
  return <div></div>;
};

export default Sign_In;