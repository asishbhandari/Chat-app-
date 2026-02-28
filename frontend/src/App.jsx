import { useNavigate, Outlet, Route, Routes } from "react-router-dom";
import "./App.css";
import { useEffect } from "react";
import SignUpPage from "./pages/SignUpPage";
import ChatProvider from "./context/ChatProvider";
import DashBoard from "./pages/DashBoard";

const ProtectedRoutes = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  useEffect(() => {
    if (!token) {
      navigate("/");
    }
  }, [navigate, token]);
  if (!token) {
    return null;
  } else {
    return <Outlet />;
  }
};

function App() {
  return (
    <>
      <ChatProvider>
        <Routes>
          <Route path="/" element={<SignUpPage />} />
          <Route path="/dashboard" element={<ProtectedRoutes />}>
            <Route index element={<DashBoard />} />
          </Route>
        </Routes>
      </ChatProvider>
    </>
  );
}

export default App;
