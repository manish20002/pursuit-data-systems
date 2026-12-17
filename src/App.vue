<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import AboutPage from './pages/AboutPage.vue'
import CareersPage from './pages/CareersPage.vue'
import CompanyProfilePage from './pages/CompanyProfilePage.vue'
import ContactPage from './pages/ContactPage.vue'
import HomePage from './pages/HomePage.vue'
import ProjectsPage from './pages/ProjectsPage.vue'

const siteBase = import.meta.env.BASE_URL

const navigation = [
  { label: 'Home', href: siteBase, page: 'home' },
  { label: 'About us', href: `${siteBase}about.html`, page: 'about' },
  { label: 'Company Profile', href: `${siteBase}company-profile.html`, page: 'company-profile' },
  { label: 'Services', href: `${siteBase}projects.html`, page: 'projects' },
  { label: 'Careers', href: `${siteBase}careers.html`, page: 'careers' },
  { label: 'Contact us', href: `${siteBase}contact.html`, page: 'contact' },
]

const page = computed(() => {
  const path = window.location.pathname.toLowerCase()
  if (path.endsWith('/about.html')) return 'about'
  if (path.endsWith('/company-profile.html')) return 'company-profile'
  if (path.endsWith('/projects.html')) return 'projects'
  if (path.endsWith('/careers.html')) return 'careers'
  if (path.endsWith('/contact.html')) return 'contact'
  return 'home'
})

const currentPage = computed(() => {
  if (page.value === 'about') return AboutPage
  if (page.value === 'careers') return CareersPage
  if (page.value === 'company-profile') return CompanyProfilePage
  if (page.value === 'projects') return ProjectsPage
  if (page.value === 'contact') return ContactPage
  return HomePage
})

const menuOpen = ref(false)
const darkMode = ref(false)
const isScrolling = ref(false)
let scrollEndTimeout: number | undefined

function setTheme() {
  darkMode.value = !darkMode.value
  document.documentElement.dataset.theme = darkMode.value ? 'dark' : 'light'
  localStorage.setItem('pursuit-theme', darkMode.value ? 'dark' : 'light')
}

function handleWindowScroll() {
  isScrolling.value = true
  window.clearTimeout(scrollEndTimeout)
  scrollEndTimeout = window.setTimeout(() => {
    isScrolling.value = false
    scrollEndTimeout = undefined
  }, 220)
}

onMounted(() => {
  const savedTheme = localStorage.getItem('pursuit-theme')
  darkMode.value =
    savedTheme === 'dark' ||
    (savedTheme !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  document.documentElement.dataset.theme = darkMode.value ? 'dark' : 'light'
  window.addEventListener('scroll', handleWindowScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleWindowScroll)
  window.clearTimeout(scrollEndTimeout)
})
</script>

<template>
  <div class="site-shell">
    <header class="site-header" :class="{ 'is-scrolling': isScrolling }">
      <div class="header-blue">
        <a class="brand" :href="siteBase" aria-label="Pursuit Data Systems — home">
          <img :src="`${siteBase}logo_pursuit.jpeg`" alt="" class="brand-mark" />
        </a>
        <div class="company-details">
          <strong>PURSUIT DATA SYSTEMS INDIA PVT LTD</strong>
          <span>CIN : U72900TG2016PTC113454</span>
        </div>
        <button
          class="theme-toggle"
          type="button"
          :aria-label="darkMode ? 'Switch to light theme' : 'Switch to dark theme'"
          :title="darkMode ? 'Switch to light theme' : 'Switch to dark theme'"
          @click="setTheme"
        >
          <svg v-if="!darkMode" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M20.1 15.6A8.3 8.3 0 0 1 8.4 3.9 8.3 8.3 0 1 0 20.1 15.6Z"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.7" />
            <path
              d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"
              stroke="currentColor"
              stroke-width="1.7"
              stroke-linecap="round"
            />
          </svg>
        </button>
      </div>

      <svg class="header-wave" viewBox="0 0 1120 145" preserveAspectRatio="none" aria-hidden="true">
        <path
          class="header-wave-shadow"
          d="M0 55 C 220 0, 390 10, 540 62 C 720 125, 920 130, 1120 55 L1120 145 L0 145 Z"
        />
        <path
          class="header-wave-fill"
          d="M0 48 C 220 -8, 390 4, 540 54 C 720 116, 920 122, 1120 48 L1120 145 L0 145 Z"
        />
      </svg>

      <div class="header-nav-row">
        <button
          class="menu-toggle"
          type="button"
          :aria-expanded="menuOpen"
          aria-label="Toggle navigation"
          @click="menuOpen = !menuOpen"
        >
          <span></span><span></span>
        </button>

        <nav class="main-nav" :class="{ 'is-open': menuOpen }" aria-label="Main navigation">
          <a
            v-for="item in navigation"
            :key="item.page"
            :href="item.href"
            :class="{ 'nav-active': page === item.page }"
            :aria-current="page === item.page ? 'page' : undefined"
            @click="menuOpen = false"
          >
            {{ item.label }}
          </a>
          <a class="nav-cta" :href="`${siteBase}contact.html`" @click="menuOpen = false">
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>

    <main>
      <component :is="currentPage" />
    </main>

    <footer class="site-footer">
      <div class="section-wrap footer-main">
        <a class="brand footer-brand" :href="siteBase" aria-label="Pursuit Data Systems — home">
          <img :src="`${siteBase}logo_pursuit.jpeg`" alt="" class="brand-mark" />
          <span class="brand-name">Pursuit Data Systems<span>.</span></span>
        </a>
        <p>Better business, by design.</p>
        <nav class="footer-nav" aria-label="Footer navigation">
          <a v-for="item in navigation" :key="item.page" :href="item.href">
            {{ item.label }}
          </a>
        </nav>
        <a class="back-to-top" :href="siteBase">Back to home ↑</a>
      </div>
      <div class="section-wrap footer-bottom">
        <span>© {{ new Date().getFullYear() }} Pursuit Data Systems India Private Limited</span>
        <span>Hyderabad, Telangana, India</span>
      </div>
    </footer>
  </div>
</template>
