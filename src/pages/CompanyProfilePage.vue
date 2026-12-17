<script setup lang="ts">
const siteBase = import.meta.env.BASE_URL

const companyDocuments = [
  { title: 'Company Profile', file: 'Pursuit Data Systems Private Limited — Company Profile_updated.pdf' },
  { title: 'Memorandum of Association', file: 'MOA.pdf' },
  { title: 'Articles of Association', file: 'AOA.pdf' },
  { title: 'Shareholding Certificate (31 March 2024)', file: 'Shareholding certificate_31.03.2024.pdf' },
]
</script>

<template>
  <div>
    <section class="subpage-hero section-wrap">
      <div class="eyebrow"><span class="eyebrow-dot"></span> COMPANY PROFILE</div>
      <h1>Pursuit Data<br /><span>Systems.</span></h1>
      <p>
        Technology, staffing, operations and visa support for businesses in Hyderabad and beyond.
      </p>
    </section>

    <section class="about-story">
      <div class="section-wrap about-story-grid">
        <div class="about-story-heading">
          <span class="section-index">01 / COMPANY OVERVIEW</span>
          <h2>Practical support.<br /><span>Built around your needs.</span></h2>
        </div>
        <div class="about-story-copy">
          <p class="about-lead">
            Pursuit Data Systems India Private Limited is an Indian private limited company
            providing technology-led and business support services.
          </p>
          <p>
            Incorporated in Hyderabad, Telangana, the company works across IT and computer-related
            services, staffing and HR support, payroll and back-office operations, and immigration
            and visa support.
          </p>
          <p>
            Its approach combines capable people, clear processes and practical technology to help
            organisations manage everyday requirements and prepare for future growth.
          </p>
        </div>
      </div>
    </section>

    <section class="about-facts section-wrap">
      <div class="eyebrow"><span class="eyebrow-dot"></span> COMPANY INFORMATION</div>
      <div class="about-fact-grid">
        <article class="about-fact">
          <span>LEGAL NAME</span>
          <strong>Pursuit Data Systems India Private Limited</strong>
        </article>
        <article class="about-fact">
          <span>INCORPORATED</span>
          <strong>December 16, 2016</strong>
        </article>
        <article class="about-fact">
          <span>REGISTERED OFFICE</span>
          <strong>Hyderabad, Telangana, India</strong>
        </article>
      </div>
      <div class="about-registration">
        <span>CORPORATE IDENTITY NUMBER</span>
        <strong>U72900TG2016PTC113454</strong>
      </div>
    </section>

    <section class="company-documents section-wrap">
      <div class="eyebrow"><span class="eyebrow-dot"></span> COMPANY DOCUMENTS</div>
      <h2>Documents for <span>your reference.</span></h2>
      <div class="company-documents-grid">
        <article v-for="document in companyDocuments" :key="document.file" class="company-document">
          <h3>{{ document.title }}</h3>
          <div class="company-document-actions">
            <a
              class="button button-dark"
              :href="`${siteBase}company%20profile/${encodeURIComponent(document.file)}`"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open <span aria-hidden="true">↗</span>
            </a>
            <a
              class="company-document-download"
              :href="`${siteBase}company%20profile/${encodeURIComponent(document.file)}`"
              :download="document.file"
            >
              Download
            </a>
          </div>
        </article>
      </div>
    </section>

    <section class="directors-section">
      <div class="section-wrap">
        <div class="eyebrow"><span class="eyebrow-dot"></span> COMPANY LEADERSHIP</div>
        <div class="directors-heading">
          <h2>Meet the <span>directors.</span></h2>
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
        <div><span class="section-index">LET’S DISCUSS YOUR REQUIREMENTS</span><h2>Connect with Pursuit.</h2></div>
        <a class="button button-dark" :href="`${siteBase}contact.html`">Contact us <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  </div>
</template>
