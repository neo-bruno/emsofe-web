
<template>
  <section class="solutions-page">
    <div class="solutions-container">

      <div class="solutions-heading">
        <div class="eyebrow">
          <span></span>
          SOLUCIONES
        </div>

        <h1>
          Sistemas especializados
          <span>para tu negocio</span>
        </h1>

        <p>
          Desarrollamos herramientas tecnológicas que se
          adaptan a las necesidades de cada organización.
        </p>
      </div>

      <div class="solutions-grid">
        <article
          v-for="solution in solutions"
          :key="solution.id"
          class="solution-card"
          :class="`solution-${solution.id}`"
          role="link"
          tabindex="0"
          @click="$router.push({ name: 'ProductoDetalle', params: { slug: solution.slug } })"
          @keydown.enter="$router.push({ name: 'ProductoDetalle', params: { slug: solution.slug } })"
        >
          <div class="solution-icon">
            <v-icon :icon="solution.icon" size="43" />
          </div>

          <div class="solution-category">
            {{ solution.category }}
          </div>

          <h2>{{ solution.name }}</h2>

          <p class="solution-description">
            {{ solution.description }}
          </p>

          <div class="solution-features">
            <span
              v-for="feature in solution.features"
              :key="feature"
            >
              <v-icon size="15">mdi-check</v-icon>
              {{ feature }}
            </span>
          </div>

          <router-link
            :to="{
              name: 'ProductoDetalle',
              params: { slug: solution.slug }
            }"
            class="solution-link"
            @click.stop
          >
            Conocer solución
            <v-icon size="18">mdi-arrow-right</v-icon>
          </router-link>
        </article>
      </div>

      <section class="solutions-cta">
        <div class="cta-decoration">
          <v-icon size="34">mdi-code-braces</v-icon>
        </div>

        <div class="cta-content">
          <h2>¿Necesitas una solución diferente?</h2>
          <p>
            Desarrollamos software a medida para los procesos
            específicos de tu empresa.
          </p>
        </div>

        <router-link
          to="/contacto"
          class="cta-button"
        >
          Hablemos de tu proyecto
          <v-icon size="19">mdi-arrow-right</v-icon>
        </router-link>
      </section>

    </div>
  </section>
</template>

<script>
export default {
  name: 'SolucionesPage',

  data() {
    return {
      solutions: [
        {
          id: 'pia',
          slug: 'pia',
          name: 'PIA',
          category: 'PLATAFORMA DIGITAL',
          icon: 'mdi-calendar-clock-outline',
          description:
            'Plataforma inteligente de agendamiento y gestión para barberías, peluquerías y salones de belleza.',
          features: [
            'Gestión de reservas',
            'Administración de servicios',
            'Gestión de clientes',
            'Gestión de negocios'
          ]
        },
        {
          id: 'peluqueria-adrian',
          slug: 'peluqueria-adrian',
          name: 'Peluquería Adrián',
          category: 'PLATAFORMA DE RESERVAS',
          icon: 'mdi-content-cut',
          description:
            'Experiencia digital para conocer una peluquería, consultar sus servicios y acceder a su plataforma de reservas.',
          features: [
            'Perfil público del negocio',
            'Catálogo de servicios',
            'Acceso a reservas'
          ]
        },
        {
          id: 'hotel-ghi',
          slug: 'hotel-ghi',
          name: 'Hotel GHI',
          category: 'GESTIÓN HOTELERA',
          icon: 'mdi-bed-outline',
          description:
            'Sistema de gestión hotelera orientado a organizar las habitaciones, reservas, huéspedes y operaciones del establecimiento.',
          features: [
            'Gestión de habitaciones',
            'Reservas y huéspedes',
            'Control de operaciones'
          ]
        }
      ]
    }
  }
}
</script>

<style scoped>
.solutions-page {
  min-height: 75vh;
  padding: 65px 0 90px;
  background:
    radial-gradient(
      ellipse at 80% 15%,
      rgba(27, 58, 88, .28),
      transparent 38%
    ),
    var(--emsofe-bg);
}

.solutions-container {
  width: min(1380px, calc(100% - 80px));
  margin: auto;
}

.solutions-heading {
  max-width: 760px;
  margin-bottom: 52px;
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

.solutions-heading h1 {
  margin: 25px 0 16px;
  color: var(--emsofe-white);
  font-size: clamp(38px, 5vw, 60px);
  font-weight: 600;
  line-height: 1.12;
  letter-spacing: -2px;
}

.solutions-heading h1 span {
  display: block;
  color: var(--emsofe-gold);
}

.solutions-heading p {
  max-width: 650px;
  color: var(--emsofe-text);
  font-size: 17px;
  line-height: 1.7;
}

.solutions-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 25px;
}

.solution-card {
  display: flex;
  cursor: pointer;
  flex-direction: column;
  min-height: 360px;
  padding: 32px;
  border: 1px solid var(--emsofe-border);
  border-radius: 16px;
  background: linear-gradient(
    145deg,
    rgba(14, 37, 59, .88),
    rgba(6, 23, 43, .72)
  );
  transition:
    transform .25s ease,
    border-color .25s ease,
    box-shadow .25s ease;
}

.solution-card:hover,
.solution-card:focus-visible {
  transform: translateY(-5px);
  border-color: var(--emsofe-gold);
  box-shadow: 0 18px 45px rgba(0, 0, 0, .2);
  outline: none;
}

.solution-icon {
  display: grid;
  place-items: center;
  width: 68px;
  height: 68px;
  margin-bottom: 20px;
  border: 1px solid var(--emsofe-border);
  border-radius: 13px;
  color: var(--emsofe-gold);
}

.solution-category {
  margin-bottom: 12px;
  color: var(--emsofe-gold);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.solution-card h2 {
  margin-bottom: 12px;
  color: var(--emsofe-white);
  font-size: 25px;
  font-weight: 600;
}

.solution-description {
  max-width: 500px;
  color: var(--emsofe-text);
  font-size: 14px;
  line-height: 1.7;
}

.solution-features {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 18px;
  margin-top: 18px;
}

.solution-features span {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--emsofe-muted);
  font-size: 12px;
}

.solution-features .v-icon {
  color: var(--emsofe-gold);
}

/* Enlaces de plataformas */

.solution-platforms {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 22px;
  padding-top: 18px;
  border-top: 1px solid var(--emsofe-border-soft);
}

.platform-link {
  display: flex;
  align-items: center;
  gap: 9px;
  width: fit-content;
  color: var(--emsofe-gold-light);
  font-size: 12px;
  font-weight: 600;
  transition: color .2s, transform .2s;
}

.platform-link:hover {
  color: var(--emsofe-white);
  transform: translateX(3px);
}

.platform-link .v-icon:last-child {
  opacity: .7;
}

.solution-link {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  width: 100%;
  margin-top: auto;
  padding-top: 25px;
  color: var(--emsofe-gold-light);
  font-size: 13px;
  font-weight: 600;
  transition: color .2s;
}

.solution-link:hover {
  color: var(--emsofe-white);
}

/* Filosofía comercial */

.solutions-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
  margin-top: 55px;
  padding: 32px;
  border: 1px solid var(--emsofe-border);
  border-radius: 15px;
  background: rgba(10, 31, 51, .7);
}

.cta-decoration {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 65px;
  height: 65px;
  border: 1px solid var(--emsofe-border);
  border-radius: 13px;
  color: var(--emsofe-gold);
}

.cta-content {
  flex: 1;
}

.solutions-cta h2 {
  margin-bottom: 8px;
  color: var(--emsofe-white);
  font-size: 23px;
}

.solutions-cta p {
  color: var(--emsofe-muted);
  font-size: 14px;
  line-height: 1.6;
}

.cta-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 52px;
  padding: 0 22px;
  border-radius: 10px;
  color: #07182A;
  background: linear-gradient(
    120deg,
    #F5CE82,
    #D9A449
  );
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
  transition: transform .2s, box-shadow .2s;
}

.cta-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(217, 164, 73, .2);
}

@media (max-width: 850px) {
  .solutions-container {
    width: calc(100% - 48px);
  }

  .solutions-grid {
    gap: 18px;
  }

  .solution-card {
    padding: 25px;
  }

  .solutions-cta {
    flex-wrap: wrap;
  }
}

@media (max-width: 650px) {
  .solutions-page {
    padding: 48px 0 60px;
  }

  .solutions-container {
    width: calc(100% - 36px);
  }

  .solutions-heading {
    margin-bottom: 35px;
  }

  .solutions-heading h1 {
    font-size: 38px;
    letter-spacing: -1.3px;
  }

  .solutions-heading p {
    font-size: 15px;
  }

  .solutions-grid {
    grid-template-columns: 1fr;
  }

  .solution-card {
    min-height: 300px;
    padding: 25px;
  }

  .solutions-cta {
    flex-direction: column;
    align-items: stretch;
    padding: 25px;
  }

  .cta-button {
    width: 100%;
  }
}
</style>
