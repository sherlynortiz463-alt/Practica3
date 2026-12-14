import React, { useState } from "react";

export default function Registro({ onVolverLogin, onRegistroExitoso }) {
  const [nombre, setNombre] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [telefono, setTelefono] = useState("");
  const [nombreusuario, setNombreusuario] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMensaje("");
    setCargando(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/register/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          apellidos,
          telefono,
          nombreusuario,
          contraseña,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "No se pudo registrar el usuario.");
        return;
      }

      setMensaje(data.mensaje || "Usuario registrado con éxito.");
      setNombre("");
      setApellidos("");
      setTelefono("");
      setNombreusuario("");
      setContraseña("");

      if (onRegistroExitoso) {
        onRegistroExitoso(data);
      }
    } catch {
      setError("No se pudo conectar con el servidor de Django.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="registro-container">
      <h2>Crear cuenta</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nombre:</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Apellidos:</label>
          <input
            type="text"
            value={apellidos}
            onChange={(e) => setApellidos(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Teléfono:</label>
          <input
            type="text"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
          />
        </div>

        <div>
          <label>Usuario:</label>
          <input
            type="text"
            value={nombreusuario}
            onChange={(e) => setNombreusuario(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Contraseña:</label>
          <input
            type="password"
            value={contraseña}
            onChange={(e) => setContraseña(e.target.value)}
            required
          />
        </div>

        {error && <p className="error">{error}</p>}
        {mensaje && <p className="exito">{mensaje}</p>}

        <button type="submit" disabled={cargando}>
          {cargando ? "Registrando..." : "Registrar"}
        </button>

        {onVolverLogin && (
          <button type="button" onClick={onVolverLogin}>
            Volver al Login
          </button>
        )}
      </form>
    </div>
  );
}