<template>
  <section id="proyectos" class="production-section">
    <div class="production-container">

      <div class="section-heading">
        <span class="heading-line"></span>
        <h2>Proyectos destacados</h2>
      </div>

      <div class="projects-grid">
        <article
          v-for="project in projects"
          :key="project.id"
          class="project-card"
        >
          <div class="project-icon">
            <v-icon :icon="project.icon" size="37" />
          </div>

          <h3>{{ project.name }}</h3>

          <p>{{ project.description }}</p>

          <router-link
            :to="{
              name: 'ProductoDetalle',
              params: { slug: project.slug }
            }"
            class="project-link"
          >
            <span>Conocer producto</span>
            <v-icon size="19">mdi-arrow-right</v-icon>
          </router-link>
        </article>
      </div>

    </div>
  </section>
</template>

<script>
export default {
  name: 'ProductionProjects',

  data() {
    return {
      projects: [
        {
          id: 'pia',
          slug: 'pia',
          name: 'PIA',
          description: 'Plataforma inteligente de agendamiento para negocios, servicios y profesionales.',
          icon: 'mdi-calendar-check-outline'
        },
        {
          id: 'gra',
          slug: 'gra',
          name: 'GRA',
          description: 'Presencia digital para peluquerías y barberías, con información del negocio y acceso a sus servicios.',
          icon: 'mdi-content-cut'
        },
        {
          id: 'hotel-ghi',
          slug: 'hotel-ghi',
          name: 'Hotel GHI',
          description: 'Sistema de gestión hotelera para organizar habitaciones, reservas y operaciones.',
          icon: 'mdi-bed-outline'
        }
      ]
    }
  }
}
</script>

<style scoped>
.production-section {
  position: relative;
  padding: 12px 0 85px;
  background:
    radial-gradient(ellipse at 50% 100%,
      rgba(19, 48, 75, .18),
      transparent 65%),
    var(--emsofe-bg);
}

.production-container {
  width: min(1440px, calc(100% - 100px));
  margin: auto;
}

.section-heading {
  display: flex;
  align-items: center;
  gap: 22px;
  margin-bottom: 32px;
}

.heading-line {
  width: 30px;
  height: 2px;
  background: var(--emsofe-gold);
}

.section-heading h2 {
  margin: 0;
  color: var(--emsofe-white);
  font-size: clamp(27px, 3vw, 39px);
  font-weight: 500;
  letter-spacing: -1px;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 30px;
}

.project-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 245px;
  padding: 27px 30px 24px;
  border: 1.5px solid var(--emsofe-gold);
  border-radius: 17px;
  background: linear-gradient(145deg,
      rgba(15, 36, 57, .78),
      rgba(6, 23, 43, .5));
  transition: transform .25s, background .25s, box-shadow .25s;
}

.project-card:hover {
  transform: translateY(-5px);
  background: linear-gradient(145deg,
      rgba(27, 52, 76, .9),
      rgba(8, 29, 49, .8));
  box-shadow: 0 15px 40px rgba(0, 0, 0, .18);
}

.project-icon {
  margin-bottom: 15px;
  color: var(--emsofe-gold);
}

.project-card h3 {
  margin: 0 0 9px;
  color: var(--emsofe-white);
  font-size: 21px;
  font-weight: 600;
  letter-spacing: -.4px;
}

.project-card p {
  margin: 0;
  color: var(--emsofe-text);
  font-size: 14px;
  line-height: 1.6;
}

.project-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: fit-content;
  gap: 20px;
  margin-top: auto;
  padding-top: 22px;
  color: var(--emsofe-gold-light);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: gap .2s;
}

.project-link:hover {
  gap: 27px;
}

@media (max-width: 1000px) {
  .projects-grid {
    gap: 17px;
  }

  .project-card {
    padding: 23px 20px;
  }

  .project-card h3 {
    font-size: 18px;
  }
}

@media (max-width: 760px) {
  .production-container {
    width: calc(100% - 40px);
  }

  .projects-grid {
    grid-template-columns: 1fr;
    gap: 17px;
  }

  .project-card {
    min-height: 215px;
  }

  .production-section {
    padding-bottom: 55px;
  }
}
</style>
