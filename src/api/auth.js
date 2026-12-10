import {login} from "../api/auth";

export const LoginUsuario = async(credenciales) => {
    const payload = {
        username: credenciales.username.trim(),
        password: credenciales.password
    };
    return await login(payload);
}