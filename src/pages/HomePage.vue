<script setup lang="ts">
import ClientDetails from '../components/ClientDetails.vue'
import { clients } from '../data/clients'
import { immigrationServices } from '../data/services'

const siteBase = import.meta.env.BASE_URL
</script>

<template>
  <div>
    <section class="hero section-wrap">
      <div class="hero-copy">
        <div class="eyebrow"><span class="eyebrow-dot"></span> TECHNOLOGY · PEOPLE · OPERATIONS</div>
        <h1>Good ideas.<br /><span class="hero-headline-line">Better <span>business.</span></span></h1>
        <p class="hero-description">
          We help businesses move forward with practical technology, people-first support and
          thoughtfully run operations.
        </p>
        <div class="hero-actions">
          <a class="button button-dark" :href="`${siteBase}projects.html`">
            Explore what we do <span aria-hidden="true">↗</span>
          </a>
          <a class="text-link" :href="`${siteBase}about.html`">
            Get to know us <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div class="hero-note">
          <span class="note-icon">↗</span>
          <span>Hyderabad, India <i>·</i> Building business since 2016</span>
        </div>
      </div>

      <div class="hero-art" aria-label="Illustration of connected technology, people and business operations">
        <div class="art-wash"></div>
        <div class="orbit orbit-one"></div>
        <div class="orbit orbit-two"></div>
        <svg class="connector-lines" viewBox="0 0 540 500" fill="none" aria-hidden="true">
          <path d="M275 245 126 116m150 129 162-115M276 248l166 126M274 248 122 382" />
          <circle cx="126" cy="116" r="4" /><circle cx="438" cy="134" r="4" />
          <circle cx="442" cy="374" r="4" /><circle cx="122" cy="382" r="4" />
        </svg>
        <div class="art-center">
          <img :src="`${siteBase}logo_pursuit.jpeg`" alt="" />
          <span>BUILT AROUND<br />YOUR BUSINESS</span>
        </div>
        <div class="art-card art-card-tech">
          <span class="art-card-icon art-icon-blue">⌘</span>
          <span><strong>Technology</strong><small>Made practical</small></span><i></i>
        </div>
        <div class="art-card art-card-people">
          <span class="art-card-icon art-icon-yellow">＋</span>
          <span><strong>People</strong><small>Put people first</small></span><i></i>
        </div>
        <div class="art-card art-card-ops">
          <span class="art-card-icon art-icon-green">◎</span>
          <span><strong>Operations</strong><small>Keep things moving</small></span><i></i>
        </div>
        <div class="art-sparkle sparkle-one">✳</div>
        <div class="art-sparkle sparkle-two">✳</div>
      </div>
    </section>

    <section class="home-intro">
      <div class="section-wrap home-intro-inner">
        <div>
          <div class="eyebrow"><span class="eyebrow-dot"></span> A LITTLE ABOUT US</div>
          <h2>One partner.<br />A lot of <span>possibility.</span></h2>
        </div>
        <div class="home-intro-copy">
          <p>
            Pursuit Data Systems India Private Limited brings technology, staffing and HR support,
            business operations, and immigration and visa support together to help businesses meet
            their day-to-day needs.
          </p>
          <a class="text-link" :href="`${siteBase}about.html`">More about Pursuit <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>

    <section class="home-services section-wrap">
      <div class="section-heading">
        <div>
          <div class="eyebrow"><span class="eyebrow-dot"></span> WHAT WE DO</div>
          <h2>Different strengths.<br /><span>One connected team.</span></h2>
        </div>
        <a class="text-link" :href="`${siteBase}projects.html`">Explore our services <span aria-hidden="true">↗</span></a>
      </div>
      <div class="home-services-grid">
        <a :href="`${siteBase}projects.html`" class="home-service-card service-tech">
          <div class="home-service-top"><span class="home-service-icon">⌘</span><span>01</span></div>
          <span class="home-service-category">TECHNOLOGY</span>
          <h3>IT & computer-related services</h3>
          <p>Practical technology and computer-related support for business needs.</p>
          <span class="home-service-link">Explore services <span aria-hidden="true">↗</span></span>
        </a>
        <a :href="`${siteBase}projects.html`" class="home-service-card service-people">
          <div class="home-service-top"><span class="home-service-icon">＋</span><span>02</span></div>
          <span class="home-service-category">PEOPLE</span>
          <h3>Staffing & HR support</h3>
          <p>Recruitment, staffing and HR outsourcing to support your team.</p>
          <span class="home-service-link">Explore services <span aria-hidden="true">↗</span></span>
        </a>
        <a :href="`${siteBase}projects.html`" class="home-service-card service-operations">
          <div class="home-service-top"><span class="home-service-icon">◎</span><span>03</span></div>
          <span class="home-service-category">OPERATIONS</span>
          <h3>Payroll & back-office operations</h3>
          <p>Business operations support for payroll and back-office work.</p>
          <span class="home-service-link">Explore services <span aria-hidden="true">↗</span></span>
        </a>
        <a :href="`${siteBase}projects.html`" class="home-service-card service-visa">
          <div class="home-service-top"><span class="home-service-icon">✦</span><span>04</span></div>
          <span class="home-service-category">IMMIGRATION & VISA SUPPORT</span>
          <h3>Immigration & visa services</h3>
          <p>Support with {{ immigrationServices.join(', ') }}.</p>
          <span class="home-service-link">Explore services <span aria-hidden="true">↗</span></span>
        </a>
      </div>
    </section>

    <section class="home-clients" aria-labelledby="home-clients-title">
      <div class="section-wrap">
        <div class="home-clients-heading">
          <div class="eyebrow"><span class="eyebrow-dot"></span> OUR CLIENTS</div>
          <h2 id="home-clients-title">Relationships built on <span>trust.</span></h2>
        </div>
      </div>
      <div class="client-marquee-viewport" aria-label="Our clients">
        <div class="client-marquee-track">
          <div v-for="copy in 2" :key="copy" class="client-marquee-group" :aria-hidden="copy === 2">
            <div
              v-for="client in clients"
              :key="client.name"
              class="client-marquee-card"
              :class="{ 'has-client-logo': client.logo }"
            >
              <img
                v-if="client.logo"
                class="client-logo-image"
                :src="client.logo"
                :alt="copy === 1 ? client.name : ''"
              />
              <template v-else>
                <span class="client-mark" aria-hidden="true">{{ client.name.charAt(0) }}</span>
                <span>{{ client.name }}</span>
              </template>
            </div>
          </div>
        </div>
      </div>
      <ClientDetails />
    </section>

    <section class="home-cta">
      <div class="section-wrap home-cta-inner">
        <div>
          <div class="eyebrow eyebrow-light"><span class="eyebrow-dot"></span> BASED IN HYDERABAD</div>
          <h2>Let’s find a better<br />way forward.</h2>
        </div>
        <a class="button button-light" :href="`${siteBase}contact.html`">Get in touch <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  </div>
</template>
