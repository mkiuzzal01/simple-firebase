import {sendPasswordResetEmail, signInWithEmailAndPassword} from "firebase/auth";
import auth from "../../firebase.config/firebase.config";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";

const Sign_Up = () => {
  const [signSuccess,setSignInSuccess] = useState('');
  const [error,setError] = useState('');
  const emailRef = useRef(null)
  const handleSignIn = e =>{
    
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    setSignInSuccess('');
    setError('');

    signInWithEmailAndPassword(auth,email,password)
    .then((result)=>{
      console.log(result)
      if(result.user.emailVerified){
        setSignInSuccess('Sign in Successfully')
      }else{
        setError('Please Verify Your Email')
      }
      }
    )
    .catch(error =>{
      setError(error.message)
      }
    )
  }

  //Forget Password Verify
  const handleResetPass = e =>{
    e.preventDefault();
    const email = emailRef.current.value
    setSignInSuccess('');
    setError('');
    if(!email){
      setError('Give me Email');
      return
    }else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      setError('Please Give a Valid Email');
      return
    }else{
      console.log(email)
      sendPasswordResetEmail(auth,email)
      .then(()=>{
        setSignInSuccess('Password reset email sent!');
      })
      .catch((error)=>{
        setError(error.message)
      })
    }
    
  }
  return <div></div>;
};

export default Sign_Up;