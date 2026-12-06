<script setup lang="ts">
import { computed, ref } from 'vue'
import { immigrationServices } from '../data/services'

const siteBase = import.meta.env.BASE_URL

type ProjectCategory = 'Technology' | 'Operations' | 'People'

const projects: {
  category: ProjectCategory
  number: string
  title: string
  description: string
  accent: string
  icon: string
}[] = [
  {
    category: 'Technology',
    number: '01',
    title: 'Digital experiences',
    description:
      'Purpose-built websites and software experiences, designed around the way your business actually works.',
    accent: 'blue',
    icon: '↗',
  },
  {
    category: 'Operations',
    number: '02',
    title: 'Smarter operations',
    description:
      'Thoughtful back-office and business process support to help teams spend more time on the work that matters.',
    accent: 'orange',
    icon: '◎',
  },
  {
    category: 'People',
    number: '03',
    title: 'People & talent',
    description:
      'Staffing and HR support that helps businesses find capable people and build stronger teams.',
    accent: 'green',
    icon: '＋',
  },
  {
    category: 'Technology',
    number: '04',
    title: 'Connected systems',
    description:
      'Practical IT services that bring everyday tools, teams and business needs into better alignment.',
    accent: 'purple',
    icon: '⌘',
  },
]

const filters = ['All services', 'Technology', 'Operations', 'People'] as const
type ProjectFilter = (typeof filters)[number]

const selectedFilter = ref<ProjectFilter>('All services')
const visibleProjects = computed(() =>
  selectedFilter.value === 'All services'
    ? projects
    : projects.filter((project) => project.category === selectedFilter.value),
)
</script>

<template>
  <div>
    <section class="subpage-hero section-wrap">
      <div class="eyebrow"><span class="eyebrow-dot"></span> OUR PROJECTS & SERVICES</div>
      <h1>Practical ideas.<br /><span>Purposeful work.</span></h1>
      <p>
        Explore the areas we work in. These are service examples, not a list of claimed client
        projects. Every engagement is shaped around the business.
      </p>
    </section>

    <section class="projects-page-section section-wrap">
      <div class="filter-row" aria-label="Filter service areas">
        <button
          v-for="filter in filters"
          :key="filter"
          type="button"
          :class="{ 'filter-active': selectedFilter === filter }"
          :aria-pressed="selectedFilter === filter"
          @click="selectedFilter = filter"
        >
          {{ filter }}
        </button>
        <span class="filter-count">{{ String(visibleProjects.length).padStart(2, '0') }} AREAS</span>
      </div>

      <TransitionGroup name="cards" tag="div" class="project-grid">
        <article
          v-for="project in visibleProjects"
          :key="project.number"
          class="project-card"
          :class="`card-${project.accent}`"
        >
          <div class="project-topline"><span>{{ project.category }}</span><span>{{ project.number }}</span></div>
          <div class="project-symbol" aria-hidden="true">{{ project.icon }}</div>
          <div class="project-card-copy">
            <h2>{{ project.title }}</h2>
            <p>{{ project.description }}</p>
          </div>
          <a :href="`${siteBase}contact.html`" class="project-link" :aria-label="`Ask us about ${project.title}`">
            <span aria-hidden="true">↗</span>
          </a>
        </article>
      </TransitionGroup>
      <p class="portfolio-note">Service areas shown for illustration; each engagement is tailored to the business.</p>
    </section>

    <section class="immigration-services section-wrap" aria-labelledby="immigration-services-title">
      <div class="eyebrow"><span class="eyebrow-dot"></span> IMMIGRATION & VISA SUPPORT</div>
      <h2 id="immigration-services-title">Support for every step forward.</h2>
      <ul class="immigration-services-list">
        <li v-for="(service, index) in immigrationServices" :key="service">
          <span>{{ String(index + 1).padStart(2, '0') }}</span>
          <strong>{{ service }}</strong>
        </li>
      </ul>
    </section>

    <section class="projects-cta">
      <div class="section-wrap projects-cta-inner">
        <p>Have something specific in mind?</p>
        <a class="button button-dark" :href="`${siteBase}contact.html`">Let’s talk about it <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  </div>
</template>
