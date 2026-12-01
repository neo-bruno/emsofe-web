<template>
  <section v-if="product" class="product-detail-page">
    <div class="detail-container">
      <!-- Navegación -->
      <nav class="breadcrumb" aria-label="Navegación">
        <router-link to="/">Inicio</router-link>
        <v-icon size="14">mdi-chevron-right</v-icon>
        <router-link to="/soluciones">Soluciones</router-link>
        <v-icon size="14">mdi-chevron-right</v-icon>
        <span>{{ product.name }}</span>
      </nav>

      <!-- Presentación del producto -->
      <header class="product-hero">
        <div class="hero-copy">
          <div class="eyebrow">
            <span></span>
            {{ product.category }}
          </div>

          <h1>{{ product.name }}</h1>
          <p class="hero-description">{{ product.description }}</p>

          <div class="hero-actions">
            <a
              v-if="product.demoUrl"
              :href="product.demoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="primary-button"
            >
              Visitar plataforma
              <v-icon size="18">mdi-open-in-new</v-icon>
            </a>

            <router-link
              :to="{
                path: '/contacto',
                query: { solucion: product.id }
              }"
              class="secondary-button"
            >
              Solicitar información
              <v-icon size="18">mdi-arrow-right</v-icon>
            </router-link>
          </div>

          <p v-if="product.demoNote" class="demo-note">
            <v-icon size="16">mdi-information-outline</v-icon>
            {{ product.demoNote }}
          </p>
        </div>

        <div class="hero-mark">
          <div class="hero-mark-inner">
            <v-icon :icon="product.icon" size="76" />
            <span>EMSOFE</span>
          </div>
          <div class="hero-orbit hero-orbit-one"></div>
          <div class="hero-orbit hero-orbit-two"></div>
        </div>
      </header>

      <!-- Galería de capturas -->
      <section class="detail-section gallery-section">
        <div class="section-heading">
          <div>
            <div class="eyebrow"><span></span> VISTA DEL SISTEMA</div>
            <h2>Conoce su interfaz</h2>
          </div>
          <p>
            Imágenes de las pantallas principales del producto.
          </p>
        </div>

        <div class="gallery-grid">
          <article
            v-for="(image, index) in product.gallery"
            :key="`${product.id}-gallery-${index}`"
            class="gallery-item"
          >
            <div class="gallery-image">
              <img :src="image.image" :alt="image.title" />
              <div class="gallery-image-caption">
                <strong>{{ image.title }}</strong>
                <span>{{ image.note }}</span>
              </div>
            </div>
          </article>
        </div>
        <!-- <p class="content-note">
          Las capturas reales se incorporarán cuando estén disponibles.
        </p> -->
      </section>

      <!-- Video demostrativo -->
      <section class="detail-section video-section">
        <div class="section-heading">
          <div>
            <div class="eyebrow"><span></span> DEMOSTRACIÓN</div>
            <h2>Descubre cómo funciona</h2>
          </div>
        </div>

        <div class="video-placeholder">
          <div v-if="!product.video" class="video-placeholder-content">
            <div class="play-icon">
              <v-icon size="34">mdi-play</v-icon>
            </div>
            <h3>Video demostrativo</h3>
            <p>Próximamente podrás conocer el funcionamiento del sistema en un recorrido guiado.</p>
            <span>VIDEO PENDIENTE</span>
          </div>
          <div v-else class="demo-video">
            <video controls preload="metadata" playsinline>
              <source :src="product.video" type="video/mp4" />
              Tu navegador no puede reproducir este video.
            </video>
          </div>
        </div>
      </section>

      <!-- Funcionalidades -->
      <section class="detail-section features-section">
        <div class="section-heading">
          <div>
            <div class="eyebrow"><span></span> FUNCIONALIDADES</div>
            <h2>¿Qué puedes hacer con {{ product.name }}?</h2>
          </div>
          <p>
            Funcionalidades principales disponibles o contempladas para esta solución.
          </p>
        </div>

        <div class="features-grid">
          <article
            v-for="(feature, index) in product.features"
            :key="`${product.id}-feature-${index}`"
            class="feature-item"
          >
            <div class="feature-icon">
              <v-icon size="23">{{ feature.icon }}</v-icon>
            </div>
            <div>
              <h3>{{ feature.title }}</h3>
              <p>{{ feature.description }}</p>
            </div>
          </article>
        </div>
      </section>

      <!-- Acceso de demostración -->
      <section class="detail-section demo-section">
        <div class="demo-card">
          <div class="demo-card-copy">
            <div class="eyebrow"><span></span> PRUEBA EL PRODUCTO</div>
            <h2>Acceso de demostración</h2>
            <p>
              Explora la plataforma y conoce su experiencia de uso mediante un
              entorno de demostración independiente.
            </p>
          </div>

          <div class="demo-access">
            <div class="demo-access-heading">
              <div class="demo-access-icon">
                <v-icon size="26">mdi-account-key-outline</v-icon>
              </div>

              <div>
                <h3>Credenciales de prueba</h3>
                <p>Selecciona un dato para copiarlo o copia la cuenta completa.</p>
              </div>

              <a
                v-if="product.demoUrl"
                :href="product.demoUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="demo-access-link"
              >
                Abrir demo
                <v-icon size="16">mdi-arrow-top-right</v-icon>
              </a>
            </div>

            <div class="demo-credentials">
              <article
                v-for="account in product.demoAccounts"
                :key="account.phone"
                class="credential-card"
              >
                <h4>{{ account.role }}</h4>

                <div class="credential-row">
                  <span class="credential-label">Teléfono</span>
                  <code>{{ account.phone }}</code>
                  <button type="button" @click="copyText(account.phone)">
                    Copiar
                  </button>
                </div>

                <div class="credential-row">
                  <span class="credential-label">Contraseña</span>
                  <code>{{ account.password }}</code>
                  <button type="button" @click="copyText(account.password)">
                    Copiar
                  </button>
                </div>

                <button
                  type="button"
                  class="copy-account"
                  @click="copyText(`Teléfono: ${account.phone}\nContraseña: ${account.password}`)"
                >
                  <v-icon size="16">mdi-content-copy</v-icon>
                  Copiar cuenta completa
                </button>
              </article>
            </div>

            <p v-if="copyMessage" class="copy-message" role="status">
              <v-icon size="16">mdi-check-circle-outline</v-icon>
              {{ copyMessage }}
            </p>
          </div>

          <p class="security-note">
            <v-icon size="15">mdi-shield-lock-outline</v-icon>
            Los accesos de demostración deben ser independientes de las cuentas
            administrativas y de producción.
          </p>
        </div>
      </section>

      <!-- Contacto -->
      <section class="detail-cta">
        <div class="cta-icon">
          <v-icon size="30">mdi-message-text-outline</v-icon>
        </div>
        <div class="cta-copy">
          <h2>¿Quieres más información?</h2>
          <p>Conversemos sobre esta solución y cómo puede adaptarse a tu negocio.</p>
        </div>
        <router-link
          :to="{
            path: '/contacto',
            query: { solucion: product.id }
          }"
          class="primary-button"
        >
          Contactar a EMSOFE
          <v-icon size="18">mdi-arrow-right</v-icon>
        </router-link>
      </section>
    </div>
  </section>

  <section v-else class="product-not-found">
    <div class="not-found-content">
      <div class="not-found-icon">
        <v-icon size="38">mdi-package-variant-remove</v-icon>
      </div>
      <span class="not-found-eyebrow">EMSOFE</span>
      <h1>Producto no encontrado</h1>
      <p>
        El producto que buscas no existe o la dirección no es válida.
      </p>
      <router-link to="/soluciones" class="primary-button">
        Ver soluciones
        <v-icon size="18">mdi-arrow-right</v-icon>
      </router-link>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ProductoDetallePage',

  props: {
    slug: {
      type: String,
      required: true
    }
  },

  data() {
    return {
      copyMessage: '',
      copyMessageTimer: null,
      products: {
        pia: {
          id: 'pia',
          name: 'PIA',
          category: 'PLATAFORMA INTELIGENTE DE AGENDAMIENTO',
          icon: 'mdi-calendar-clock-outline',
          description:
            'PIA es un marketplace móvil de belleza, estética y cuidado personal que conecta a clientes con negocios y profesionales. Desde tu celular, explora servicios, conoce las opciones disponibles y solicita reservas de forma fácil y rápida.',
          demoUrl: 'https://pia-test.emsofe.com/',
          demoNote:
            'También puedes conocer la experiencia pública de Barbería Barbeitus.',
          credentialsMessage: `Credenciales de demostración
            Utiliza estas cuentas únicamente para explorar la demostración de PIA.`,
          demoAccounts: [
            {
              role: 'Profesional',
              phone: '70000200',
              password: '123456'
            },
            {
              role: 'Profesional',
              phone: '60514997',
              password: '123456'
            },
            {
              role: 'Varios Profesionales',
              phone: '70000001 - 70000199',
              password: 'proyecto-itzel-adrian'
            },
          ],
          gallery: [
            {
              title: 'Exploración pública',
              note: 'Conoce los negocios y servicios disponibles.',
              image: '/images/pia/pia-inicio.jpeg'
            },
            {
              title: 'Perfil del negocio',
              note: 'Consulta la información de cada negocio.',
              image: '/images/pia/pia-negocio.jpeg'
            },
            {
              title: 'Servicios y reservas',
              note: 'Explora los servicios y el proceso de reserva.',
              image: '/images/pia/pia-reservas.jpeg'
            }
          ],
          video: '/images/pia/pia-presentacion.mp4',
          features: [
            {
              icon: 'mdi-store-outline',
              title: 'Negocios',
              description: 'Registra tu negocio, publica tus servicios y presenta a tus profesionales. ¡Hazte visible y llega a más clientes!'
            },
            {
              icon: 'mdi-calendar-check-outline',
              title: 'Reservas',
              description: 'Simplifica la solicitud y gestión de citas y reservas para organizar mejor tu atención.'
            },
            {
              icon: 'mdi-content-cut',
              title: 'Servicios',
              description: 'Descubre servicios de calidad, compara sus opciones y encuentra fácilmente lo que necesitas, cuando lo necesitas.'
            },
            {
              icon: 'mdi-account-group-outline',
              title: 'Clientes',
              description: 'Organiza la información de tus clientes y mejora la calidad de tu atención.'
            },
            {
              icon: 'mdi-lock-open',
              title: 'Login Clientes',
              description: 'Accede de forma fácil y rápida: solo necesitas tu nombre y número de teléfono, sin crear una cuenta ni iniciar sesión.'
            },
          ]
        },

        gra: {
          id: 'gra',
          name: 'GRA',
          category: 'WEB APP PARA PELUQUERIAS',
          icon: 'mdi-content-cut',
          description:
            'Gestión de Reservas Adrián (GRA) es una solución web para peluquerías que permite presentar el negocio y sus servicios, facilitando que los clientes consulten la información y soliciten sus citas de manera sencilla.',
          demoUrl:
            'https://peluqueria-test.emsofe.com/barberia-barbeitus',
          demoNote:
            'Esta demostración utiliza el perfil público de Barbería Barbeitus.',
          credentialsMessage:
            'El perfil público puede visitarse sin credenciales. Los accesos privados de administración no se publican aquí.',
          demoAccounts: [
            {
              role: 'Peluquero',
              phone: '70369766',
              password: 'rudolf'
            },
            {
              role: 'Cliente',
              phone: '70000003',
              password: ''
            },
            {
              role: 'Varios Clientes',
              phone: '70000001 - 70000199',
              password: ''
            },
          ],
          gallery: [
            {
              title: 'Página de la peluquería',
              note: 'Presentación del negocio y los servicios disponibles.',
              image: '/images/gra/gra-inicio.png'
            },
            {
              title: 'Reserva de citas',
              note: 'El cliente selecciona un servicio, una fecha y un horario disponible.',
              image: '/images/gra/gra-reserva.png'
            },
            {
              title: 'Panel de administración',
              note: 'Consulta las citas, los clientes y los ingresos del negocio.',
              image: '/images/gra/gra-administracion.png'
            }
          ],

          video: '/images/gra/gra-presentacion.mp4',

          features: [
            {
              icon: 'mdi-calendar-check-outline',
              title: 'Gestión de reservas',
              description: 'Organiza y consulta las citas de la peluquería desde un solo lugar.'
            },
            {
              icon: 'mdi-storefront-outline',
              title: 'Presencia digital',
              description: 'Una página pública para que los clientes conozcan la peluquería y encuentren su información.'
            },
            {
              icon: 'mdi-format-list-bulleted',
              title: 'Servicios de la peluquería',
              description: 'Muestra los servicios disponibles para que los clientes puedan conocer la oferta del negocio.'
            },
            {
              icon: 'mdi-account-group-outline',
              title: 'Atención a los clientes',
              description: 'Facilita que los clientes consulten la información del negocio y se comuniquen para coordinar sus citas.'
            },
            {
              icon: 'mdi-cellphone',
              title: 'Acceso desde telefono celular',
              description: 'Consulta la web app desde tu celular. con la url, luego podras instalar en tu celular la app GRA.'
            }
          ]
        },

        'hotel-ghi': {
          id: 'hotel-ghi',
          name: 'Hotel GHI',
          category: 'SISTEMA DE GESTIÓN HOTELERA',
          icon: 'mdi-bed-outline',
          description:
            'Sistema de gestión hotelera orientado a organizar habitaciones, reservas, huéspedes y operaciones del establecimiento desde una plataforma centralizada.',
          demoUrl: null,
          demoNote: '',
          credentialsMessage:
            'La demostración estará disponible cuando se publique el entorno de prueba del sistema.',
          gallery: [
            { title: 'Panel de gestión', note: 'Captura pendiente' },
            { title: 'Habitaciones', note: 'Captura pendiente' },
            { title: 'Reservas y huéspedes', note: 'Captura pendiente' }
          ],
          features: [
            {
              icon: 'mdi-bed-outline',
              title: 'Habitaciones',
              description: 'Organización y seguimiento de la información y estado de las habitaciones.'
            },
            {
              icon: 'mdi-calendar-check-outline',
              title: 'Reservas',
              description: 'Gestión de las reservas y de la información asociada a las estadías.'
            },
            {
              icon: 'mdi-account-multiple-outline',
              title: 'Huéspedes',
              description: 'Registro y consulta de la información de los huéspedes.'
            },
            {
              icon: 'mdi-view-dashboard-outline',
              title: 'Operaciones',
              description: 'Consulta centralizada de información operativa del establecimiento.'
            }
          ]
        }
      }
    };
  },

  computed: {
    product() {
      return this.products[this.slug] || null;
    }
  },

  mounted() {
    document.title = this.product
      ? `${this.product.name} | EMSOFE`
      : 'Producto no encontrado | EMSOFE';
  },

  watch: {
    slug() {
      document.title = this.product
        ? `${this.product.name} | EMSOFE`
        : 'Producto no encontrado | EMSOFE';

      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  },
  methods: {
    async copyText(text) {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          const textarea = document.createElement('textarea');
          textarea.value = text;
          textarea.setAttribute('readonly', '');
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();

          const copied = document.execCommand('copy');
          document.body.removeChild(textarea);

          if (!copied) {
            throw new Error('No se pudo copiar el texto');
          }
        }

        this.copyMessage = 'Copiado al portapapeles.';
      } catch (error) {
        this.copyMessage = 'No se pudo copiar. Selecciona y copia el texto manualmente.';
      }

      window.clearTimeout(this.copyMessageTimer);
      this.copyMessageTimer = window.setTimeout(() => {
        this.copyMessage = '';
      }, 2500);
    }
  }
};
</script>

<style scoped>
.product-detail-page {
  min-height: 75vh;
  padding: 30px 0 90px;
  background:
    radial-gradient(ellipse at 78% 8%, rgba(27, 58, 88, .28), transparent 36%),
    var(--emsofe-bg);
}

.detail-container {
  width: min(1240px, calc(100% - 80px));
  margin: 0 auto;
}

.breadcrumb {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 9px;
  margin-bottom: 48px;
  color: var(--emsofe-muted);
  font-size: 12px;
}

.breadcrumb a {
  color: var(--emsofe-muted);
  transition: color .2s ease;
}

.breadcrumb a:hover,
.breadcrumb span {
  color: var(--emsofe-gold-light);
}

.product-hero {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(280px, .8fr);
  align-items: center;
  gap: 50px;
  min-height: 390px;
  padding: 45px 0 65px;
  border-bottom: 1px solid var(--emsofe-border-soft);
  overflow: hidden;
}

.hero-copy {
  position: relative;
  z-index: 2;
  max-width: 720px;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--emsofe-gold);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
  line-height: 1.5;
}

.eyebrow span {
  width: 30px;
  height: 2px;
  flex: 0 0 auto;
  background: var(--emsofe-gold);
}

.product-hero h1 {
  margin: 23px 0 17px;
  color: var(--emsofe-white);
  font-size: clamp(42px, 6vw, 68px);
  font-weight: 600;
  letter-spacing: -2.5px;
  line-height: 1.08;
}

.hero-description {
  max-width: 690px;
  color: var(--emsofe-text);
  font-size: 16px;
  line-height: 1.8;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 13px;
  margin-top: 30px;
}

.primary-button,
.secondary-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 49px;
  padding: 0 19px;
  border-radius: 9px;
  font-size: 12px;
  font-weight: 700;
  transition: transform .2s ease, border-color .2s ease, background .2s ease;
}

.primary-button {
  color: #07182A;
  background: linear-gradient(120deg, #F5CE82, #D9A449);
}

.secondary-button {
  color: var(--emsofe-gold-light);
  border: 1px solid var(--emsofe-border);
  background: rgba(10, 31, 51, .35);
}

.primary-button:hover,
.secondary-button:hover {
  transform: translateY(-2px);
}

.secondary-button:hover {
  border-color: var(--emsofe-gold);
}

.demo-note {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 18px;
  color: var(--emsofe-muted);
  font-size: 11px;
  line-height: 1.6;
}

.demo-note .v-icon {
  flex: 0 0 auto;
  color: var(--emsofe-gold);
}

.hero-mark {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 290px;
}

.hero-mark-inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  width: 205px;
  height: 205px;
  border: 1px solid rgba(217, 164, 73, .38);
  border-radius: 50%;
  color: var(--emsofe-gold);
  background: radial-gradient(circle, rgba(217, 164, 73, .12), rgba(10, 31, 51, .15) 70%);
  box-shadow: 0 0 70px rgba(217, 164, 73, .08);
}

.hero-mark-inner span {
  color: var(--emsofe-gold-light);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 5px;
}

.hero-orbit {
  position: absolute;
  width: 270px;
  height: 270px;
  border: 1px solid rgba(217, 164, 73, .13);
  border-radius: 50%;
}

.hero-orbit-two {
  width: 330px;
  height: 330px;
  border-color: rgba(217, 164, 73, .07);
}

.detail-section {
  padding-top: 76px;
}

.section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 30px;
  margin-bottom: 28px;
}

.section-heading h2,
.demo-card h2,
.detail-cta h2 {
  margin: 13px 0 0;
  color: var(--emsofe-white);
  font-size: clamp(25px, 3vw, 34px);
  font-weight: 600;
  letter-spacing: -.8px;
}

.section-heading > p {
  max-width: 390px;
  margin: 0 0 3px;
  color: var(--emsofe-muted);
  font-size: 13px;
  line-height: 1.7;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.gallery-item {
  min-width: 0;
}

.gallery-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 11px;
  min-height: 210px;
  padding: 25px;
  border: 1px dashed rgba(217, 164, 73, .3);
  border-radius: 13px;
  color: var(--emsofe-gold);
  background: linear-gradient(145deg, rgba(14, 37, 59, .72), rgba(6, 23, 43, .55));
  text-align: center;
}

.gallery-placeholder strong {
  color: var(--emsofe-white);
  font-size: 13px;
  font-weight: 600;
}

.gallery-placeholder span {
  color: var(--emsofe-muted);
  font-size: 11px;
}

.content-note {
  margin-top: 14px;
  color: var(--emsofe-muted);
  font-size: 11px;
}

.video-placeholder {
  display: grid;
  place-items: center;
  min-height: 370px;
  padding: 30px;
  border: 1px solid var(--emsofe-border);
  border-radius: 15px;
  background:
    radial-gradient(ellipse at center, rgba(27, 58, 88, .5), transparent 58%),
    linear-gradient(145deg, rgba(14, 37, 59, .8), rgba(6, 23, 43, .8));
  text-align: center;
}

.video-placeholder-content {
  max-width: 440px;
}

.play-icon {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  margin: 0 auto 20px;
  border: 1px solid rgba(217, 164, 73, .55);
  border-radius: 50%;
  color: #07182A;
  background: linear-gradient(120deg, #F5CE82, #D9A449);
}

.video-placeholder h3 {
  margin-bottom: 9px;
  color: var(--emsofe-white);
  font-size: 21px;
  font-weight: 600;
}

.video-placeholder p {
  color: var(--emsofe-muted);
  font-size: 13px;
  line-height: 1.7;
}

.video-placeholder-content > span {
  display: inline-block;
  margin-top: 15px;
  color: var(--emsofe-gold);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 2px;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  min-height: 125px;
  padding: 23px;
  border: 1px solid var(--emsofe-border-soft);
  border-radius: 12px;
  background: rgba(10, 31, 51, .45);
}

.feature-icon {
  display: grid;
  place-items: center;
  flex: 0 0 45px;
  width: 45px;
  height: 45px;
  border: 1px solid var(--emsofe-border);
  border-radius: 10px;
  color: var(--emsofe-gold);
}

.feature-item h3 {
  margin: 1px 0 7px;
  color: var(--emsofe-white);
  font-size: 14px;
  font-weight: 600;
}

.feature-item p {
  margin: 0;
  color: var(--emsofe-muted);
  font-size: 12px;
  line-height: 1.65;
}

.demo-card {
  padding: 34px;
  border: 1px solid var(--emsofe-border);
  border-radius: 15px;
  background: linear-gradient(135deg, rgba(14, 37, 59, .88), rgba(6, 23, 43, .78));
}

.demo-card-copy {
  max-width: 690px;
}

.demo-card-copy > p {
  margin-top: 12px;
  color: var(--emsofe-text);
  font-size: 13px;
  line-height: 1.7;
}

.demo-access {
  display: block;
  margin-top: 26px;
  padding: 22px;
  border: 1px solid var(--emsofe-border-soft);
  border-radius: 11px;
  background: rgba(3, 17, 31, .38);
}

.demo-access-heading {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 20px;
}

.demo-access-heading > div:nth-child(2) {
  flex: 1;
  min-width: 0;
}

.demo-access-heading h3 {
  margin: 0 0 5px;
  color: var(--emsofe-white);
  font-size: 15px;
}

.demo-access-heading p {
  margin: 0;
  color: var(--emsofe-muted);
  font-size: 12px;
  line-height: 1.5;
}

.demo-access-icon {
  display: grid;
  place-items: center;
  flex: 0 0 46px;
  width: 46px;
  height: 46px;
  border-radius: 10px;
  color: var(--emsofe-gold);
  background: rgba(217, 164, 73, .1);
}

.demo-credentials {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.credential-card {
  min-width: 0;
  padding: 17px;
  border: 1px solid var(--emsofe-border-soft);
  border-radius: 10px;
  background: rgba(10, 31, 51, .55);
}

.credential-card h4 {
  margin: 0 0 15px;
  color: var(--emsofe-white);
  font-size: 14px;
}

.credential-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 7px 10px;
  align-items: center;
  margin-top: 12px;
}

.credential-label {
  grid-column: 1 / -1;
  color: var(--emsofe-muted);
  font-size: 11px;
}

.credential-row code {
  min-width: 0;
  overflow-wrap: anywhere;
  color: var(--emsofe-text);
  font-size: 13px;
}

.credential-row button,
.copy-account {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 35px;
  padding: 0 12px;
  border: 1px solid var(--emsofe-border);
  border-radius: 7px;
  color: var(--emsofe-gold-light);
  background: transparent;
  font-size: 11px;
  cursor: pointer;
}

.credential-row button:hover,
.copy-account:hover {
  border-color: var(--emsofe-gold);
  background: rgba(217, 164, 73, .08);
}

.copy-account {
  width: 100%;
  margin-top: 17px;
}

.copy-message {
  display: flex;
  align-items: center;
  gap: 7px;
  margin: 15px 0 0;
  color: var(--emsofe-gold-light);
  font-size: 12px;
}

.demo-access-link {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--emsofe-gold-light);
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
}

@media (max-width: 700px) {
  .demo-access-heading {
    flex-wrap: wrap;
  }

  .demo-access-heading > div:nth-child(2) {
    flex-basis: calc(100% - 65px);
  }

  .demo-credentials {
    grid-template-columns: 1fr;
  }

  .demo-access-link {
    margin-left: 60px;
  }
}

.demo-access-text {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 5px;
}

.demo-access-text strong {
  color: var(--emsofe-white);
  font-size: 13px;
}

.demo-access-text span {
  color: var(--emsofe-muted);
  font-size: 11px;
  line-height: 1.5;
}

.demo-access-link,
.demo-pending {
  color: var(--emsofe-gold-light);
  font-size: 12px;
  font-weight: 700;
  white-space: nowrap;
}

.security-note {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  margin: 17px 0 0;
  color: var(--emsofe-muted);
  font-size: 10px;
  line-height: 1.6;
}

.security-note .v-icon {
  flex: 0 0 auto;
  color: var(--emsofe-gold);
}

.detail-cta {
  display: flex;
  align-items: center;
  gap: 22px;
  margin-top: 75px;
  padding: 30px;
  border: 1px solid var(--emsofe-border);
  border-radius: 14px;
  background: rgba(10, 31, 51, .65);
}

.cta-icon {
  display: grid;
  place-items: center;
  flex: 0 0 60px;
  width: 60px;
  height: 60px;
  border: 1px solid var(--emsofe-border);
  border-radius: 12px;
  color: var(--emsofe-gold);
}

.cta-copy {
  flex: 1;
}

.detail-cta h2 {
  margin: 0 0 7px;
  font-size: 21px;
}

.detail-cta p {
  margin: 0;
  color: var(--emsofe-muted);
  font-size: 12px;
  line-height: 1.6;
}


.product-not-found {
  display: grid;
  place-items: center;
  min-height: 65vh;
  padding: 70px 24px;
  color: var(--emsofe-white);
  background:
    radial-gradient(ellipse at 50% 35%, rgba(27, 58, 88, .32), transparent 55%),
    var(--emsofe-bg);
  text-align: center;
}

.not-found-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 520px;
}

.not-found-icon {
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  margin-bottom: 22px;
  border: 1px solid var(--emsofe-border);
  border-radius: 18px;
  color: var(--emsofe-gold);
  background: rgba(10, 31, 51, .55);
}

.not-found-eyebrow {
  color: var(--emsofe-gold);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 3px;
}

.not-found-content h1 {
  margin: 14px 0 10px;
  font-size: clamp(30px, 5vw, 42px);
  font-weight: 600;
  letter-spacing: -1px;
}

.not-found-content p {
  margin: 0 0 25px;
  color: var(--emsofe-muted);
  font-size: 14px;
  line-height: 1.7;
}

@media (max-width: 850px) {
  .detail-container {
    width: calc(100% - 48px);
  }

  .product-hero {
    gap: 20px;
  }

  .hero-mark-inner {
    width: 165px;
    height: 165px;
  }

  .hero-orbit {
    width: 220px;
    height: 220px;
  }

  .hero-orbit-two {
    width: 270px;
    height: 270px;
  }

  .gallery-grid {
    gap: 12px;
  }

  .gallery-placeholder {
    min-height: 175px;
    padding: 15px;
  }
}

@media (max-width: 650px) {
  .product-detail-page {
    padding: 22px 0 60px;
  }

  .detail-container {
    width: calc(100% - 36px);
  }

  .breadcrumb {
    margin-bottom: 25px;
    font-size: 11px;
  }

  .product-hero {
    grid-template-columns: 1fr;
    gap: 15px;
    padding: 25px 0 40px;
  }

  .product-hero h1 {
    margin-top: 18px;
    font-size: 43px;
    letter-spacing: -1.5px;
  }

  .hero-description {
    font-size: 14px;
  }

  .hero-mark {
    display: none;
  }

  .hero-actions {
    flex-direction: column;
  }

  .hero-actions > * {
    width: 100%;
  }

  .detail-section {
    padding-top: 55px;
  }

  .section-heading {
    display: block;
    margin-bottom: 22px;
  }

  .section-heading > p {
    margin-top: 12px;
  }

  .gallery-grid,
  .features-grid {
    grid-template-columns: 1fr;
  }

  .gallery-placeholder {
    min-height: 175px;
  }

  .video-placeholder {
    min-height: 270px;
  }

  .demo-card {
    padding: 23px;
  }

  .demo-access {
    flex-wrap: wrap;
    padding: 16px;
  }

  .demo-access-text {
    min-width: calc(100% - 70px);
  }

  .demo-access-link,
  .demo-pending {
    margin-left: 64px;
  }

  .detail-cta {
    flex-direction: column;
    align-items: stretch;
    margin-top: 55px;
    padding: 24px;
  }

  .detail-cta .primary-button {
    width: 100%;
  }
}

.gallery-image {
  overflow: hidden;
  border: 1px solid var(--emsofe-border-soft);
  border-radius: 13px;
  background: rgba(6, 23, 43, .75);
}

/* .gallery-image img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
} */
.gallery-image img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
}

.gallery-image-caption {
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 15px;
}

.gallery-image-caption strong {
  color: var(--emsofe-white);
  font-size: 13px;
}

.gallery-image-caption span {
  color: var(--emsofe-muted);
  font-size: 11px;
  line-height: 1.5;
}

.demo-video {
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
  overflow: hidden;
  border: 1px solid var(--emsofe-border);
  border-radius: 16px;
  background: #000;
}

.demo-video video {
  display: block;
  width: 100%;
  max-height: 650px;
  object-fit: contain;
}

.demo-credentials {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.credential-card {
  padding: 18px;
  border: 1px solid var(--emsofe-border-soft);
  border-radius: 14px;
  background: rgba(6, 23, 43, 0.7);
}

.credential-card h3 {
  margin: 0 0 14px;
  color: var(--emsofe-white);
}

.credential-row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px;
  align-items: center;
  margin-bottom: 10px;
}

.credential-label {
  grid-column: 1 / -1;
  color: var(--emsofe-muted);
  font-size: 12px;
}

.credential-row code {
  overflow-wrap: anywhere;
  color: var(--emsofe-white);
}

.credential-row button,
.copy-account {
  padding: 8px 12px;
  border: 1px solid var(--emsofe-border);
  border-radius: 8px;
  background: transparent;
  color: var(--emsofe-gold);
  cursor: pointer;
}

.copy-account {
  width: 100%;
  margin-top: 8px;
}

.copy-message {
  grid-column: 1 / -1;
  color: var(--emsofe-gold);
}

@media (max-width: 700px) {
  .demo-credentials {
    grid-template-columns: 1fr;
  }
}
</style>
