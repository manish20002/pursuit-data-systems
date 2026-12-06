<script setup lang="ts">
import { clients } from '../data/clients'

const siteBase = import.meta.env.BASE_URL

withDefaults(defineProps<{ heading?: string }>(), {
  heading: 'Client directory',
})
</script>

<template>
  <div class="section-wrap client-details">
    <h3>{{ heading }}</h3>
    <div class="client-details-grid">
      <article v-for="client in clients" :key="client.name" class="client-details-card">
        <img
          class="client-logo client-logo-directory"
          :src="`${siteBase}logos-clients/${client.logo}`"
          alt=""
        />
        <h4 class="client-details-name">{{ client.name }}</h4>
        <div v-if="client.websites?.length" class="client-website-links">
          <a
            v-for="website in client.websites"
            :key="website.href"
            :href="website.href"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ website.label }}
          </a>
        </div>
      </article>
    </div>
  </div>
</template>
