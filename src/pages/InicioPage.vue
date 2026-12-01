
<template>
  <div class="home-page">
    <main>
      <HeroSection />
      <ProductionProjects />
    </main>
  </div>
</template>

<script>
import HeroSection from '../components/home/HeroSection.vue'
import ProductionProjects from '../components/home/ProductionProjects.vue'

export default {
  name: 'InicioPage',

  components: {
    HeroSection,
    ProductionProjects
  }
}
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  background: var(--emsofe-bg);
}
</style>
