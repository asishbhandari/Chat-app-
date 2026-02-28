import { useState } from "react";
import { toast, Zoom } from "react-toastify";
import FloatingLabelInput from "./FloatingLabelInput";
import { Base_Url } from "../utils/constants";

const SignUp = ({ changeToLogin }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [image, setImage] = useState("");
  const [imageLoading, setImageLoading] = useState(false);
  const [error, setError] = useState(null);

  const uploadImage = async (e) => {
    let pic = e.target.files[0];
    if (!pic) return;
    setImageLoading(true);
    let formData = new FormData();
    formData.append("file", pic);
    formData.append("upload_preset", "chatApp");
    formData.append("cloud_name", "dg9tlxiix");
    try {
      const data = await fetch(
        "https://api.cloudinary.com/v1_1/dg9tlxiix/image/upload",
        {
          method: "POST",
          body: formData,
        }
      );
      const response = await data.json();
      setImage(response.secure_url);
      toast.success("Image uploaded", { transition: Zoom });
    } catch (error) {
      toast.error(error.message, { transition: Zoom });
    } finally {
      setImageLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setImageLoading(true);
    let formErrors = {};
    if (name.trim() === "") formErrors.name = "Name is required";
    if (email.trim() === "") formErrors.email = "Email is required";
    else if (!/^[a-zA-z][\w]+@[a-zA-Z]+\.[a-z]{2,3}$/.test(email))
      formErrors.email = "Not A valid email address";
    if (password.trim() === "") formErrors.password = "Password is required";
    if (confirmPassword !== password)
      formErrors.confirmPassword = " Password does not Match";

    setError(formErrors);
    if (Object.keys(formErrors).length === 0) {
      try {
        const response = await fetch(`${Base_Url}/api/user/signup`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
            image,
          }),
        });
        if (response)
          toast.success("Successfully registered user now login", {
            transition: Zoom,
          });
        changeToLogin(true);
      } catch (error) {
        toast.error(error.message, { transition: Zoom });
      }
    }
    setImageLoading(false);
  };
  return (
    <div>
      <form className="inputForm">
        <FloatingLabelInput
          label={"Name"}
          value={name}
          onChange={setName}
          error={error?.name}
        />
        {error && error.name && <p>{error.name}</p>}
        <FloatingLabelInput
          label={"Email"}
          value={email}
          onChange={setEmail}
          error={error?.email}
        />
        {error && error.email && <p>{error.email}</p>}
        <FloatingLabelInput
          label={"Password"}
          type="password"
          value={password}
          onChange={setPassword}
          error={error?.password}
        />
        {error && error.password && <p>{error.password}</p>}

        <FloatingLabelInput
          label={"Confirm Password"}
          type="password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          error={error?.password}
        />
        {error && error.confirmPassword && <p>{error.confirmPassword}</p>}

        <label>Profile Image:</label>
        <input type="file" onChange={uploadImage} />
        {imageLoading && <span className="spinner"></span>}
        <button
          type="submit"
          style={{ marginTop: "0.5rem" }}
          onClick={handleSubmit}
        >
          SignUp
        </button>
      </form>
    </div>
  );
};

export default SignUp;
