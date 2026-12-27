<script setup>
defineProps({ title: String, lead: String, crumb: String, label: String });
</script>

<template>
  <section class="phero">
    <div class="wrap phero__in">
      <div class="phero__text">
        <nav v-rv class="rv crumbs mono" aria-label="Breadcrumb"><RouterLink to="/">Home</RouterLink><span>/</span><slot name="crumb"><span aria-current="page">{{ crumb }}</span></slot></nav>
        <p v-if="label" v-rv class="rv label">{{ label }}</p>
        <h1 v-rv class="rv h-xxl" style="--d: 0.05s">{{ title }}</h1>
        <p v-if="lead" v-rv class="rv lead" style="--d: 0.12s">{{ lead }}</p>
        <slot />
      </div>
      <slot name="side" />
    </div>
    <div class="phero__deco" aria-hidden="true"><i></i><i></i><i></i></div>
  </section>
</template>
