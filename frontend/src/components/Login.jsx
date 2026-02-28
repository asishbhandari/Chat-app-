import { useContext, useState } from "react";
import FloatingLabelInput from "./FloatingLabelInput";
import { Base_Url } from "../utils/constants";
import { toast, Zoom } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { ChatContext } from "../context/ChatProvider";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  let navigate = useNavigate();
  const { setUser } = useContext(ChatContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    let formErrors = {};
    if (email.trim() === "") formErrors.email = "Email is required";
    else if (!/^[a-zA-z][\w]+@[a-zA-Z]+\.[a-z]{2,3}$/.test(email))
      formErrors.email = "Not A valid email address";
    if (password.trim() === "") formErrors.password = "Password is required";
    setError(formErrors);
    setLoading(true);
    if (Object.keys(formErrors).length === 0) {
      try {
        const response = await fetch(`${Base_Url}/api/user/login`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        });
        const data = await response.json();
        // console.log(data);
        if (data?.authUser) {
          toast.success(data?.message, { transition: Zoom });
          setUser(data?.authUser);
          localStorage.setItem("userInfo", JSON.stringify(data?.authUser));
          localStorage.setItem("token", data?.authUser?.token);
          navigate("/dashboard");
        } else toast.error(data.message);
      } catch (error) {
        toast.error(error.message, { transition: Zoom });
      }
    }
    setLoading(false);
  };

  return (
    <div>
      <form className="inputForm">
        <FloatingLabelInput label={"Email"} value={email} onChange={setEmail} />
        {error && error.email && <p>{error.email}</p>}
        <FloatingLabelInput
          label={"Password"}
          type="password"
          value={password}
          onChange={setPassword}
        />
        {error && error.password && <p>{error.password}</p>}
        {loading && <span className="spinner"></span>}
        <button
          type="submit"
          style={{ marginTop: "0.5rem" }}
          onClick={handleSubmit}
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
