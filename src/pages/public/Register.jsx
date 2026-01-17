import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { requestVerificationCode, verifyAndRegister, login } from '../../services/authService'; 
import Header from '../../components/public/Header';
import Footer from '../../components/public/Footer';

const Register = () => {
    const [step, setStep] = useState(1); 
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        fullName: '',
        phone: '',
        roleId: 1
    });
    const [verificationCode, setVerificationCode] = useState(''); 
    
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login: authLogin, isAuthenticated } = useAuth();
    const navigate = useNavigate();

    if (isAuthenticated) {
        navigate('/tienda');
        return null;
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRequestCode = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await requestVerificationCode(formData); 
            setLoading(false);
            setStep(2);
        } catch (err) {
            setError(err.message || 'Error al solicitar código.');
            setLoading(false);
        }
    };

    const handleVerifyAndRegister = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await verifyAndRegister(formData.email, verificationCode, formData); 
            
            const loginData = await login(formData.username, formData.password);
            authLogin(loginData.token, loginData.user);
            navigate('/tienda');
        } catch (err) {
             setError(err.message || 'Error al verificar o registrar.');
        } finally {
            setLoading(false);
        }
    };
    
    return (
        <div className="min-h-screen flex flex-col bg-gray-50 text-gray-700">
            <Header />
            <div className="w-full flex-grow">
                <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg border border-gray-200 p-8 my-8">
                    <div>
                        <h2 className="text-center text-3xl font-extrabold text-rose-300"> {/* Titulo dinamico */}
                            {step === 1 ? 'Crea tu Cuenta' : 'Verifica tu Correo'}
                        </h2>
                    </div>

                    {/* FORMULARIO PASO 1: Datos del Usuario */}
                    {step === 1 && (
                        <form className="mt-8 space-y-6" onSubmit={handleRequestCode}>
                            {/* --- Inputs --- */}
                            <div className="rounded-md shadow-sm -space-y-px">
                            {/* Input Username */}
                            <div>
                                <label htmlFor="username" className="sr-only">Usuario</label>
                                <input id="username" name="username" type="text" required
                                    className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-rose-400 focus:border-rose-400 focus:z-10 sm:text-sm"
                                    placeholder="Usuario" value={formData.username} onChange={handleChange} />
                            </div>
                            {/* Input Email */}
                             <div>
                                <label htmlFor="email" className="sr-only">Email</label>
                                <input id="email" name="email" type="email" required
                                    className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-rose-400 focus:border-rose-400 focus:z-10 sm:text-sm"
                                    placeholder="Email" value={formData.email} onChange={handleChange} />
                            </div>
                            {/* Input Password */}
                             <div>
                                <label htmlFor="password" className="sr-only">Contraseña</label>
                                <input id="password" name="password" type="password" required
                                    className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-rose-400 focus:border-rose-400 focus:z-10 sm:text-sm"
                                    placeholder="Contraseña" value={formData.password} onChange={handleChange} />
                            </div>
                             {/* Input Full Name */}
                             <div>
                                <label htmlFor="fullName" className="sr-only">Nombre Completo</label>
                                <input id="fullName" name="fullName" type="text" required
                                    className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-rose-400 focus:border-rose-400 focus:z-10 sm:text-sm"
                                    placeholder="Nombre Completo" value={formData.fullName} onChange={handleChange} />
                            </div>
                            {/* Input Phone */}
                            <div>
                                <label htmlFor="phone" className="sr-only">Teléfono</label>
                                <input id="phone" name="phone" type="tel" 
                                    className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-rose-400 focus:border-rose-400 focus:z-10 sm:text-sm"
                                    placeholder="Teléfono (Opcional)" value={formData.phone} onChange={handleChange} />
                            </div>
                            </div>

                            {/* Mensaje de Error */}
                            {error && <p className="text-red-500 text-sm text-center pt-2">{error}</p>}

                            {/* Botón de Envío (Paso 1) */}
                            <div>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="mt-4 group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-emerald-400 hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50"
                                >
                                    {loading ? 'Enviando...' : 'Enviar Código'}
                                </button>
                            </div>
                            {/* Enlace a Login */}
                            <div className="text-center text-sm">
                                <Link to="/login" className="font-medium text-rose-500 hover:text-rose-600">
                                    ¿Ya tienes cuenta? Inicia sesión
                                </Link>
                            </div>
                        </form>
                    )}

                    {/* FORMULARIO PASO 2: Código de Verificación */}
                    {step === 2 && (
                        <form className="mt-8 space-y-6" onSubmit={handleVerifyAndRegister}>
                            <p className="text-center text-sm text-gray-600">
                                Ingresa el código de 4 dígitos enviado a <span className="font-medium">{formData.email}</span>.
                            </p>
                            {/* Input del Código */}
                            <div>
                                <label htmlFor="verificationCode" className="sr-only">Código de Verificación</label>
                                <input
                                    id="verificationCode"
                                    name="verificationCode"
                                    type="text" 
                                    required
                                    maxLength="4"
                                    className="appearance-none rounded relative block w-full px-3 py-4 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-rose-400 focus:border-rose-400 focus:z-10 sm:text-lg text-center tracking-[1em]" // Estilo para código
                                    placeholder="----"
                                    value={verificationCode}
                                    onChange={(e) => setVerificationCode(e.target.value)}
                                />
                            </div>

                             {/* Mensaje de Error */}
                            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                            {/* Botón de Envío (Paso 2) */}
                            <div>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-emerald-400 hover:bg-emerald-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50"
                                >
                                    {loading ? 'Verificando...' : 'Verificar y Crear Cuenta'}
                                </button>
                            </div>
                            {/* Botón para Volver / Reenviar */}
                            <div className="text-center text-sm flex justify-between">
                                <button 
                                    type="button" 
                                    onClick={() => { setStep(1); setError(''); }} // Vuelve al paso 1 y limpia error
                                    className="font-medium text-gray-500 hover:text-gray-700"
                                >
                                    &larr; Cambiar datos
                                </button>
                                {/* Botón reenvío de código */}
                                <button type="button" onClick={handleRequestCode} disabled={loading} className="font-medium text-rose-500 hover:text-rose-600">Reenviar código</button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Register;