<template>
<section id="inicio" class="hero-section">
  <div class="hero-container">

    <div class="hero-copy">
      <div class="hero-eyebrow">
        <span></span>
        SOLUCIONES DE SOFTWARE EMPRESARIAL
      </div>

      <h1>
        Ingeniería de software de precisión para empresas
        <span>líderes</span>
      </h1>

      <p>
        Desarrollamos sistemas de alta disponibilidad y
        soluciones de datos escalables para empresas que
        buscan optimizar sus procesos y crecer mediante
        la tecnología.
      </p>

      <div class="hero-line">
        <svg viewBox="0 0 620 22" preserveAspectRatio="none">
          <path d="M0 17 H220 L240 2 H620" fill="none" stroke="currentColor" stroke-width="1.6" />
        </svg>
      </div>

      <div class="hero-actions">
        <a href="#proyectos" class="hero-primary">
          <v-icon size="20">mdi-play</v-icon>
          Conocer soluciones
        </a>

        <a href="mailto:rudolffelipezmancilla@gmail.com?subject=Consulta%20sobre%20EMSOFE" class="hero-secondary">
          <v-icon size="20">mdi-email-outline</v-icon>
          Contáctanos
        </a>
      </div>
    </div>

    <div class="hero-visual">
      <div class="visual-halo"></div>

      <svg class="network-graphic" viewBox="0 0 520 520" fill="none" role="img" aria-label="Gráfico geométrico de conexiones tecnológicas">
        <defs>
          <radialGradient id="goldSphere">
            <stop offset="0%" stop-color="#FFF0BE" />
            <stop offset="50%" stop-color="#E9B85D" />
            <stop offset="100%" stop-color="#A9762D" />
          </radialGradient>

          <filter id="goldGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <!-- Órbita exterior -->
        <circle cx="260" cy="260" r="205" stroke="#D9A94F" stroke-opacity=".24" stroke-width="1" stroke-dasharray="3 5" />

        <!-- Conexiones -->
        <g stroke="#E9B85D" stroke-width="1.6" opacity=".88">
          <path d="M260 35 L80 165 L80 355 L260 485 L440 355 L440 165 Z" />
          <path d="M260 35 L260 260 L260 485" />
          <path d="M80 165 L260 260 L440 165" />
          <path d="M80 355 L260 260 L440 355" />
          <path d="M80 165 L440 355" />
          <path d="M440 165 L80 355" />
          <path d="M260 35 L80 355" />
          <path d="M260 35 L440 355" />
          <path d="M260 485 L80 165" />
          <path d="M260 485 L440 165" />
        </g>

        <g stroke="#F5CE82" stroke-width="1" opacity=".35">
          <path d="M160 200 L360 200 L260 260 Z" />
          <path d="M160 320 L360 320 L260 260 Z" />
          <path d="M160 200 L160 320" />
          <path d="M360 200 L360 320" />
        </g>

        <!-- Esferas -->
        <g fill="url(#goldSphere)" filter="url(#goldGlow)">
          <circle cx="260" cy="35" r="22" />
          <circle cx="80" cy="165" r="15" />
          <circle cx="440" cy="165" r="15" />
          <circle cx="80" cy="355" r="20" />
          <circle cx="440" cy="355" r="20" />
          <circle cx="260" cy="485" r="14" />
          <circle cx="260" cy="260" r="48" />
          <circle cx="160" cy="200" r="12" />
          <circle cx="360" cy="200" r="12" />
          <circle cx="160" cy="320" r="12" />
          <circle cx="360" cy="320" r="12" />
          <circle cx="260" cy="390" r="10" />
          <circle cx="260" cy="130" r="10" />
        </g>
      </svg>
    </div>
  </div>
</section>
</template>

<style scoped>
.hero-section {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 73% 45%,
      rgba(24, 55, 82, .32),
      transparent 40%),
    var(--emsofe-bg);
}

.hero-container {
  width: min(1440px, calc(100% - 100px));
  min-height: 500px;
  margin: auto;
  display: grid;
  grid-template-columns: 1.1fr .9fr;
  align-items: center;
  gap: 30px;
  padding: 55px 0 40px;
}

.hero-copy {
  position: relative;
  z-index: 2;
  max-width: 730px;
}

.hero-eyebrow {
  display: flex;
  align-items: center;
  gap: 14px;
  color: var(--emsofe-gold);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 3px;
}

.hero-eyebrow span {
  width: 34px;
  height: 2px;
  background: var(--emsofe-gold);
}

.hero-copy h1 {
  margin: 28px 0 18px;
  max-width: 720px;
  color: var(--emsofe-white);
  font-size: clamp(40px, 4.2vw, 64px);
  font-weight: 600;
  line-height: 1.13;
  letter-spacing: -2.2px;
}

.hero-copy h1 span {
  display: block;
  color: var(--emsofe-gold);
}

.hero-copy>p {
  max-width: 650px;
  color: var(--emsofe-text);
  font-size: 18px;
  line-height: 1.65;
}

.hero-line {
  width: 100%;
  max-width: 590px;
  margin-top: 26px;
  color: var(--emsofe-gold);
}

.hero-line svg {
  display: block;
  width: 100%;
  height: 20px;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  margin-top: 30px;
}

.hero-primary,
.hero-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 52px;
  padding: 0 23px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  transition: all .25s;
}

.hero-primary {
  color: #07182A;
  background: linear-gradient(120deg,
      #F5CE82,
      #D9A449);
}

.hero-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(233, 184, 93, .2);
}

.hero-secondary {
  border: 1px solid var(--emsofe-gold);
  color: var(--emsofe-gold-light);
}

.hero-secondary:hover {
  color: var(--emsofe-bg);
  background: var(--emsofe-gold);
}

.hero-visual {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 420px;
}

.visual-halo {
  position: absolute;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: rgba(233, 184, 93, .08);
  filter: blur(75px);
}

.network-graphic {
  position: relative;
  z-index: 1;
  width: min(100%, 480px);
  overflow: visible;
  animation: networkFloat 7s ease-in-out infinite;
}

@keyframes networkFloat {

  0%,
  100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-10px);
  }
}

@media (max-width: 900px) {
  .hero-container {
    grid-template-columns: 1fr;
    text-align: center;
    padding-top: 65px;
  }

  .hero-copy {
    margin: auto;
  }

  .hero-eyebrow,
  .hero-actions {
    justify-content: center;
  }

  .hero-line {
    margin-inline: auto;
  }

  .hero-visual {
    min-height: 330px;
  }

  .network-graphic {
    max-width: 350px;
  }
}

@media (max-width: 600px) {
  .hero-container {
    width: calc(100% - 36px);
    padding-top: 48px;
    padding-bottom: 25px;
  }

  .hero-eyebrow {
    font-size: 9px;
    letter-spacing: 1.7px;
    gap: 8px;
  }

  .hero-copy h1 {
    font-size: clamp(34px, 9vw, 46px);
    letter-spacing: -1.4px;
  }

  .hero-copy>p {
    font-size: 15px;
  }

  .hero-actions {
    flex-direction: column;
  }

  .hero-primary,
  .hero-secondary {
    width: 100%;
  }

  .hero-visual {
    min-height: 280px;
  }

  .network-graphic {
    max-width: 290px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .network-graphic {
    animation: none;
  }
}
</style>
