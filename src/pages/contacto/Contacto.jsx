import React from "react";
// import "./Contacto.css";

function Contacto() {
  return (
    <div class="padre">
      <header class="header">
        <h1>Componentes del Sistema de Recuperación</h1>
        {/* Subtítulo del DTO */}
        <h3>DTO para Restablecer Contraseña</h3>

        {/* Párrafo explicativo */}
        <p>
          El sistema utiliza
          {/* Usamos un <code> o <strong> para resaltar el nombre de la clase, como en la imagen */}
          <strong> RestablecerContrasenaDto</strong> que contiene dos
          propiedades esenciales:
        </p>

        {/* Lista de Propiedades */}
        <ul>
          <li>
            {/* Resaltamos el nombre de la propiedad y luego damos la descripción */}
            <strong>Token:</strong> Token de validación temporal
          </li>
          <li>
            <strong>NuevaContrasena:</strong> La nueva contraseña a establecer
          </li>
        </ul>
      </header>
      <article class="article">
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolores
          dolorem, reprehenderit amet suscipit fuga est impedit sint quas. Ipsam
          nulla non pariatur repellat amet in ea reiciendis aliquid maiores
          similique!
        </p>
      </article>
      <aside class="aside izquierda">
        <h2>Controller de Recuperación</h2>
        <p>
          El
          <strong>RecuperacionController</strong>
          implementa dos endpoints principales:
        </p>
        {/* 1. Solicitar Recuperación */}
        <h3>1. Solicitar Recuperación</h3>
        <p>
          El endpoint
          <strong>[HttpPost("solicitar-recuperacion/correo")]</strong>
          maneja la solicitud inicial:
        </p>
        {/* Viñetas para la Solicitud */}
        <ul>
          <li>
            Llama a
            <strong>
              _servicioUsuario.SolicitarRecuperacionContrasenaAsync(correo)
            </strong>
          </li>
          <li>
            Genera un enlace con token:
            <strong>frontendUrl/resetear-contrasena?token=token</strong>
          </li>
          <li>
            Envía email HTML con plantilla profesional usando
            <strong>_emailService.EnviarEmailAsync()</strong>
          </li>
        </ul>
        <br /> {/* Salto de línea para separar las secciones principales */}
        {/* 2. Restablecer Contraseña */}
        <h3>2. Restablecer Contraseña</h3>
        <p>
          El endpoint
          <strong>[HttpPost("restablecer-contrasena")]</strong>
          procesa el cambio:
        </p>
        {/* Viñetas para Restablecer Contraseña */}
        <ul>
          <li>
            Recibe
            <strong>RestablecerContrasenaDto</strong>
            con token y nueva contraseña
          </li>
          <li>
            Llama a
            <strong>
              _servicioUsuario.RestablecerContrasenaAsync(dto.Token,
              dto.NuevaContrasena)
            </strong>
          </li>
        </ul>
      </aside>
      <aside class="aside derecha">Derecha</aside>
      <footer class="footer">Footer</footer>
    </div>
  );
}

export default Contacto;
