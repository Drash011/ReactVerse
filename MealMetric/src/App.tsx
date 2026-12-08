import { Outlet, useNavigate } from "react-router";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import { useEffect } from "react";

export default function App() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate("/", { replace: true });
  }, [navigate]);

  return (
    <div>
      <Header />

      <Outlet />

      <Footer />
    </div>
  );
}
