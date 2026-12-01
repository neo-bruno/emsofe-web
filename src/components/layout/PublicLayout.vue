
<template>
  <div class="public-layout">
    <AppHeader />

    <main class="public-content">
      <router-view />
    </main>

    <AppFooter />
  </div>
</template>

<script>
import AppHeader from './AppHeader.vue'
import AppFooter from './AppFooter.vue'

export default {
  name: 'PublicLayout',

  components: {
    AppHeader,
    AppFooter
  }
}
</script>

<style scoped>
.public-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--emsofe-bg);
}

.public-content {
  flex: 1;
  min-width: 0;
  min-height: 70vh;
}
</style>
