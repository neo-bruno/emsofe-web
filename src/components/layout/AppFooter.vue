<template>
  <footer class="emsofe-footer">
    <div class="footer-container">

      <div class="footer-main">
        <router-link to="/" class="footer-brand" aria-label="EMSOFE - Inicio">
          <svg class="footer-brand-symbol" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path
              d="M32 3 58 18 58 46 32 61 6 46 6 18 32 3Z"
              stroke="currentColor"
              stroke-width="2"
            />
            <path
              d="M6 18 32 33 58 18M32 33V61"
              stroke="currentColor"
              stroke-width="2"
            />
            <path
              d="M32 3V18L45 25.5V40L32 47.5L19 40V25.5"
              stroke="currentColor"
              stroke-width="1.5"
            />
            <path
              d="M19 25.5 32 33 45 25.5"
              stroke="currentColor"
              stroke-width="1.5"
            />
          </svg>

          <span class="footer-brand-text">
            <strong>EMSOFE<sup>®</sup></strong>
            <small>Empresa de Software Felipez</small>
          </span>
        </router-link>

        <p>
          Desarrollamos soluciones tecnológicas para
          simplificar procesos y generar valor.
        </p>
      </div>

      <div class="footer-column">
        <h3>EMPRESA</h3>
        <router-link to="/">Inicio</router-link>
        <router-link to="/soluciones">Soluciones</router-link>
        <router-link to="/proyectos">Proyectos</router-link>
        <router-link to="/nosotros">Nosotros</router-link>
      </div>

      <div class="footer-column">
        <h3>CONTACTO DIRECTO</h3>
        <router-link to="/contacto">Contáctanos</router-link>
        <a
          href="https://wa.me/59173425366"
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp: 73425366
        </a>
        <a href="mailto:rudolffelipezmancilla@gmail.com">
          Correo electrónico
        </a>
      </div>
    </div>

    <div class="footer-bottom">
      <span>© {{ currentYear }} EMSOFE. Todos los derechos reservados.</span>
      <span>Ingeniería de software de precisión.</span>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter',

  data() {
    return {
      currentYear: new Date().getFullYear()
    }
  }
}
</script>

<style scoped>
.emsofe-footer {
  padding: 60px 0 20px;
  background: #041323;
  border-top: 1px solid var(--emsofe-border-soft);
}

.footer-container {
  width: min(1440px, calc(100% - 80px));
  margin: auto;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 70px;
}

.footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--emsofe-gold);
  text-decoration: none;
}

.footer-brand-symbol {
  display: block;
  width: 54px;
  height: 54px;
  flex: 0 0 auto;
}

.footer-brand-text {
  display: flex;
  flex-direction: column;
  color: var(--emsofe-white);
}

.footer-brand-text strong {
  display: block;
  font-size: 27px;
  line-height: 1;
  letter-spacing: -1px;
}

.footer-brand-text sup {
  color: var(--emsofe-gold);
  font-size: 10px;
}

.footer-brand-text small {
  display: block;
  margin-top: 6px;
  color: var(--emsofe-muted);
  font-size: 11px;
  white-space: nowrap;
}

.footer-main p {
  max-width: 370px;
  margin-top: 20px;
  color: var(--emsofe-muted);
  font-size: 13px;
  line-height: 1.8;
}

.footer-column {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.footer-column h3 {
  margin: 8px 0;
  color: var(--emsofe-gold);
  font-size: 11px;
  letter-spacing: 2px;
}

.footer-column a {
  color: var(--emsofe-text);
  font-size: 13px;
  text-decoration: none;
  transition: color .2s;
}

.footer-column a:hover {
  color: var(--emsofe-gold);
}

.footer-bottom {
  width: min(1440px, calc(100% - 80px));
  margin: 45px auto 0;
  padding-top: 20px;
  display: flex;
  justify-content: space-between;
  gap: 20px;
  border-top: 1px solid var(--emsofe-border-soft);
  color: var(--emsofe-muted);
  font-size: 11px;
}

@media (max-width: 700px) {
  .footer-container {
    width: calc(100% - 40px);
    grid-template-columns: 1fr 1fr;
    gap: 35px 20px;
  }

  .footer-main {
    grid-column: 1 / -1;
  }

  .footer-bottom {
    width: calc(100% - 40px);
    flex-direction: column;
    font-size: 10px;
  }
}

@media (max-width: 380px) {
  .footer-brand {
    gap: 9px;
  }

  .footer-brand-symbol {
    width: 48px;
    height: 48px;
  }

  .footer-brand-text strong {
    font-size: 24px;
  }

  .footer-brand-text small {
    font-size: 10px;
  }
}
</style>
