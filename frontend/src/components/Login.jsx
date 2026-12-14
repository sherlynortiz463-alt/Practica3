import React, { useState } from 'react';

const API_URL = 'http://127.0.0.1:8000';

export default function Login({ onLogin }) {
    const [isRegistering, setIsRegistering] = useState(false);
    const [isRecovering, setIsRecovering] = useState(false);
    const [usuario, setUsuario] = useState('');
    const [password, setPassword] = useState('');
    const [nuevaPassword, setNuevaPassword] = useState('');
    const [error, setError] = useState('');
    const [exito, setExito] = useState('');
    const [cargando, setCargando] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setExito('');

        const usuarioLimpio = usuario.trim();

        if (isRecovering) {
            if (!usuarioLimpio || !nuevaPassword) {
                setError('Por favor, rellene todos los campos.');
                return;
            }
            if (usuarioLimpio === 'admin') {
                setError('La contraseña del administrador no se puede restablecer aquí.');
                return;
            }
            setError('La recuperación de contraseña aún no está conectada al servidor.');
            return;
        }

        if (!usuarioLimpio || !password) {
            setError('Por favor, rellene todos los campos.');
            return;
        }

        setCargando(true);
        try {
            if (isRegistering) {
                const res = await fetch(`${API_URL}/register/`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        nombre: usuarioLimpio,
                        apellidos: '',
                        telefono: '',
                        nombreusuario: usuarioLimpio,
                        contraseña: password
                    })
                });

                const data = await res.json();

                if (!res.ok) {
                    setError(data.error || 'No se pudo registrar el usuario.');
                    return;
                }

                setExito('¡Usuario registrado con éxito! Ya puedes ingresar.');
                setUsuario('');
                setPassword('');
                setIsRegistering(false);
            } else {
                const res = await fetch(`${API_URL}/login/`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        nombreusuario: usuarioLimpio,
                        contraseña: password
                    })
                });

                const data = await res.json();

                if (!res.ok) {
                    setError(data.error || 'La contraseña o usuario no coincide con nuestros registros');
                    return;
                }

                const usernameFinal = data.username || data.nombreusuario || usuarioLimpio;
                const rolFinal = usernameFinal === 'admin' ? 'admin' : data.role || 'user';

                onLogin({
                    id_usuario: data.id_usuario,
                    nombre: data.nombre,
                    apellidos: data.apellidos,
                    telefono: data.telefono,
                    username: usernameFinal,
                    nombreusuario: usernameFinal,
                    role: rolFinal
                });
            }
        } catch {
            setError('No se pudo conectar con el servidor de Django (127.0.0.1:8000).');
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-box">
                <h2>
                    {isRecovering
                        ? 'Recuperar Contraseña'
                        : isRegistering
                        ? 'Crear Usuario'
                        : 'Inicia Sesión'}
                </h2>

                {error && <div className="error-msg">{error}</div>}
                {exito && <div className="success-msg">{exito}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Usuario:</label>
                        <input
                            type="text"
                            value={usuario}
                            onChange={(e) => setUsuario(e.target.value)}
                            required
                        />
                    </div>

                    {isRecovering ? (
                        <div className="input-group">
                            <label>Nueva Contraseña:</label>
                            <input
                                type="password"
                                value={nuevaPassword}
                                onChange={(e) => setNuevaPassword(e.target.value)}
                                required
                            />
                        </div>
                    ) : (
                        <div className="input-group">
                            <label>Contraseña:</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    )}

                    <button type="submit" className="btn" disabled={cargando}>
                        {cargando
                            ? 'Procesando...'
                            : isRecovering
                            ? 'Actualizar Contraseña'
                            : isRegistering
                            ? 'Registrar'
                            : 'Ingresar'}
                    </button>
                </form>

                {isRecovering ? (
                    <button
                        type="button"
                        className="btn btn-secondary"
                        disabled={cargando}
                        onClick={() => {
                            setIsRecovering(false);
                            setError('');
                            setExito('');
                            setNuevaPassword('');
                        }}
                    >
                        Volver al Login
                    </button>
                ) : (
                    <>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            disabled={cargando}
                            onClick={() => {
                                setIsRegistering(!isRegistering);
                                setError('');
                                setExito('');
                            }}
                        >
                            {isRegistering ? 'Volver al Login' : 'Usuario Nuevo'}
                        </button>

                        {!isRegistering && (
                            <button
                                type="button"
                                className="btn btn-secondary"
                                disabled={cargando}
                                style={{ marginTop: '8px' }}
                                onClick={() => {
                                    setIsRecovering(true);
                                    setError('');
                                    setExito('');
                                    setPassword('');
                                }}
                            >
                                Recuperar Contraseña
                            </button>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}