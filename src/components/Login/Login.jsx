// import { GithubAuthProvider, GoogleAuthProvider, getAuth, signInWithPopup, signOut } from "firebase/auth";
// import app from "../../firebase/firebase.init";
// import { useState } from "react";

// const Login = () => {
//   const auth = getAuth(app);
//   const googleAuth = new GoogleAuthProvider();
//   const githubAuth = new GithubAuthProvider();
//   const [user, setUser] = useState(null);

//   const handleLoginGoogle = () => {
//     signInWithPopup(auth, googleAuth)
//       .then((result) => {
//         const user = result.user;
//         setUser(user);
//         console.log(user);
//       })
//       .catch((error) => {
//         console.log(error);
//       });
//   };

//   const handleLoginGithub = ()=>{
//     signInWithPopup(auth,githubAuth)
//     .then(result=>{
//         const user = result.user;
//         setUser(user);
//         console.log(user)
//     })
//     .catch(error=>{
//         console.log(error);
//     })
//   }
//   const handleLogOut = () => {
//     signOut(auth)
//       .then((result) => {
//         setUser(null);
//         console.log(result);
//       })
//       .catch((error) => {
//         console.log(error);
//       });
//   };

// export default Login;