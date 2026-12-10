import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import { Header } from "../../modulos/admin/componentes/Header";
import { Tablas } from "../../modulos/admin/componentes/Tablas";

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("overview");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={handleLogout} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-2xl bg-gradient-to-r from-[#21D196] to-[#1AB57F] p-8 text-white">
          <h2 className="mb-2 text-3xl font-bold">
            Panel de Administración
          </h2>

          <p className="text-lg opacity-90">
            Gestiona usuarios, bicicletas, ventas, inventario y servicios de LuckyPay.
          </p>
        </div>

        <Tablas
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </main>
    </div>
  );
}