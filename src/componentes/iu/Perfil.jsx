import { Mail, Shield, User, UserCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const nombresRoles = {
  ROLE_CLIENTE: "Cliente",
  ROLE_ADMIN: "Administrador",
  ROLE_EMPLEADO: "Empleado",
};

export default function Perfil() {
  const { user } = useAuth();

  if (!user) {
    return <p className="p-6 text-gray-600">No hay una sesión activa.</p>;
  }

  const roles = user.roles ?? [];

  return (
    <section className="w-full max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Encabezado del perfil */}
      <div className="bg-[#21D196] p-6 flex items-center gap-4">
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shrink-0">
          <UserCircle className="w-14 h-14 text-[#21D196]" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-emerald-950">
            {user.nombreCompleto}
          </h2>
          <p className="text-emerald-900">Mi perfil</p>
        </div>
      </div>
      <div className="p-6 space-y-6">
        <h3 className="text-xl font-semibold text-gray-900">
          Información personal
        </h3>
        <div className="flex items-center gap-4">
          <User className="w-6 h-6 text-[#21D196]" />
          <div>
            <p className="text-sm text-gray-500">Identificador</p>
            <p className="font-medium text-gray-900">{user.id}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Mail className="w-6 h-6 text-[#21D196]" />
          <div className="min-w-0">
            <p className="text-sm text-gray-500">
              Usuario o correo electrónico
            </p>
            <p className="font-medium text-gray-900 break-all">{user.user}</p>
          </div>
        </div>

        {/* Roles asignados: map() genera un elemento por cada rol. */}
        <div className="flex items-center gap-4">
          <Shield className="w-6 h-6 text-[#21D196]" />
          <div>
            <p className="text-sm text-gray-500 mb-2">Roles asignados</p>
            <div className="flex flex-wrap gap-2">
              {roles.map((rol) => (
                <span
                  key={rol}
                  className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm"
                >
                  {nombresRoles[rol] ?? rol}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export { Perfil };
