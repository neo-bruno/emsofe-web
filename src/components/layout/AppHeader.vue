
<template>
  <header class="emsofe-header">
    <div class="header-container">

      <router-link to="/" class="brand" @click="closeMenu">
        <svg class="brand-symbol" viewBox="0 0 64 64" fill="none">
          <path d="M32 3 58 18 58 46 32 61 6 46 6 18 32 3Z"
            stroke="currentColor" stroke-width="2"/>
          <path d="M6 18 32 33 58 18M32 33V61"
            stroke="currentColor" stroke-width="2"/>
          <path d="M32 3V18L45 25.5V40L32 47.5L19 40V25.5"
            stroke="currentColor" stroke-width="1.5"/>
          <path d="M19 25.5 32 33 45 25.5"
            stroke="currentColor" stroke-width="1.5"/>
        </svg>

        <span class="brand-text">
          <strong>EMSOFE<sup>®</sup></strong>
          <small>Empresa de Software Felipez</small>
        </span>
      </router-link>

      <div class="header-separator"></div>

      <nav class="desktop-navigation">
        <router-link
          v-for="item in navigation"
          :key="item.path"
          :to="item.path"
          class="nav-link"
          :class="{ active: $route.path === item.path }"
        >
          {{ item.label }}
        </router-link>
      </nav>

      <a
        href="https://wa.me/59173425366"
        target="_blank"
        rel="noopener noreferrer"
        class="meeting-button"
      >
        <v-icon size="19">mdi-whatsapp</v-icon>
        <span>Contactar por WhatsApp</span>
      </a>

      <button
        class="mobile-menu-button"
        type="button"
        :aria-expanded="menuOpen"
        aria-label="Abrir navegación"
        @click="toggleMenu"
      >
        <v-icon size="27">
          {{ menuOpen ? 'mdi-close' : 'mdi-menu' }}
        </v-icon>
      </button>
    </div>

    <div v-if="menuOpen" class="mobile-navigation">
      <router-link
        v-for="item in navigation"
        :key="item.path"
        :to="item.path"
        @click="closeMenu"
      >
        {{ item.label }}
      </router-link>

      <a
        class="mobile-meeting"
        href="https://wa.me/59173425366"
        target="_blank"
        rel="noopener noreferrer"
        @click="closeMenu"
      >
        <v-icon size="18">mdi-whatsapp</v-icon>
        Contactar por WhatsApp
      </a>
    </div>
  </header>
</template>

<script>
export default {
  name: 'AppHeader',

  data() {
    return {
      menuOpen: false,

      navigation: [
        { label: 'Inicio', path: '/' },
        { label: 'Soluciones', path: '/soluciones' },
        { label: 'Proyectos', path: '/proyectos' },
        { label: 'Nosotros', path: '/nosotros' },
        { label: 'Contacto', path: '/contacto' }
      ]
    }
  },

  watch: {
    '$route.path'() {
      this.closeMenu()
    }
  },

  methods: {
    toggleMenu() {
      this.menuOpen = !this.menuOpen
    },

    closeMenu() {
      this.menuOpen = false
    }
  }
}
</script>

<style scoped>
.emsofe-header {
  position: sticky;
  top: 0;
  z-index: 1000;
  width: 100%;
  flex-shrink: 0;
  background: rgba(6, 23, 43, .97);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--emsofe-border-soft);
}

.header-container {
  width: min(1440px, calc(100% - 80px));
  min-height: 104px;
  margin: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 35px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 15px;
  flex-shrink: 0;
  color: var(--emsofe-gold);
}

.brand-symbol {
  width: 58px;
  height: 58px;
}

.brand-text {
  display: flex;
  flex-direction: column;
  color: var(--emsofe-white);
}

.brand-text strong {
  font-size: 31px;
  line-height: 1;
  letter-spacing: -1px;
}

.brand-text sup {
  color: var(--emsofe-gold);
  font-size: 10px;
}

.brand-text small {
  margin-top: 6px;
  color: var(--emsofe-text);
  font-size: 12px;
  white-space: nowrap;
}

.header-separator {
  width: 1px;
  height: 48px;
  background: var(--emsofe-border-soft);
}

.desktop-navigation {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(20px, 3vw, 48px);
  flex: 1;
}

.nav-link {
  position: relative;
  padding: 12px 0;
  color: var(--emsofe-white);
  font-size: 15px;
  font-weight: 500;
  transition: color .2s;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--emsofe-gold);
  transition: width .25s;
}

.nav-link:hover,
.nav-link.active {
  color: var(--emsofe-gold-light);
}

.nav-link:hover::after,
.nav-link.active::after {
  width: 100%;
}

.meeting-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 11px;
  min-height: 54px;
  padding: 0 22px;
  border: 1.5px solid var(--emsofe-gold);
  border-radius: 13px;
  color: var(--emsofe-gold-light);
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  transition: background .25s, color .25s;
}

.meeting-button:hover {
  color: var(--emsofe-bg);
  background: var(--emsofe-gold);
}

.mobile-menu-button,
.mobile-navigation {
  display: none;
}

@media (max-width: 1100px) {
  .header-container {
    gap: 20px;
    width: calc(100% - 48px);
  }

  .brand-text strong {
    font-size: 26px;
  }

  .brand-symbol {
    width: 48px;
  }

  .desktop-navigation {
    gap: 18px;
  }

  .nav-link {
    font-size: 13px;
  }

  .meeting-button {
    padding: 0 15px;
    font-size: 12px;
  }
}

@media (max-width: 850px) {
  .header-container {
    min-height: 82px;
  }

  .header-separator,
  .desktop-navigation,
  .header-container > .meeting-button {
    display: none;
  }

  .brand-symbol {
    width: 46px;
    height: 46px;
  }

  .brand-text strong {
    font-size: 25px;
  }

  .mobile-menu-button {
    display: grid;
    place-items: center;
    width: 45px;
    height: 45px;
    border: 1px solid var(--emsofe-border);
    border-radius: 10px;
    color: var(--emsofe-gold);
    background: transparent;
    cursor: pointer;
  }

  .mobile-navigation {
    display: flex;
    flex-direction: column;
    gap: 0;
    padding: 10px 24px 22px;
    border-top: 1px solid var(--emsofe-border-soft);
    background: var(--emsofe-bg-secondary);
  }

  .mobile-navigation > a {
    padding: 15px 5px;
    color: var(--emsofe-text);
    border-bottom: 1px solid var(--emsofe-border-soft);
  }

  .mobile-navigation .mobile-meeting {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
    margin-top: 16px;
    border: 1px solid var(--emsofe-gold);
    border-radius: 10px;
    color: var(--emsofe-gold);
  }
}

@media (max-width: 400px) {
  .header-container {
    width: calc(100% - 30px);
  }

  .brand {
    gap: 9px;
  }

  .brand-text strong {
    font-size: 22px;
  }

  .brand-text small {
    font-size: 10px;
  }
}
</style>
