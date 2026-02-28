import { useState } from "react";
import Login from "../components/Login";
import SignUp from "../components/SignUp";

const SignUpPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  return (
    <div className="Container">
      <div
        className="div_container"
        style={{
          backgroundColor: "#f94747",
          color: "white",
          textAlign: "center",
        }}
      >
        Chat App
      </div>
      <div className="div_container">
        <div style={{ width: "100%", display: "flex" }}>
          <button
            onClick={() => setIsLogin(true)}
            style={{
              backgroundColor: isLogin ? "#f94747" : "white",
              color: isLogin ? "white" : "black",
            }}
            className="loginSignUp"
          >
            Login
          </button>
          <button
            onClick={() => setIsLogin(false)}
            style={{
              backgroundColor: !isLogin ? "#f94747" : "white",
              color: !isLogin ? "white" : "black",
            }}
            className="loginSignUp"
          >
            SignUp
          </button>
        </div>
        {isLogin ? (
          <div className="loginSignUpDiv">
            <Login />
          </div>
        ) : (
          <div className="loginSignUpDiv">
            <SignUp changeToLogin={setIsLogin} />
          </div>
        )}
      </div>
    </div>
  );
};

export default SignUpPage;
