<template>
  <section class="projects-page">
    <div class="projects-container">
      <header class="projects-heading">
        <div class="eyebrow">
          <span></span>
          NUESTRO TRABAJO
        </div>

        <h1>
          Tecnología que
          <span>transforma negocios.</span>
        </h1>

        <p>
          Creamos soluciones digitales para optimizar
          la gestión y los procesos de cada organización.
          Conoce nuestros productos y explora sus demostraciones.
        </p>
      </header>

      <div class="projects-grid">
        <article
          v-for="project in projects"
          :key="project.id"
          class="project-card"
          :class="`project-${project.id}`"
        >
          <!-- GALERÍA DEL PROYECTO -->
          <div class="project-gallery">
            <div v-if="project.screenshots && project.screenshots.length" class="screenshot-gallery" :class="{ 'screenshot-gallery-single': project.screenshots.length === 1 }">
              <img
                v-for="(screenshot, index) in project.screenshots"
                :key="index"
                :src="screenshot.src"
                :alt="screenshot.alt || `Captura de ${project.name}`"
                class="project-screenshot"
                loading="lazy"
              />
            </div>

            <div v-else class="screenshot-placeholder">
              <div class="placeholder-content">

                <v-icon size="36">mdi-image-multiple-outline</v-icon>
                <span>CONOCE PIA</span>
                <small>Explora la plataforma y sus funcionalidades</small>
              </div>

              <div class="placeholder-corner"></div>
            </div>

            <span
              v-if="project.demoUrl"
              class="demo-indicator"
            >
              <span></span>
              DEMOSTRACIÓN DISPONIBLE
            </span>
          </div>

          <!-- INFORMACIÓN -->
          <div class="project-card-top">
            <div class="project-icon">
              <v-icon :icon="project.icon" size="36" />
            </div>

            <span class="project-category">
              {{ project.category }}
            </span>
          </div>

          <div class="project-information">
            <h2>{{ project.name }}</h2>
            <p>{{ project.description }}</p>

            <div
              v-if="project.relationship"
              class="project-relationship"
            >
              <v-icon size="16">mdi-link-variant</v-icon>
              {{ project.relationship }}
            </div>

            <div class="project-tags">
              <span
                v-for="tag in project.tags"
                :key="tag"
              >
                {{ tag }}
              </span>
            </div>
          </div>

          <!-- ACCIONES -->
          <div class="project-actions">
            <router-link
              :to="{
                name: 'ProductoDetalle',
                params: { slug: project.slug }
              }"
              class="project-detail-button"
            >
              Conocer el producto
              <v-icon size="18">mdi-arrow-right</v-icon>
            </router-link>

            <a
              v-if="project.demoUrl"
              :href="project.demoUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="demo-button"
            >
              <v-icon size="18">mdi-open-in-new</v-icon>
              {{ project.demoLabel }}
            </a>

            <a
              v-if="project.relatedUrl"
              :href="project.relatedUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="related-button"
            >
              <v-icon size="17">mdi-storefront-outline</v-icon>
              {{ project.relatedLabel }}
            </a>

            <router-link
              :to="{
                path: '/contacto',
                query: { proyecto: project.id }
              }"
              class="project-link"
            >
              Solicitar información
              <v-icon size="18">mdi-arrow-right</v-icon>
            </router-link>
          </div>
        </article>
      </div>

      <!-- LLAMADA COMERCIAL -->
      <section class="projects-bottom">
        <div class="bottom-decoration">
          <v-icon size="34">mdi-code-braces</v-icon>
        </div>

        <div class="bottom-content">
          <h2>¿Tienes una idea en mente?</h2>
          <p>
            Podemos convertir tus necesidades en una
            solución tecnológica.
          </p>
        </div>

        <router-link to="/contacto" class="bottom-button">
          Cuéntanos tu proyecto
          <v-icon size="18">mdi-arrow-right</v-icon>
        </router-link>
      </section>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ProyectosPage',

  data() {
    return {
      projects: [
        {
          id: 'pia',
          slug: 'pia',
          name: 'PIA',
          category: 'PIA - Marketplace de Servicio de Belleza y Estética',
          icon: 'mdi-calendar-clock-outline',
          description:
            'PIA es un marketplace de servicios de belleza, estética y cuidado personal que conecta a clientes con negocios y profesionales. Desde su celular, los clientes pueden descubrir servicios, conocer los negocios y solicitar citas o reservas de manera fácil y rápida.',
          tags: [
            'Belleza y estética',
            'Negocios y profesionales',
            'Servicios',
            'Descuentos y reservas'
          ],
          demoUrl: 'https://pia-test.emsofe.com/',
          demoLabel: 'Probar plataforma PIA',
          relatedUrl:
            'https://peluqueria-test.emsofe.com/barberia-barbeitus',
          relatedLabel: 'Ver implementación Barbeitus',
          relationship:
            'Plataforma principal con una implementación en funcionamiento para barberías.',
          screenshots: [
            {
              src: '/images/pia/portada-pia.png',
              alt: 'PIA, Marketplace de Servicio de Belleza y Estética'
            }
          ]
        },

        {
          id: 'gra',
          slug: 'gra',
          name: 'GRA',
          category: 'GRA - Gestion de Reserva Adrian',
          icon: 'mdi-content-cut',
          description:
            'GRA es un web app que gestiona las reservas y clientes de forma ordenada y ayuda al Peluquero a controlar el servicio que ofrece a sus clientes, de manera profesional.',
          tags: [
            'Web App',
            'Servicios',
            'Clientes',
            'Reservas',
            'Sencillo y Practico'
          ],
          demoUrl:
            'https://peluqueria-test.emsofe.com/barberia-barbeitus',
          demoLabel: 'Visitar demostración',
          relationship:
            'Demostración pública disponible mediante el perfil Barbería Barbeitus.',
          screenshots: [
            {
              src: '/images/gra/portada-gra.png',
              alt: 'GRA, Gestion de Reservas Adrian'
            }
          ]
        },

        {
          id: 'hotel-ghi',
          slug: 'hotel-ghi',
          name: 'Hotel GHI',
          category: 'GESTIÓN HOTELERA',
          icon: 'mdi-bed-outline',
          description:
            'Sistema de gestión hotelera orientado a organizar habitaciones, reservas, huéspedes y operaciones del establecimiento.',
          tags: [
            'Habitaciones',
            'Reservas',
            'Huéspedes',
            'Operaciones'
          ],
          demoUrl: null,
          demoLabel: '',
          relationship:
            'Demostración en preparación.',
          screenshots: []
        }
      ]
    };
  }
};
</script>

<style scoped>
.projects-page {
  min-height: 75vh;
  padding: 70px 0 90px;
  background:
    radial-gradient(
      ellipse at 85% 15%,
      rgba(27, 58, 88, .24),
      transparent 40%
    ),
    var(--emsofe-bg);
}

.projects-container {
  width: min(1380px, calc(100% - 80px));
  margin: 0 auto;
}

.projects-heading {
  max-width: 760px;
  margin-bottom: 55px;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 14px;
  color: var(--emsofe-gold);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 3px;
}

.eyebrow span {
  width: 35px;
  height: 2px;
  background: var(--emsofe-gold);
}

.projects-heading h1 {
  margin: 25px 0 17px;
  color: var(--emsofe-white);
  font-size: clamp(40px, 5vw, 62px);
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -2px;
}

.projects-heading h1 span {
  display: block;
  color: var(--emsofe-gold);
}

.projects-heading p {
  max-width: 620px;
  color: var(--emsofe-text);
  font-size: 16px;
  line-height: 1.8;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;
}

.project-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 590px;
  padding: 22px;
  overflow: hidden;
  border: 1px solid var(--emsofe-border);
  border-radius: 15px;
  background: linear-gradient(
    145deg,
    rgba(16, 40, 63, .9),
    rgba(6, 23, 43, .95)
  );
  transition:
    transform .25s ease,
    border-color .25s ease,
    box-shadow .25s ease;
}

.project-card:hover {
  transform: translateY(-5px);
  border-color: var(--emsofe-gold);
  box-shadow: 0 20px 45px rgba(0, 0, 0, .2);
}

/* GALERÍA */

.project-gallery {
  position: relative;
  width: 100%;
  height: 260px;
  margin-bottom: 25px;
  overflow: hidden;
  border: 1px solid var(--emsofe-border-soft);
  border-radius: 11px;
  background:
    radial-gradient(
      circle at center,
      rgba(36, 72, 105, .38),
      transparent 65%
    ),
    #07192b;
}

.screenshot-gallery {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
  height: 100%;
  gap: 3px;
  overflow: hidden;
}

.project-screenshot {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  background: #071a2d;
}

.screenshot-placeholder {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background:
    linear-gradient(
      135deg,
      rgba(20, 48, 73, .7),
      rgba(5, 20, 36, .95)
    );
}

.placeholder-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 11px;
  color: var(--emsofe-gold);
}

.placeholder-content span {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
}

.placeholder-content small {
  color: var(--emsofe-muted);
  font-size: 10px;
}

.placeholder-corner {
  position: absolute;
  right: -35px;
  bottom: -65px;
  width: 145px;
  height: 145px;
  border: 1px solid rgba(225, 177, 91, .2);
  border-radius: 50%;
}

.demo-indicator {
  position: absolute;
  top: 12px;
  left: 12px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 11px;
  border: 1px solid rgba(225, 177, 91, .5);
  border-radius: 30px;
  color: var(--emsofe-gold-light);
  background: rgba(5, 20, 36, .88);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1px;
}

.demo-indicator > span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #10B981;
  box-shadow: 0 0 9px #10B981;
}

/* INFORMACIÓN */

.project-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
}

.project-icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 65px;
  height: 65px;
  border: 1px solid var(--emsofe-border);
  border-radius: 13px;
  color: var(--emsofe-gold);
}

.project-category {
  color: var(--emsofe-gold);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-align: right;
}

.project-information {
  margin-top: 24px;
}

.project-information h2 {
  margin-bottom: 12px;
  color: var(--emsofe-white);
  font-size: 25px;
  font-weight: 600;
}

.project-information p {
  max-width: 510px;
  color: var(--emsofe-text);
  font-size: 14px;
  line-height: 1.8;
}

.project-relationship {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 12px;
  color: var(--emsofe-gold-light);
  font-size: 11px;
  line-height: 1.6;
}

.project-relationship .v-icon {
  flex-shrink: 0;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  margin-top: 19px;
}

.project-tags span {
  padding: 7px 11px;
  border: 1px solid var(--emsofe-border-soft);
  border-radius: 30px;
  color: var(--emsofe-muted);
  font-size: 11px;
}

/* ACCIONES */
.project-detail-button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 47px;
  padding: 10px 15px;
  border: 1px solid var(--emsofe-gold);
  border-radius: 9px;
  color: #07182A;
  background: linear-gradient(120deg, #F5CE82, #D9A449);
  font-size: 12px;
  font-weight: 700;
  transition: filter .2s, transform .2s;
}

.project-detail-button:hover {
  filter: brightness(1.08);
  transform: translateY(-2px);
}

.project-actions {
  display: flex;
  flex-direction: column;
  gap: 11px;
  margin-top: auto;
  padding-top: 25px;
}

.demo-button,
.related-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 47px;
  padding: 10px 15px;
  border-radius: 9px;
  font-size: 12px;
  font-weight: 700;
  text-align: center;
  transition:
    background .2s,
    color .2s,
    border-color .2s,
    transform .2s;
}

.demo-button {
  border: 1px solid var(--emsofe-gold);
  color: #07182A;
  background: linear-gradient(120deg, #F5CE82, #D9A449);
}

.demo-button:hover {
  filter: brightness(1.08);
  transform: translateY(-2px);
}

.related-button {
  border: 1px solid var(--emsofe-border);
  color: var(--emsofe-gold-light);
  background: rgba(225, 177, 91, .04);
}

.related-button:hover {
  border-color: var(--emsofe-gold);
  background: rgba(225, 177, 91, .1);
}

.project-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  padding-top: 12px;
  color: var(--emsofe-gold-light);
  font-size: 13px;
  font-weight: 600;
  transition: color .2s;
}

.project-link:hover {
  color: var(--emsofe-white);
}

/* LLAMADA COMERCIAL */

.projects-bottom {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-top: 55px;
  padding: 30px;
  border: 1px solid var(--emsofe-border);
  border-radius: 15px;
  background: rgba(10, 31, 51, .7);
}

.bottom-decoration {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 65px;
  height: 65px;
  border: 1px solid var(--emsofe-border);
  border-radius: 13px;
  color: var(--emsofe-gold);
}

.bottom-content {
  flex: 1;
}

.bottom-content h2 {
  margin-bottom: 8px;
  color: var(--emsofe-white);
  font-size: 22px;
}

.bottom-content p {
  color: var(--emsofe-muted);
  font-size: 13px;
  line-height: 1.7;
}

.bottom-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 52px;
  padding: 0 20px;
  border-radius: 10px;
  color: #07182A;
  background: linear-gradient(120deg, #F5CE82, #D9A449);
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
}

@media (max-width: 850px) {
  .projects-container {
    width: calc(100% - 48px);
  }

  .projects-grid {
    gap: 18px;
  }

  .project-card {
    padding: 18px;
    min-height: 590px;
  }

  .project-gallery {
    height: 175px;
  }

  .projects-bottom {
    flex-wrap: wrap;
  }

  .bottom-button {
    width: 100%;
  }
}

@media (max-width: 650px) {
  .projects-page {
    padding: 48px 0 60px;
  }

  .projects-container {
    width: calc(100% - 36px);
  }

  .projects-heading {
    margin-bottom: 35px;
  }

  .projects-heading h1 {
    font-size: 39px;
    letter-spacing: -1.3px;
  }

  .projects-heading p {
    font-size: 15px;
  }

  .projects-grid {
    grid-template-columns: 1fr;
  }

  .project-card {
    min-height: 0;
    padding: 20px;
  }

  .project-gallery {
    height: 205px;
  }

  .project-information h2 {
    font-size: 23px;
  }

  .projects-bottom {
    gap: 17px;
    padding: 23px;
  }

  .bottom-content {
    flex-basis: calc(100% - 85px);
  }

  .bottom-content h2 {
    font-size: 19px;
  }
}

.screenshot-gallery-single {
  grid-template-columns: 1fr;
}

.screenshot-gallery-single .project-screenshot {
  object-fit: contain;
  width: 100%;
  height: 100%;
}
</style>
