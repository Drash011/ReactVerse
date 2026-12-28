import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import { ToastContainer } from "react-toastify";

export default function App() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate("/home");
  }, [navigate]);

  return (
    <>
      <div className="flex  flex-col bg-[#f8f9ff]">
        <Header />

        <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 sm:px-8 lg:px-10 lg:py-12">
          <Outlet />
          <ToastContainer/>
        </main>

        <Footer />
      </div>
    </>
  );
}
