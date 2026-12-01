
<template>
  <section class="construction-page">
    <div class="construction-content">
      <v-icon size="58" color="primary">
        mdi-cube-outline
      </v-icon>

      <span class="eyebrow">EMSOFE · EMPRESA DE SOFTWARE FELIPEZ</span>

      <h1>{{ title }}</h1>

      <p>
        Estamos preparando esta sección para ofrecerte
        una experiencia completa.
      </p>

      <router-link to="/" class="back-button">
        <v-icon size="18">mdi-arrow-left</v-icon>
        Volver al inicio
      </router-link>
    </div>
  </section>
</template>

<script>
export default {
  name: 'PaginaEnConstruccion',

  props: {
    title: {
      type: String,
      default: 'Próximamente'
    }
  }
}
</script>

<style scoped>
.construction-page {
  min-height: 65vh;
  display: grid;
  place-items: center;
  padding: 50px 25px;
  text-align: center;
}

.construction-content {
  max-width: 620px;
}

.eyebrow {
  display: block;
  margin-top: 24px;
  color: var(--emsofe-gold);
  font-size: 10px;
  letter-spacing: 2px;
}

h1 {
  margin: 18px 0;
  color: var(--emsofe-white);
  font-size: clamp(36px, 5vw, 54px);
}

p {
  color: var(--emsofe-text);
  line-height: 1.7;
}

.back-button {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 30px;
  padding: 14px 22px;
  border: 1px solid var(--emsofe-gold);
  border-radius: 10px;
  color: var(--emsofe-gold);
}
</style>
