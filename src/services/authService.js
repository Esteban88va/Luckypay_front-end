const API_URL = "http://localhost:8080/auth/login";

export async function loginUsuario(data) {
  let res;

  try {
    res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
  } catch {
    const error = new Error("Error de conexión con el servidor");
    error.unavailable = true; // lo usa LoginPage para mostrar "servicio no disponible"
    throw error;
  }

  const json = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(json.message || json.mensaje || "Error en login");
  }

  return json;
}