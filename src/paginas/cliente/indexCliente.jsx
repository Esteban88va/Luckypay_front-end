import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import Perfil from "../../componentes/iu/Perfil";

import Bicicletas from "../../modulos/cliente/componentes/Bicicletas";
import OrdenesServicio from "../../modulos/cliente/componentes/OrdenesServicio";
import HeaderCliente from "../../modulos/cliente/componentes/HeaderCliente";
import TabsCliente from "../../modulos/cliente/componentes/TabsCliente";

import ModalNuevaBicicleta from "../../modulos/cliente/modals/ModalNuevaBicicleta";
import ModalEditarBicicleta from "../../modulos/cliente/modals/ModalEditarBicicleta";
import ModalNuevaOrden from "../../modulos/cliente/modals/ModalNuevaOrden";

export default function ClientDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("profile");

  const [showNewBikeModal, setShowNewBikeModal] = useState(false);
  const [showEditBikeModal, setShowEditBikeModal] = useState(false);
  const [showNewOrderModal, setShowNewOrderModal] = useState(false);

  const [selectedBike, setSelectedBike] = useState(null);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <HeaderCliente
        user={user}
        onLogout={handleLogout}
      />

      <div className="mx-auto max-w-7xl p-6">
        <TabsCliente
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />

        {activeTab === "bikes" && (
          <Bicicletas
            setShowNewBikeModal={setShowNewBikeModal}
            setShowEditBikeModal={setShowEditBikeModal}
            setSelectedBike={setSelectedBike}
          />
        )}

        {activeTab === "orders" && (
          <OrdenesServicio
            setShowNewOrderModal={setShowNewOrderModal}
          />
        )}

        {activeTab === "profile" && <Perfil />}
      </div>

      {showNewBikeModal && (
        <ModalNuevaBicicleta
          onClose={() => setShowNewBikeModal(false)}
        />
      )}

      {showEditBikeModal && (
        <ModalEditarBicicleta
          bike={selectedBike}
          onClose={() => setShowEditBikeModal(false)}
        />
      )}

      {showNewOrderModal && (
        <ModalNuevaOrden
          onClose={() => setShowNewOrderModal(false)}
        />
      )}
    </div>
  );
}