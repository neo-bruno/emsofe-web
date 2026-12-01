
<template>
  <div class="about-page">

    <!-- IDENTIDAD -->
    <section class="about-hero">
      <div class="about-container">
        <div class="eyebrow">
          <span></span>
          CONOCE EMSOFE
        </div>

        <div class="hero-grid">
          <div class="hero-copy">
            <h1>
              Construimos tecnología
              <span>con propósito.</span>
            </h1>

            <p>
              Somos EMSOFE, una empresa dedicada al diseño,
              desarrollo e implementación de soluciones
              tecnológicas para resolver problemas reales.
            </p>

            <div class="hero-signature">
              <span class="signature-line"></span>
              <span>EMPRESA DE SOFTWARE FELIPEZ</span>
            </div>
          </div>

          <div class="identity-visual">
            <div class="visual-orbit orbit-one"></div>
            <div class="visual-orbit orbit-two"></div>

            <div class="visual-center">
              <svg viewBox="0 0 64 64" fill="none">
                <path d="M32 3 58 18 58 46 32 61 6 46 6 18 32 3Z"
                  stroke="currentColor" stroke-width="1.8"/>
                <path d="M6 18 32 33 58 18M32 33V61"
                  stroke="currentColor" stroke-width="1.8"/>
                <path d="M32 3V18L45 25.5V40L32 47.5L19 40V25.5"
                  stroke="currentColor" stroke-width="1.4"/>
                <path d="M19 25.5 32 33 45 25.5"
                  stroke="currentColor" stroke-width="1.4"/>
              </svg>
              <strong>EMSOFE</strong>
              <small>INGENIERÍA DE SOFTWARE</small>
            </div>

            <span class="orbit-point point-one"></span>
            <span class="orbit-point point-two"></span>
            <span class="orbit-point point-three"></span>
            <span class="orbit-point point-four"></span>
          </div>
        </div>
      </div>
    </section>

    <!-- PROPÓSITO -->
    <section class="purpose-section">
      <div class="about-container purpose-grid">
        <div class="section-label">
          <span>01</span>
          NUESTRO PROPÓSITO
        </div>

        <div class="purpose-content">
          <h2>
            La tecnología debe
            <span>generar valor.</span>
          </h2>

          <p>
            Desarrollar soluciones tecnológicas que simplifiquen
            procesos, optimicen recursos y generen valor para
            las personas y las organizaciones.
          </p>
        </div>
      </div>
    </section>

    <!-- MISIÓN Y VISIÓN -->
    <section class="mission-section">
      <div class="about-container">
        <div class="section-intro">
          <div class="eyebrow">
            <span></span>
            NUESTRA DIRECCIÓN
          </div>

          <h2>
            Lo que nos guía.
            <span>Lo que buscamos alcanzar.</span>
          </h2>
        </div>

        <div class="mission-grid">
          <article class="mission-card">
            <div class="card-number">01</div>

            <div class="mission-icon">
              <v-icon size="32">mdi-compass-outline</v-icon>
            </div>

            <h3>Misión</h3>

            <p>
              Diseñar, desarrollar e implementar software moderno,
              seguro, intuitivo y escalable, ofreciendo herramientas
              tecnológicas que impulsen el crecimiento de los negocios
              y mejoren su productividad mediante procesos eficientes
              e innovación continua.
            </p>
          </article>

          <article class="mission-card vision-card">
            <div class="card-number">02</div>

            <div class="mission-icon">
              <v-icon size="32">mdi-telescope</v-icon>
            </div>

            <h3>Visión</h3>

            <p>
              Ser una empresa referente en Latinoamérica en el
              desarrollo de soluciones de software, reconocida por
              la calidad de sus productos, la excelencia técnica
              y la confianza que inspira en sus clientes.
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- VALORES -->
    <section class="values-section">
      <div class="about-container">
        <div class="section-intro values-intro">
          <div class="eyebrow">
            <span></span>
            NUESTROS PRINCIPIOS
          </div>

          <h2>
            Nuestros valores.
            <span>Nuestra forma de trabajar.</span>
          </h2>

          <p>
            Principios que orientan nuestras decisiones,
            nuestros productos y nuestras relaciones.
          </p>
        </div>

        <div class="values-grid">
          <article
            v-for="(value, index) in values"
            :key="value.title"
            class="value-card"
          >
            <div class="value-index">
              {{ String(index + 1).padStart(2, '0') }}
            </div>

            <v-icon size="28">{{ value.icon }}</v-icon>

            <h3>{{ value.title }}</h3>

            <p>{{ value.description }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- FILOSOFÍA -->
    <section class="philosophy-section">
      <div class="about-container">
        <div class="philosophy-layout">
          <div class="philosophy-heading">
            <div class="eyebrow">
              <span></span>
              NUESTRA FILOSOFÍA
            </div>

            <h2>
              No basta con que
              <span>el software funcione.</span>
            </h2>
          </div>

          <div class="philosophy-content">
            <p class="philosophy-lead">
              Un buen software también debe ser fácil de entender,
              mantener y evolucionar.
            </p>

            <p>
              Cada decisión técnica busca el equilibrio entre
              rendimiento, escalabilidad, seguridad y facilidad
              de mantenimiento.
            </p>

            <p>
              Consideramos el código un activo estratégico.
              Por eso promovemos la mejora continua, la documentación
              permanente y el aprendizaje compartido.
            </p>

            <div class="philosophy-principles">
              <div
                v-for="item in engineeringPrinciples"
                :key="item"
                class="principle"
              >
                <v-icon size="18">mdi-check-circle-outline</v-icon>
                {{ item }}
              </div>
            </div>
          </div>
        </div>

        <div class="philosophy-footer">
          <span class="footer-line"></span>
          <strong>EMSOFE</strong>
          <span>INGENIERÍA DE SOFTWARE DE PRECISIÓN</span>
          <span class="footer-line"></span>
        </div>
      </div>
    </section>

    <!-- CIERRE -->
    <section class="about-cta">
      <div class="about-container cta-inner">
        <div>
          <div class="eyebrow">
            <span></span>
            CONSTRUYAMOS JUNTOS
          </div>

          <h2>
            Tu próximo proyecto
            <span>comienza con una idea.</span>
          </h2>

          <p>
            Conversemos sobre cómo la tecnología puede
            ayudar a tu organización.
          </p>
        </div>

        <router-link to="/contacto" class="cta-button">
          Hablemos de tu proyecto
          <v-icon size="19">mdi-arrow-right</v-icon>
        </router-link>
      </div>
    </section>

  </div>
</template>

<script>
export default {
  name: 'NosotrosPage',

  data() {
    return {
      values: [
        {
          title: 'Integridad',
          icon: 'mdi-hand-heart-outline',
          description: 'Actuamos con honestidad en nuestras relaciones.'
        },
        {
          title: 'Excelencia técnica',
          icon: 'mdi-medal-outline',
          description: 'La calidad técnica es nuestro estándar.'
        },
        {
          title: 'Innovación',
          icon: 'mdi-lightbulb-outline',
          description: 'Buscamos soluciones tecnológicas modernas.'
        },
        {
          title: 'Calidad',
          icon: 'mdi-check-decagram-outline',
          description: 'Cuidamos cada detalle de nuestros productos.'
        },
        {
          title: 'Responsabilidad',
          icon: 'mdi-shield-check-outline',
          description: 'Asumimos nuestro compromiso con cada cliente.'
        },
        {
          title: 'Aprendizaje continuo',
          icon: 'mdi-book-open-page-variant-outline',
          description: 'Aprendemos y mejoramos constantemente.'
        },
        {
          title: 'Colaboración',
          icon: 'mdi-account-group-outline',
          description: 'Trabajamos con respeto y cooperación.'
        },
        {
          title: 'Orientación al cliente',
          icon: 'mdi-account-heart-outline',
          description: 'Comprendemos las necesidades antes de proponer.'
        },
        {
          title: 'Simplicidad',
          icon: 'mdi-shape-outline',
          description: 'Evitamos la complejidad innecesaria.'
        }
      ],

      engineeringPrinciples: [
        'Rendimiento y escalabilidad',
        'Seguridad y mantenibilidad',
        'Documentación permanente',
        'Mejora continua',
        'Aprendizaje compartido'
      ]
    }
  }
}
</script>

<style scoped>
.about-page {
  overflow: hidden;
  color: var(--emsofe-white);
  background: var(--emsofe-bg);
}

.about-container {
  width: min(1380px, calc(100% - 80px));
  margin: 0 auto;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 14px;
  color: var(--emsofe-gold);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2.5px;
}

.eyebrow > span {
  width: 34px;
  height: 2px;
  background: var(--emsofe-gold);
}

/* IDENTIDAD */

.about-hero {
  padding: 75px 0 90px;
  background:
    radial-gradient(
      ellipse at 80% 45%,
      rgba(30, 65, 98, .3),
      transparent 42%
    ),
    var(--emsofe-bg);
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.1fr .9fr;
  align-items: center;
  gap: 70px;
  margin-top: 45px;
}

.hero-copy h1 {
  max-width: 760px;
  margin: 0;
  font-size: clamp(43px, 5.3vw, 70px);
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -2.5px;
}

.hero-copy h1 span,
.purpose-content h2 span,
.section-intro h2 span,
.philosophy-heading h2 span,
.cta-inner h2 span {
  display: block;
  color: var(--emsofe-gold);
}

.hero-copy > p {
  max-width: 600px;
  margin-top: 25px;
  color: var(--emsofe-text);
  font-size: 16px;
  line-height: 1.9;
}

.hero-signature {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-top: 42px;
  color: var(--emsofe-gold);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
}

.signature-line {
  width: 48px;
  height: 1px;
  background: var(--emsofe-gold);
}

.identity-visual {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 420px;
}

.visual-orbit {
  position: absolute;
  width: 340px;
  height: 340px;
  border: 1px solid rgba(225, 177, 91, .25);
  border-radius: 50%;
}

.orbit-one {
  transform: rotate(45deg) scaleY(.65);
}

.orbit-two {
  transform: rotate(-45deg) scaleY(.65);
}

.visual-center {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 225px;
  height: 225px;
  border: 1px solid rgba(225, 177, 91, .5);
  border-radius: 50%;
  background: radial-gradient(circle, #17314b, #07182a 70%);
  box-shadow: 0 0 65px rgba(225, 177, 91, .12);
}

.visual-center svg {
  width: 85px;
  height: 85px;
  color: var(--emsofe-gold);
}

.visual-center strong {
  margin-top: 8px;
  font-size: 25px;
  letter-spacing: -1px;
}

.visual-center small {
  margin-top: 6px;
  color: var(--emsofe-muted);
  font-size: 8px;
  letter-spacing: 2px;
}

.orbit-point {
  position: absolute;
  z-index: 3;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--emsofe-gold);
  box-shadow: 0 0 18px var(--emsofe-gold);
}

.point-one { top: 35px; }
.point-two { right: 35px; }
.point-three { bottom: 35px; }
.point-four { left: 35px; }

/* PROPÓSITO */

.purpose-section {
  padding: 75px 0;
  border-top: 1px solid var(--emsofe-border-soft);
  border-bottom: 1px solid var(--emsofe-border-soft);
  background: #091D31;
}

.purpose-grid {
  display: grid;
  grid-template-columns: .65fr 1.35fr;
  gap: 60px;
}

.section-label {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  color: var(--emsofe-gold);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
}

.section-label span {
  font-size: 20px;
  font-weight: 400;
}

.purpose-content h2,
.section-intro h2,
.philosophy-heading h2 {
  margin: 0;
  font-size: clamp(32px, 4vw, 48px);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -1.5px;
}

.purpose-content p {
  max-width: 740px;
  margin-top: 23px;
  color: var(--emsofe-text);
  font-size: 17px;
  line-height: 1.9;
}

/* MISIÓN Y VISIÓN */

.mission-section {
  padding: 95px 0;
}

.section-intro {
  max-width: 780px;
  margin-bottom: 45px;
}

.section-intro h2 {
  margin-top: 23px;
}

.mission-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.mission-card {
  position: relative;
  min-height: 330px;
  padding: 35px;
  overflow: hidden;
  border: 1px solid var(--emsofe-border);
  border-radius: 15px;
  background: linear-gradient(145deg, #102940, #08192a);
}

.card-number {
  position: absolute;
  top: 15px;
  right: 25px;
  color: rgba(225, 177, 91, .16);
  font-size: 68px;
  font-weight: 700;
}

.mission-icon {
  display: grid;
  place-items: center;
  width: 62px;
  height: 62px;
  border: 1px solid var(--emsofe-border);
  border-radius: 13px;
  color: var(--emsofe-gold);
}

.mission-card h3 {
  margin-top: 28px;
  font-size: 25px;
}

.mission-card p {
  max-width: 560px;
  margin-top: 14px;
  color: var(--emsofe-text);
  font-size: 14px;
  line-height: 1.9;
}

/* VALORES */

.values-section {
  padding: 90px 0;
  background: #091D31;
  border-top: 1px solid var(--emsofe-border-soft);
  border-bottom: 1px solid var(--emsofe-border-soft);
}

.values-intro {
  max-width: 800px;
}

.values-intro > p {
  margin-top: 17px;
  color: var(--emsofe-muted);
  font-size: 15px;
  line-height: 1.8;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.value-card {
  position: relative;
  min-height: 190px;
  padding: 25px;
  border: 1px solid var(--emsofe-border-soft);
  border-radius: 12px;
  background: rgba(15, 39, 61, .65);
  transition: border-color .25s, transform .25s;
}

.value-card:hover {
  transform: translateY(-4px);
  border-color: var(--emsofe-gold);
}

.value-index {
  position: absolute;
  top: 18px;
  right: 20px;
  color: rgba(225, 177, 91, .45);
  font-size: 11px;
}

.value-card > .v-icon {
  color: var(--emsofe-gold);
}

.value-card h3 {
  margin-top: 19px;
  color: var(--emsofe-white);
  font-size: 17px;
  font-weight: 600;
}

.value-card p {
  margin-top: 9px;
  color: var(--emsofe-muted);
  font-size: 12px;
  line-height: 1.7;
}

/* FILOSOFÍA */

.philosophy-section {
  padding: 100px 0 70px;
}

.philosophy-layout {
  display: grid;
  grid-template-columns: .9fr 1.1fr;
  gap: 90px;
}

.philosophy-heading h2 {
  margin-top: 28px;
  font-size: clamp(36px, 4vw, 53px);
}

.philosophy-content > p {
  margin-bottom: 18px;
  color: var(--emsofe-text);
  font-size: 14px;
  line-height: 1.9;
}

.philosophy-content .philosophy-lead {
  color: var(--emsofe-white);
  font-size: 20px;
  font-weight: 500;
  line-height: 1.6;
}

.philosophy-principles {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;
  margin-top: 30px;
}

.principle {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--emsofe-gold-light);
  font-size: 12px;
}

.philosophy-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-top: 90px;
  padding: 25px 0;
  border-top: 1px solid var(--emsofe-border-soft);
  border-bottom: 1px solid var(--emsofe-border-soft);
  color: var(--emsofe-gold);
  font-size: 10px;
  letter-spacing: 2px;
}

.philosophy-footer strong {
  color: var(--emsofe-white);
  font-size: 19px;
  letter-spacing: 0;
}

.footer-line {
  width: 60px;
  height: 1px;
  background: var(--emsofe-border);
}

/* CIERRE */

.about-cta {
  padding: 65px 0;
  border-top: 1px solid var(--emsofe-border-soft);
  background: #091D31;
}

.cta-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 35px;
}

.cta-inner h2 {
  margin-top: 22px;
  font-size: clamp(30px, 4vw, 43px);
  font-weight: 600;
  line-height: 1.2;
}

.cta-inner p {
  margin-top: 15px;
  color: var(--emsofe-muted);
  font-size: 14px;
  line-height: 1.7;
}

.cta-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 54px;
  padding: 0 23px;
  border-radius: 10px;
  color: #07182A;
  background: linear-gradient(120deg, #F5CE82, #D9A449);
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
}

@media (max-width: 900px) {
  .hero-grid {
    grid-template-columns: 1fr 0.8fr;
    gap: 25px;
  }

  .identity-visual {
    min-height: 340px;
  }

  .visual-orbit {
    width: 270px;
    height: 270px;
  }

  .visual-center {
    width: 185px;
    height: 185px;
  }

  .visual-center svg {
    width: 65px;
    height: 65px;
  }

  .purpose-grid,
  .philosophy-layout {
    gap: 40px;
  }
}

@media (max-width: 650px) {
  .about-container {
    width: calc(100% - 36px);
  }

  .about-hero {
    padding: 48px 0 55px;
  }

  .hero-grid {
    grid-template-columns: 1fr;
    gap: 10px;
    margin-top: 35px;
  }

  .hero-copy h1 {
    font-size: 43px;
    letter-spacing: -1.6px;
  }

  .hero-copy > p {
    font-size: 14px;
    line-height: 1.8;
  }

  .identity-visual {
    min-height: 320px;
  }

  .visual-orbit {
    width: 260px;
    height: 260px;
  }

  .visual-center {
    width: 175px;
    height: 175px;
  }

  .purpose-section {
    padding: 55px 0;
  }

  .purpose-grid,
  .philosophy-layout {
    grid-template-columns: 1fr;
    gap: 25px;
  }

  .purpose-content h2,
  .section-intro h2,
  .philosophy-heading h2 {
    font-size: 35px;
  }

  .purpose-content p {
    font-size: 15px;
  }

  .mission-section,
  .values-section {
    padding: 65px 0;
  }

  .mission-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .mission-card {
    min-height: auto;
    padding: 26px;
  }

  .values-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 11px;
  }

  .value-card {
    min-height: 175px;
    padding: 17px;
  }

  .value-card h3 {
    font-size: 14px;
  }

  .value-card p {
    font-size: 11px;
  }

  .philosophy-section {
    padding: 70px 0 50px;
  }

  .philosophy-content .philosophy-lead {
    font-size: 18px;
  }

  .philosophy-principles {
    grid-template-columns: 1fr;
  }

  .philosophy-footer {
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 55px;
    font-size: 8px;
  }

  .footer-line {
    width: 25px;
  }

  .about-cta {
    padding: 55px 0;
  }

  .cta-inner {
    flex-direction: column;
    align-items: stretch;
  }

  .cta-inner h2 {
    font-size: 34px;
  }

  .cta-button {
    width: 100%;
  }
}
</style>
