import React, { useState } from "react";
import "./Login.css";

function Login() {
  const [isRegisterin, setisRegistering] = useState(false);
  const toggleForm = () => setisRegistering(!isRegisterin);

  return (
    <div className="login-container">
      <h2>{isRegisterin ? "Registrarse" : "Iniciar Sesión"}</h2>
      <form className="login-form">
        {isRegisterin && (
          <div className="form-group">
            <label htmlFor="name">Nombre Completo</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Nombre completo"
              required
            />
          </div>
        )}

        {/* campo de correo */}
        <div className="form-group">
          <label htmlFor="email">Correo Electronico</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Correo electronico"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Contraseña</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Contraseña"
            required
          />
        </div>

        {isRegisterin && (
          <div className="form-group">
            <label htmlFor="confirm-password">Confirmar Contraseña</label>
            <input
              type="password"
              id="confirm-password"
              name="confirm-password"
              placeholder="confirm-password"
              required
            />
          </div>
        )}

        <button type="submit" className="login-button">
          {isRegisterin ? "Registrarse" : "Iniciar Sesión"}
        </button>

        {!isRegisterin && (
          <div className="forgot-password">
            <a href="#">Olvidaste tu contraseña?</a>
          </div>
        )}
      </form>

      <div className="form-toggle">
        {isRegisterin ? (
          <p>
            Ya tienes una cuenta?
            <button onClick={toggleForm} className="toggle-button">
              Iniciar Sesión
            </button>
          </p>
        ) : (
          <p>
            No tienes Cuenta?
            <button onClick={toggleForm} className="toggle-button">
              Registrarse
            </button>
          </p>
        )}
      </div>
    </div>
  );
}

export default Login;
