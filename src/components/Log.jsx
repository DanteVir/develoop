import { useState } from "react";
import "../style/Log.css";

function Log() {
  const [activeTab, setActiveTab] = useState("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Estados para Login
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  // Estados para Registro
  const [registerData, setRegisterData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e, type) => {
    const { name, value } = e.target;
    if (type === "login") {
      setLoginData({ ...loginData, [name]: value });
    } else {
      setRegisterData({ ...registerData, [name]: value });
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!loginData.email || !loginData.password) {
      alert("Por favor ingresa email y contraseña");
      return;
    }
    console.log("🔑 Login con:", loginData);
    setIsLoggedIn(true);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (
      !registerData.nombre ||
      !registerData.email ||
      !registerData.telefono ||
      !registerData.password ||
      !registerData.confirmPassword
    ) {
      alert("Por favor completa todos los campos");
      return;
    }
    if (registerData.password !== registerData.confirmPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }
    console.log("📝 Registro con:", registerData);
    setActiveTab("login");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginData({ email: "", password: "" });
  };

  return (
    <div className="card">
      <div className="icon">💲</div>
      <h2>Servicios Públicos</h2>
      <p>Sistema de liquidación de ayudas</p>

      {isLoggedIn ? (
        <div>
          <h3>Bienvenido, {loginData.email}</h3>
          <button className="btn" onClick={handleLogout}>
            Cerrar Sesión
          </button>
        </div>
      ) : (
        <>
          {/* Tabs */}
          <div className="tabs">
            <button
              className={`tab ${activeTab === "login" ? "active" : ""}`}
              onClick={() => setActiveTab("login")}
            >
              Iniciar Sesión
            </button>
            <button
              className={`tab ${activeTab === "register" ? "active" : ""}`}
              onClick={() => setActiveTab("register")}
            >
              Registrarse
            </button>
          </div>

          {/* Contenedor con animación */}
          <div className="form-container">
            {/* Login */}
            <form
              className={`form ${activeTab === "login" ? "active" : "hidden"}`}
              onSubmit={handleLogin}
            >
              <div className="input-group">
                <label htmlFor="loginEmail">Email</label>
                <input
                  id="loginEmail"
                  type="email"
                  name="email"
                  value={loginData.email}
                  onChange={(e) => handleChange(e, "login")}
                  placeholder="usuario@ejemplo.com"
                />
              </div>
              <div className="input-group">
                <label htmlFor="loginPassword">Contraseña</label>
                <input
                  id="loginPassword"
                  type="password"
                  name="password"
                  value={loginData.password}
                  onChange={(e) => handleChange(e, "login")}
                  placeholder="••••••"
                />
              </div>
              <button className="btn" type="submit">
                Iniciar Sesión
              </button>
            </form>

            {/* Registro */}
            <form
              className={`form ${activeTab === "register" ? "active" : "hidden"}`}
              onSubmit={handleRegister}
            >
              <div className="input-group">
                <label htmlFor="nombre">Nombre completo</label>
                <input
                  id="nombre"
                  type="text"
                  name="nombre"
                  value={registerData.nombre}
                  onChange={(e) => handleChange(e, "register")}
                  placeholder="Juan Pérez"
                />
              </div>
              <div className="input-group">
                <label htmlFor="registerEmail">Email</label>
                <input
                  id="registerEmail"
                  type="email"
                  name="email"
                  value={registerData.email}
                  onChange={(e) => handleChange(e, "register")}
                  placeholder="usuario@ejemplo.com"
                />
              </div>
              <div className="input-group">
                <label htmlFor="telefono">Teléfono</label>
                <input
                  id="telefono"
                  type="tel"
                  name="telefono"
                  value={registerData.telefono}
                  onChange={(e) => handleChange(e, "register")}
                  placeholder="300 123 4567"
                />
              </div>
              <div className="input-group">
                <label htmlFor="registerPassword">Contraseña</label>
                <input
                  id="registerPassword"
                  type="password"
                  name="password"
                  value={registerData.password}
                  onChange={(e) => handleChange(e, "register")}
                  placeholder="••••••"
                />
              </div>
              <div className="input-group">
                <label htmlFor="confirmPassword">Confirmar contraseña</label>
                <input
                  id="confirmPassword"
                  type="password"
                  name="confirmPassword"
                  value={registerData.confirmPassword}
                  onChange={(e) => handleChange(e, "register")}
                  placeholder="••••••"
                />
              </div>
              <button className="btn" type="submit">
                Registrarse
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
}

export default Log;
