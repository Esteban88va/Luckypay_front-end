import { createContext, useContext, useState } from "react";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(() => {
    try {
    const usuarioGuardado = sessionStorage.getItem("user");

    return usuarioGuardado ? JSON.parse(usuarioGuardado) : null;
    } catch {
      // Si la información almacenada no es válida,
      // iniciamos sin una sesión activa.

    return null;
    }
});

    const login = (data) => {

    const usuario = {
    id: data.id,
    user: data.user,
    nombreCompleto: data.nombreCompleto,
    roles: data.roles ?? [],
    token: data.token,
    };

    sessionStorage.setItem("user", JSON.stringify(usuario));


    setUser(usuario);
};

    const logout = () => {
    sessionStorage.removeItem("user");

    setUser(null);
};

    const tieneRol = (rol) => {
    return user?.roles?.includes(rol) ?? false;
};

    return (
    <AuthContext.Provider
    value={{
        user,
        login,
        logout,
        tieneRol,
        token: user?.token ?? null,
        isAuthenticated: Boolean(user?.token),
    }}
    >
    {children}
    </AuthContext.Provider>
);
};

export const useAuth = () => {
    const context = useContext(AuthContext);


    if (!context) {
    throw new Error("useAuth debe utilizarse dentro de AuthProvider");
    }

    return context;
};
export default AuthProvider;
