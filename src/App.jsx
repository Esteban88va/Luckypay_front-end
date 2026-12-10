import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";

// ======================================================
// PÁGINAS PÚBLICAS
// ======================================================

import Home from "./Home";
import LoginPage from "./paginas/LoginPage";
import RegistroUser from "./paginas/RegistroUser";

// ======================================================
// COMPONENTE DE PROTECCIÓN DE RUTAS
// ======================================================

import ProtectedRoute from "./routes/ProtectedRoute";

// ======================================================
// MÓDULOS DE LA APLICACIÓN
// ======================================================

import AdminDashboard from "./paginas/admin/indexAdmin";
import ClientDashboard from "./paginas/cliente/index.Cliente";

function App() {
return (
    <Routes>

    <Route path="/" element={<Home />} />

    <Route path="/login" element={<LoginPage />} />

    <Route path="/registro" element={<RegistroUser />} />

    <Route
        path="/admin"
        element={
        <ProtectedRoute role="ROLE_ADMIN">
            <AdminDashboard />
        </ProtectedRoute>
        }
    />

    <Route
        path="/cliente"
        element={
        <ProtectedRoute role="ROLE_CLIENTE">
            <ClientDashboard />
        </ProtectedRoute>
        }
    />
    <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
);
}

export default App;
