import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Invoices from "./pages/Invoices";
import Estimates from "./pages/Estimates";
import Clients from "./pages/Clients";
import NavBar from "./components/NavBar";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const renderPage = () => {
    switch (page) {
      case "invoices": return <Invoices />;
      case "estimates": return <Estimates />;
      case "clients": return <Clients />;
      default: return <Dashboard />;
    }
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar setPage={setPage} />
      <main className="p-6">{renderPage()}</main>
    </div>
  );
}
