<script setup lang="ts">
const title = 'Centralizador | Sites, sistemas e automacoes sob medida'
const description = 'Centralizador apresenta servicos profissionais de criacao de sites, landing pages, sistemas web, dashboards, automacoes e consultoria em tecnologia.'

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
