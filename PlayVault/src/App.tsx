
import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router";
import Sidebar from "./Components/Sidebar";
import Footer from "./Components/Footer";
import Topbar from "./Components/Topbar";

export default function App() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    navigate("/home");
  }, [navigate]);

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-[#F5F6FA]">

      <Sidebar isOpen={sidebarOpen} />

      <div
        className={`flex min-h-screen flex-col transition-all duration-500 ${
          sidebarOpen ? "ml-64.5" : "ml-19"
        }`}
      >

        <Topbar onMenuClick={toggleSidebar} />

        <main className="min-h-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>

        <Footer />

      </div>
    </div>
  );
}
