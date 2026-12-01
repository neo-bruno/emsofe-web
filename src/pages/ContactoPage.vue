
<template>
  <div class="contact-page">

    <section class="contact-hero">
      <div class="contact-container">

        <div class="eyebrow">
          <span></span>
          CONTACTO EMSOFE
        </div>

        <div class="contact-heading">
          <h1>
            Hablemos de tu
            <span>próximo proyecto.</span>
          </h1>

          <p>
            Cuéntanos qué necesitas. Analizaremos tu idea
            y encontraremos una solución tecnológica
            adecuada para tu organización.
          </p>
        </div>

        <div class="contact-grid">

          <!-- INFORMACIÓN -->
          <aside class="contact-information">

            <div class="information-heading">
              <span class="information-number">01</span>
              <h2>Conversemos.</h2>
              <p>
                Estamos aquí para escuchar tus ideas
                y ayudarte a convertirlas en soluciones.
              </p>
            </div>

            <div class="contact-methods">

              <a
                class="contact-method contact-method-link"
                href="mailto:rudolffelipezmancilla@gmail.com"
              >
                <div class="method-icon">
                  <v-icon size="23">mdi-email-outline</v-icon>
                </div>

                <div>
                  <small>CORREO ELECTRÓNICO</small>
                  <strong>rudolffelipezmancilla@gmail.com</strong>
                  <span>Escríbeme directamente</span>
                </div>
              </a>

              <a
                class="contact-method contact-method-link"
                href="https://wa.me/59173425366"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div class="method-icon whatsapp-icon">
                  <v-icon size="23">mdi-whatsapp</v-icon>
                </div>

                <div>
                  <small>WHATSAPP</small>
                  <strong>+591 73425366</strong>
                  <span>Contacto directo por WhatsApp</span>
                </div>
              </a>

              <div class="contact-method">
                <div class="method-icon">
                  <v-icon size="23">mdi-domain</v-icon>
                </div>

                <div>
                  <small>EMPRESA</small>
                  <strong>Ing. Sistemas Rudolf Felipez Mancilla</strong>
                  <span>EMSOFE · Empresa de Software Felipez</span>
                </div>
              </div>

              <div class="contact-method">
                <div class="method-icon">
                  <v-icon size="23">mdi-laptop</v-icon>
                </div>

                <div>
                  <small>ESPECIALIDAD</small>
                  <strong>Ingeniería de software</strong>
                  <span>Desarrollo de soluciones tecnológicas</span>
                </div>
              </div>

            </div>

            <div class="information-decoration">
              <div class="decoration-line"></div>
              <strong>EMSOFE</strong>
              <span>TECNOLOGÍA CON PROPÓSITO</span>
            </div>

          </aside>

          <!-- CONTACTO DIRECTO -->
          <section class="contact-form-card direct-contact-card">
            <div class="form-heading">
              <div>
                <span class="form-eyebrow">ATENCIÓN DIRECTA</span>
                <h2>¿Hablamos de tu proyecto?</h2>
              </div>

              <div class="form-symbol">
                <v-icon size="27">mdi-chat-processing-outline</v-icon>
              </div>
            </div>

            <p class="direct-contact-description">
              Puedes comunicarte directamente conmigo por WhatsApp
              o escribirme a mi correo electrónico. Será un gusto
              conocer tu idea y conversar sobre cómo podemos hacerla realidad.
            </p>

            <div class="direct-contact-owner">
              <span>RESPONSABLE</span>
              <strong>Ing. Sistemas Rudolf Felipez Mancilla</strong>
            </div>

            <div class="direct-contact-actions">
              <a
                class="direct-action whatsapp-action"
                href="https://wa.me/59173425366"
                target="_blank"
                rel="noopener noreferrer"
              >
                <v-icon size="23">mdi-whatsapp</v-icon>
                <span>
                  <small>ESCRÍBEME POR WHATSAPP</small>
                  <strong>+591 73425366</strong>
                </span>
                <v-icon class="action-arrow" size="20">mdi-arrow-top-right</v-icon>
              </a>

              <a
                class="direct-action email-action"
                href="mailto:rudolffelipezmancilla@gmail.com?subject=Consulta%20desde%20EMSOFE"
              >
                <v-icon size="23">mdi-email-outline</v-icon>
                <span>
                  <small>ENVÍAME UN CORREO</small>
                  <strong>rudolffelipezmancilla@gmail.com</strong>
                </span>
                <v-icon class="action-arrow" size="20">mdi-arrow-top-right</v-icon>
              </a>
            </div>

            <p class="direct-contact-note">
              <v-icon size="16">mdi-shield-check-outline</v-icon>
              Comunicación directa, sin formularios ni intermediarios.
            </p>
          </section>

        </div>
      </div>
    </section>

    <section class="contact-bottom">
      <div class="contact-container bottom-inner">
        <div>
          <div class="eyebrow">
            <span></span>
            EMSOFE
          </div>

          <h2>
            Las grandes soluciones
            <span>comienzan con una conversación.</span>
          </h2>
        </div>

        <router-link to="/proyectos" class="projects-button">
          Explorar proyectos
          <v-icon size="19">mdi-arrow-right</v-icon>
        </router-link>
      </div>
    </section>

  </div>
</template>

<script>
export default {
  name: 'ContactoPage'
}
</script>

<style scoped>
.contact-page {
  color: var(--emsofe-white);
  background: var(--emsofe-bg);
}

.contact-container {
  width: min(1380px, calc(100% - 80px));
  margin: 0 auto;
}

.contact-hero {
  padding: 75px 0 95px;
  background:
    radial-gradient(
      ellipse at 85% 30%,
      rgba(27, 58, 88, .25),
      transparent 45%
    ),
    var(--emsofe-bg);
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

.contact-heading {
  max-width: 750px;
  margin: 40px 0 55px;
}

.contact-heading h1 {
  font-size: clamp(42px, 5vw, 64px);
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -2px;
}

.contact-heading h1 span,
.bottom-inner h2 span {
  display: block;
  color: var(--emsofe-gold);
}

.contact-heading p {
  max-width: 610px;
  margin-top: 22px;
  color: var(--emsofe-text);
  font-size: 16px;
  line-height: 1.9;
}

.contact-grid {
  display: grid;
  grid-template-columns: .75fr 1.25fr;
  gap: 25px;
  align-items: stretch;
}

.contact-information {
  display: flex;
  flex-direction: column;
  padding: 35px;
  border: 1px solid var(--emsofe-border);
  border-radius: 15px;
  background: linear-gradient(145deg, #102940, #08192a);
}

.information-number {
  color: var(--emsofe-gold);
  font-size: 11px;
  letter-spacing: 2px;
}

.information-heading h2 {
  margin-top: 25px;
  font-size: 29px;
  font-weight: 600;
}

.information-heading p {
  margin-top: 14px;
  color: var(--emsofe-muted);
  font-size: 14px;
  line-height: 1.8;
}

.contact-methods {
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin-top: 45px;
}

.contact-method {
  display: flex;
  align-items: center;
  gap: 16px;
}

.method-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 49px;
  height: 49px;
  border: 1px solid var(--emsofe-border);
  border-radius: 11px;
  color: var(--emsofe-gold);
}

.contact-method > div:last-child {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.contact-method small {
  color: var(--emsofe-gold);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.3px;
}

.contact-method strong {
  color: var(--emsofe-white);
  font-size: 13px;
  overflow-wrap: anywhere;
}

.contact-method span {
  color: var(--emsofe-muted);
  font-size: 11px;
  line-height: 1.5;
}

.information-decoration {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  margin-top: auto;
  padding-top: 55px;
}

.decoration-line {
  width: 65px;
  height: 2px;
  margin-bottom: 10px;
  background: var(--emsofe-gold);
}

.information-decoration strong {
  font-size: 23px;
}

.information-decoration span {
  color: var(--emsofe-muted);
  font-size: 9px;
  letter-spacing: 2px;
}

.contact-form-card {
  padding: 38px;
  border: 1px solid var(--emsofe-border);
  border-radius: 15px;
  background: rgba(12, 34, 54, .75);
}

.form-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 35px;
}

.form-eyebrow {
  color: var(--emsofe-gold);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.8px;
}

.form-heading h2 {
  margin-top: 12px;
  font-size: 27px;
  font-weight: 600;
}

.form-symbol {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 55px;
  height: 55px;
  border: 1px solid var(--emsofe-border);
  border-radius: 12px;
  color: var(--emsofe-gold);
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  margin-bottom: 22px;
}

.form-field {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 22px;
}

.form-row .form-field {
  margin-bottom: 0;
}

.form-field label {
  color: var(--emsofe-text);
  font-size: 12px;
  font-weight: 600;
}

.form-field input,
.form-field select,
.form-field textarea {
  width: 100%;
  min-width: 0;
  padding: 14px 15px;
  outline: none;
  border: 1px solid var(--emsofe-border);
  border-radius: 9px;
  color: var(--emsofe-white);
  background: #081b2d;
  font-size: 13px;
  transition: border-color .2s, box-shadow .2s;
}

.form-field input,
.form-field select {
  min-height: 49px;
}

.form-field textarea {
  min-height: 135px;
  resize: vertical;
  line-height: 1.7;
}

.form-field input::placeholder,
.form-field textarea::placeholder {
  color: #77899b;
}

.form-field input:focus,
.form-field select:focus,
.form-field textarea:focus {
  border-color: var(--emsofe-gold);
  box-shadow: 0 0 0 3px rgba(225, 177, 91, .08);
}

.form-field select option {
  color: var(--emsofe-white);
  background: #081b2d;
}

.character-count {
  align-self: flex-end;
  margin-top: -5px;
  color: var(--emsofe-muted);
  font-size: 10px;
}

.submit-button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  width: 100%;
  min-height: 55px;
  padding: 0 20px;
  border: 0;
  border-radius: 10px;
  color: #07182A;
  background: linear-gradient(120deg, #F5CE82, #D9A449);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: filter .2s, transform .2s;
}

.submit-button:hover {
  filter: brightness(1.08);
  transform: translateY(-2px);
}

.form-privacy {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  color: var(--emsofe-muted);
  font-size: 10px;
  line-height: 1.6;
}

.form-privacy .v-icon {
  flex-shrink: 0;
  color: var(--emsofe-gold);
}

.contact-bottom {
  padding: 65px 0;
  border-top: 1px solid var(--emsofe-border-soft);
  background: #091D31;
}

.bottom-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 35px;
}

.bottom-inner h2 {
  margin-top: 20px;
  font-size: clamp(29px, 4vw, 42px);
  font-weight: 600;
  line-height: 1.25;
}

.projects-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 53px;
  padding: 0 22px;
  border: 1px solid var(--emsofe-gold);
  border-radius: 10px;
  color: var(--emsofe-gold);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  transition: background .2s, color .2s;
}

.projects-button:hover {
  color: var(--emsofe-bg);
  background: var(--emsofe-gold);
}

@media (max-width: 900px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }

  .contact-information {
    min-height: 390px;
  }

  .contact-methods {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 25px;
  }
}

@media (max-width: 650px) {
  .contact-container {
    width: calc(100% - 36px);
  }

  .contact-hero {
    padding: 48px 0 60px;
  }

  .contact-heading {
    margin: 32px 0 35px;
  }

  .contact-heading h1 {
    font-size: 40px;
    letter-spacing: -1.5px;
  }

  .contact-heading p {
    font-size: 14px;
  }

  .contact-information,
  .contact-form-card {
    padding: 24px;
  }

  .contact-methods {
    grid-template-columns: 1fr;
    gap: 22px;
    margin-top: 30px;
  }

  .information-decoration {
    padding-top: 35px;
  }

  .form-heading h2 {
    font-size: 23px;
  }

  .form-row {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .bottom-inner {
    flex-direction: column;
    align-items: stretch;
  }

  .bottom-inner h2 {
    font-size: 32px;
  }

  .projects-button {
    width: 100%;
  }
}
</style>
<style scoped>
.contact-page {
  color: var(--emsofe-white);
  background: var(--emsofe-bg);
}

.contact-container {
  width: min(1380px, calc(100% - 80px));
  margin: 0 auto;
}

.contact-hero {
  padding: 75px 0 95px;
  background:
    radial-gradient(
      ellipse at 85% 30%,
      rgba(27, 58, 88, .25),
      transparent 45%
    ),
    var(--emsofe-bg);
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

.contact-heading {
  max-width: 750px;
  margin: 40px 0 55px;
}

.contact-heading h1 {
  font-size: clamp(42px, 5vw, 64px);
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -2px;
}

.contact-heading h1 span,
.bottom-inner h2 span {
  display: block;
  color: var(--emsofe-gold);
}

.contact-heading p {
  max-width: 610px;
  margin-top: 22px;
  color: var(--emsofe-text);
  font-size: 16px;
  line-height: 1.9;
}

.contact-grid {
  display: grid;
  grid-template-columns: .75fr 1.25fr;
  gap: 25px;
  align-items: stretch;
}

.contact-information {
  display: flex;
  flex-direction: column;
  padding: 35px;
  border: 1px solid var(--emsofe-border);
  border-radius: 15px;
  background: linear-gradient(145deg, #102940, #08192a);
}

.information-number {
  color: var(--emsofe-gold);
  font-size: 11px;
  letter-spacing: 2px;
}

.information-heading h2 {
  margin-top: 25px;
  font-size: 29px;
  font-weight: 600;
}

.information-heading p {
  margin-top: 14px;
  color: var(--emsofe-muted);
  font-size: 14px;
  line-height: 1.8;
}

.contact-methods {
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin-top: 45px;
}

.contact-method {
  display: flex;
  align-items: center;
  gap: 16px;
}

.method-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 49px;
  height: 49px;
  border: 1px solid var(--emsofe-border);
  border-radius: 11px;
  color: var(--emsofe-gold);
}

.contact-method > div:last-child {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.contact-method small {
  color: var(--emsofe-gold);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.3px;
}

.contact-method strong {
  color: var(--emsofe-white);
  font-size: 13px;
  overflow-wrap: anywhere;
}

.contact-method span {
  color: var(--emsofe-muted);
  font-size: 11px;
  line-height: 1.5;
}

.information-decoration {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  margin-top: auto;
  padding-top: 55px;
}

.decoration-line {
  width: 65px;
  height: 2px;
  margin-bottom: 10px;
  background: var(--emsofe-gold);
}

.information-decoration strong {
  font-size: 23px;
}

.information-decoration span {
  color: var(--emsofe-muted);
  font-size: 9px;
  letter-spacing: 2px;
}

.contact-form-card {
  padding: 38px;
  border: 1px solid var(--emsofe-border);
  border-radius: 15px;
  background: rgba(12, 34, 54, .75);
}

.form-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 35px;
}

.form-eyebrow {
  color: var(--emsofe-gold);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.8px;
}

.form-heading h2 {
  margin-top: 12px;
  font-size: 27px;
  font-weight: 600;
}

.form-symbol {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 55px;
  height: 55px;
  border: 1px solid var(--emsofe-border);
  border-radius: 12px;
  color: var(--emsofe-gold);
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
  margin-bottom: 22px;
}

.form-field {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 22px;
}

.form-row .form-field {
  margin-bottom: 0;
}

.form-field label {
  color: var(--emsofe-text);
  font-size: 12px;
  font-weight: 600;
}

.form-field input,
.form-field select,
.form-field textarea {
  width: 100%;
  min-width: 0;
  padding: 14px 15px;
  outline: none;
  border: 1px solid var(--emsofe-border);
  border-radius: 9px;
  color: var(--emsofe-white);
  background: #081b2d;
  font-size: 13px;
  transition: border-color .2s, box-shadow .2s;
}

.form-field input,
.form-field select {
  min-height: 49px;
}

.form-field textarea {
  min-height: 135px;
  resize: vertical;
  line-height: 1.7;
}

.form-field input::placeholder,
.form-field textarea::placeholder {
  color: #77899b;
}

.form-field input:focus,
.form-field select:focus,
.form-field textarea:focus {
  border-color: var(--emsofe-gold);
  box-shadow: 0 0 0 3px rgba(225, 177, 91, .08);
}

.form-field select option {
  color: var(--emsofe-white);
  background: #081b2d;
}

.character-count {
  align-self: flex-end;
  margin-top: -5px;
  color: var(--emsofe-muted);
  font-size: 10px;
}

.submit-button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  width: 100%;
  min-height: 55px;
  padding: 0 20px;
  border: 0;
  border-radius: 10px;
  color: #07182A;
  background: linear-gradient(120deg, #F5CE82, #D9A449);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: filter .2s, transform .2s;
}

.submit-button:hover {
  filter: brightness(1.08);
  transform: translateY(-2px);
}

.form-privacy {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  color: var(--emsofe-muted);
  font-size: 10px;
  line-height: 1.6;
}

.form-privacy .v-icon {
  flex-shrink: 0;
  color: var(--emsofe-gold);
}

.contact-bottom {
  padding: 65px 0;
  border-top: 1px solid var(--emsofe-border-soft);
  background: #091D31;
}

.bottom-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 35px;
}

.bottom-inner h2 {
  margin-top: 20px;
  font-size: clamp(29px, 4vw, 42px);
  font-weight: 600;
  line-height: 1.25;
}

.projects-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 53px;
  padding: 0 22px;
  border: 1px solid var(--emsofe-gold);
  border-radius: 10px;
  color: var(--emsofe-gold);
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  transition: background .2s, color .2s;
}

.projects-button:hover {
  color: var(--emsofe-bg);
  background: var(--emsofe-gold);
}

@media (max-width: 900px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }

  .contact-information {
    min-height: 390px;
  }

  .contact-methods {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 25px;
  }
}

@media (max-width: 650px) {
  .contact-container {
    width: calc(100% - 36px);
  }

  .contact-hero {
    padding: 48px 0 60px;
  }

  .contact-heading {
    margin: 32px 0 35px;
  }

  .contact-heading h1 {
    font-size: 40px;
    letter-spacing: -1.5px;
  }

  .contact-heading p {
    font-size: 14px;
  }

  .contact-information,
  .contact-form-card {
    padding: 24px;
  }

  .contact-methods {
    grid-template-columns: 1fr;
    gap: 22px;
    margin-top: 30px;
  }

  .information-decoration {
    padding-top: 35px;
  }

  .form-heading h2 {
    font-size: 23px;
  }

  .form-row {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .bottom-inner {
    flex-direction: column;
    align-items: stretch;
  }

  .bottom-inner h2 {
    font-size: 32px;
  }

  .projects-button {
    width: 100%;
  }
}

/* Contacto directo */
.contact-method-link {
  color: inherit;
  text-decoration: none;
  transition: transform .2s, opacity .2s;
}

.contact-method-link:hover {
  opacity: .9;
  transform: translateX(3px);
}

.whatsapp-icon {
  color: #43c982;
}

.direct-contact-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.direct-contact-description {
  max-width: 580px;
  margin: -12px 0 28px;
  color: var(--emsofe-text);
  font-size: 14px;
  line-height: 1.9;
}

.direct-contact-owner {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 28px;
  padding: 17px 18px;
  border-left: 2px solid var(--emsofe-gold);
  background: rgba(255, 255, 255, .025);
}

.direct-contact-owner span,
.direct-action small {
  color: var(--emsofe-gold);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.direct-contact-owner strong {
  color: var(--emsofe-white);
  font-size: 13px;
  line-height: 1.5;
}

.direct-contact-actions {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.direct-action {
  display: flex;
  align-items: center;
  gap: 15px;
  min-height: 82px;
  padding: 16px 18px;
  border: 1px solid var(--emsofe-border);
  border-radius: 11px;
  color: var(--emsofe-white);
  background: #081b2d;
  text-decoration: none;
  transition: border-color .2s, transform .2s, background .2s;
}

.direct-action:hover {
  border-color: var(--emsofe-gold);
  background: rgba(225, 177, 91, .045);
  transform: translateY(-2px);
}

.direct-action > .v-icon:first-child {
  flex-shrink: 0;
  color: var(--emsofe-gold);
}

.whatsapp-action > .v-icon:first-child {
  color: #43c982;
}

.direct-action span {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
}

.direct-action strong {
  overflow-wrap: anywhere;
  font-size: 13px;
  font-weight: 600;
}

.direct-action .action-arrow {
  flex-shrink: 0;
  color: var(--emsofe-muted);
}

.direct-contact-note {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 22px;
  color: var(--emsofe-muted);
  font-size: 10px;
  line-height: 1.6;
}

.direct-contact-note .v-icon {
  flex-shrink: 0;
  color: var(--emsofe-gold);
}

.contact-method strong {
  overflow-wrap: anywhere;
}

@media (max-width: 650px) {
  .direct-contact-description {
    margin-top: -8px;
    font-size: 13px;
  }

  .direct-action {
    gap: 11px;
    padding: 14px;
  }

  .direct-action strong {
    font-size: 12px;
  }
}

</style>
