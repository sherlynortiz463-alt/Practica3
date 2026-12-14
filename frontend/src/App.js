import React, { useState, useEffect, useCallback } from 'react';
import './App.css';
import Headers from './components/Headers';
import Footer from './components/Footer';
import Login from './components/Login';
import Main from './components/Main';

const API_URL = 'http://127.0.0.1:8000';

const ADMIN_INICIAL = {
    username: 'admin',
    password: 'admin2010',
    role: 'admin'
};

const CUIDADOS_INICIALES = [
    {
        id: 1,
        titulo: 'Riego por goteo',
        frecuencia: 'Cada 3 días',
        detalle: 'Revisar presión y humedad del suelo por la mañana'
    },
    {
        id: 2,
        titulo: 'Control de plagas',
        frecuencia: 'Semanal',
        detalle: 'Inspeccionar envés de hojas y aplicar preventivo si se requiere'
    }
];

export default function App() {
    const [usuario, setUsuario] = useState(null);
    const [vista, setVista] = useState('cultivos');
    const [idioma, setIdioma] = useState('es');

    const [usuariosDB, setUsuariosDB] = useState(() => {
        const guardados = localStorage.getItem('usuarios_app');
        if (!guardados) return [ADMIN_INICIAL];
        try {
            const parsed = JSON.parse(guardados);
            const existeAdmin = parsed.some((u) => u.username === 'admin');
            return existeAdmin ? parsed : [ADMIN_INICIAL, ...parsed];
        } catch {
            return [ADMIN_INICIAL];
        }
    });

    const [cultivos, setCultivos] = useState([]);

    const [cuidados, setCuidados] = useState(() => {
        const guardados = localStorage.getItem('cuidados_app');
        if (!guardados) return CUIDADOS_INICIALES;
        try {
            return JSON.parse(guardados);
        } catch {
            return CUIDADOS_INICIALES;
        }
    });

    useEffect(() => {
        localStorage.setItem('usuarios_app', JSON.stringify(usuariosDB));
    }, [usuariosDB]);

    useEffect(() => {
        localStorage.setItem('cuidados_app', JSON.stringify(cuidados));
    }, [cuidados]);

    const esAdmin = usuario?.role === 'admin' || usuario?.username === 'admin';

    const cargarCultivosDesdeAPI = useCallback(async (userObj) => {
        if (!userObj) {
            setCultivos([]);
            return;
        }
        try {
            const esRolAdmin = userObj?.role === 'admin' || userObj?.username === 'admin';
            const query =
                !esRolAdmin && userObj?.id_usuario
                    ? `?ide_usuario=${encodeURIComponent(userObj.id_usuario)}`
                    : '';
            const res = await fetch(`${API_URL}/cultivos/${query}`);
            if (!res.ok) return;
            const data = await res.json();
            if (Array.isArray(data)) {
                const normalizados = data.map((item) => ({
                    id: item.ide_cultivo,
                    ide_cultivo: item.ide_cultivo,
                    nombre: item.nombre,
                    variedad: item.tipo || 'Vertical',
                    tipo: item.tipo || 'Vertical',
                    estado: item.estado || 'Activo',
                    fecha: item.fecha,
                    ide_usuario: item.ide_usuario,
                    notas: `Tipo: ${item.tipo || 'Vertical'} · Fecha: ${item.fecha || ''}`
                }));
                setCultivos(normalizados);
            }
        } catch (err) {
            console.error('Error al cargar cultivos desde Django:', err);
        }
    }, []);

    useEffect(() => {
        if (usuario) {
            cargarCultivosDesdeAPI(usuario);
        }
    }, [usuario, cargarCultivosDesdeAPI]);

    const handleLogin = (user) => {
        const rolNormalizado = user?.username === 'admin' ? 'admin' : user?.role || 'user';
        const usuarioNormalizado = {
            ...user,
            username: user?.username || user?.nombreusuario || '',
            role: rolNormalizado
        };
        setUsuario(usuarioNormalizado);
        setVista('cultivos');
    };

    const handleLogout = () => {
        setUsuario(null);
        setCultivos([]);
        setVista('cultivos');
    };

    return (
        <div className="app-container">
            {!usuario ? (
                <Login
                    onLogin={handleLogin}
                    usuariosDB={usuariosDB}
                    setUsuariosDB={setUsuariosDB}
                />
            ) : (
                <>
                    <Headers
                        usuario={usuario.username}
                        rol={usuario.role}
                        esAdmin={esAdmin}
                        vista={vista}
                        setVista={setVista}
                        onLogout={handleLogout}
                        setIdioma={setIdioma}
                        idioma={idioma}
                    />

                    <Main
                        vista={vista}
                        setVista={setVista}
                        idioma={idioma}
                        usuario={usuario}
                        rol={usuario.role}
                        esAdmin={esAdmin}
                        cultivos={cultivos}
                        setCultivos={setCultivos}
                        recargarCultivos={() => cargarCultivosDesdeAPI(usuario)}
                        cuidados={cuidados}
                        setCuidados={setCuidados}
                        usuariosDB={usuariosDB}
                        setUsuariosDB={setUsuariosDB}
                    />

                    <Footer idioma={idioma} />
                </>
            )}
        </div>
    );
}