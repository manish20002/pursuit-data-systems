<script setup lang="ts">
import ClientDetails from '../components/ClientDetails.vue'
import { immigrationServices } from '../data/services'

const siteBase = import.meta.env.BASE_URL
</script>

<template>
  <div>
    <section class="subpage-hero section-wrap">
      <div class="eyebrow"><span class="eyebrow-dot"></span> ABOUT PURSUIT</div>
      <h1>Good work starts<br />with <span>good people.</span></h1>
      <p>
        We’re Pursuit Data Systems India Private Limited, a Hyderabad-based company providing
        technology, staffing, business operations, and immigration and visa support.
      </p>
    </section>

    <section class="about-story">
      <div class="section-wrap about-story-grid">
        <div class="about-story-heading">
          <span class="section-index">01 / WHO WE ARE</span>
          <h2>Business support<br />with a <span>human side.</span></h2>
        </div>
        <div class="about-story-copy">
          <p class="about-lead">
            The best work happens when useful technology, capable people and clear processes come
            together.
          </p>
          <p>
            Pursuit Data Systems India Private Limited provides IT and computer-related services,
            staffing and HR support, business operations services, and immigration and visa support.
            We focus on practical work that helps businesses address their everyday needs and prepare
            for what comes next.
          </p>
          <p>
            Incorporated in Hyderabad, Telangana, on December 16, 2016, Pursuit is an Indian
            private limited company with its registered office in Gandhinagar, Hyderabad.
          </p>
          <a class="text-link" :href="`${siteBase}projects.html`">See our service areas <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>

    <section class="about-work section-wrap">
      <div class="about-work-heading">
        <div class="eyebrow"><span class="eyebrow-dot"></span> 02 / WHAT THE COMPANY DOES</div>
        <h2>Four areas of work.<br /><span>Clear, practical support.</span></h2>
        <p>
          Company information and business profiles describe Pursuit’s work across technology,
          staffing and HR, business operations, and immigration and visa support.
        </p>
      </div>

      <div class="about-work-grid">
        <article class="work-card work-card-tech">
          <div class="work-card-top"><span class="work-icon">⌘</span><span>01</span></div>
          <span class="work-category">TECHNOLOGY</span>
          <h3>IT & computer-related services</h3>
          <p>
            IT and computer-related services are part of the company’s stated business activity,
            recorded under NIC 72900. This covers technology-related needs for businesses.
          </p>
          <ul>
            <li>IT and computer-related services</li>
            <li>Technology needs connected to business operations</li>
          </ul>
        </article>

        <article class="work-card work-card-people">
          <div class="work-card-top"><span class="work-icon">＋</span><span>02</span></div>
          <span class="work-category">PEOPLE</span>
          <h3>Staffing & HR support</h3>
          <p>
            The company is described as providing staffing, recruitment and HR outsourcing,
            including IT staffing and recruitment.
          </p>
          <ul>
            <li>Staffing and recruitment</li>
            <li>IT talent sourcing</li>
            <li>HR outsourcing and support</li>
          </ul>
        </article>

        <article class="work-card work-card-operations">
          <div class="work-card-top"><span class="work-icon">◎</span><span>03</span></div>
          <span class="work-category">OPERATIONS</span>
          <h3>Payroll & back-office operations</h3>
          <p>
            Business profiles also mention payroll and back-office operations: administrative
            work that supports a company’s day-to-day processes.
          </p>
          <ul>
            <li>Payroll operations</li>
            <li>Back-office business support</li>
          </ul>
        </article>

        <article class="work-card work-card-visa">
          <div class="work-card-top"><span class="work-icon">✦</span><span>04</span></div>
          <span class="work-category">IMMIGRATION & VISA SUPPORT</span>
          <h3>Immigration & visa services</h3>
          <p>Support with the visa and immigration services clients need.</p>
          <ul>
            <li v-for="service in immigrationServices" :key="service">{{ service }}</li>
          </ul>
        </article>
      </div>

      <p class="about-work-note">
        This overview reflects the company details provided. Specific services depend on the
        requirements of each engagement.
      </p>
    </section>

    <section class="about-facts section-wrap">
      <div class="eyebrow"><span class="eyebrow-dot"></span> THE COMPANY, AT A GLANCE</div>
      <div class="about-fact-grid">
        <article class="about-fact"><span>INCORPORATED</span><strong>2016</strong><p>December 16 · Hyderabad, India</p></article>
        <article class="about-fact"><span>COMPANY TYPE</span><strong>Private Limited</strong><p>Registered in Telangana, India</p></article>
        <article class="about-fact"><span>OUR WORK</span><strong>Four areas</strong><p>Technology · People · Operations · Immigration</p></article>
      </div>
      <div class="about-registration">
        <span>CORPORATE IDENTITY NUMBER</span>
        <strong>U72900TG2016PTC113454</strong>
      </div>
    </section>

    <section class="about-client-section">
      <div class="section-wrap about-client-heading">
        <div class="eyebrow"><span class="eyebrow-dot"></span> CLIENT RELATIONSHIPS</div>
        <h2>Our <span>clients.</span></h2>
      </div>
      <ClientDetails heading="Client directory" />
    </section>

    <section class="directors-section">
      <div class="section-wrap">
        <div class="eyebrow"><span class="eyebrow-dot"></span> COMPANY LEADERSHIP</div>
        <div class="directors-heading">
          <h2>Meet the <span>directors.</span></h2>
          <p>Director details as provided for Pursuit Data Systems India Private Limited.</p>
        </div>

        <div class="directors-list">
          <article class="director-card">
            <div class="director-main">
              <span class="director-number">01</span>
              <div>
                <h3>Thakur Sanjeev Kumar Singh</h3>
                <span class="director-role">Managing Director</span>
              </div>
            </div>
            <dl class="director-details">
              <div><dt>Appointment</dt><dd>1 February 2021</dd></div>
            </dl>
          </article>

          <article class="director-card">
            <div class="director-main">
              <span class="director-number">02</span>
              <div>
                <h3>Neeta Kumari Thakur</h3>
                <span class="director-role">Director</span>
              </div>
            </div>
            <dl class="director-details">
              <div><dt>Appointment</dt><dd>29 September 2021</dd></div>
            </dl>
          </article>
        </div>
      </div>
    </section>

    <section class="about-cta">
      <div class="section-wrap about-cta-inner">
        <div><span class="section-index">LET’S BUILD SOMETHING BETTER</span><h2>Tell us what you’re working on.</h2></div>
        <a class="button button-dark" :href="`${siteBase}contact.html`">Contact us <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  </div>
</template>
