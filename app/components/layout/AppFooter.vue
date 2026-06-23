<script setup lang="ts">
const currentYear = new Date().getFullYear()

const footerColumns = [
  {
    label: 'Produtos',
    children: [
      { label: 'Sites institucionais', to: '#produtos', icon: 'i-lucide-monitor-smartphone' },
      { label: 'Landing pages', to: '#produtos', icon: 'i-lucide-rocket' },
      { label: 'Dashboards', to: '#produtos', icon: 'i-lucide-chart-no-axes-combined' }
    ]
  },
  {
    label: 'Soluções',
    children: [
      { label: 'Sistemas web', to: '#solucoes', icon: 'i-lucide-panels-top-left' },
      { label: 'Automacoes', to: '#solucoes', icon: 'i-lucide-workflow' },
      { label: 'Consultoria', to: '#solucoes', icon: 'i-lucide-compass' }
    ]
  },
  {
    label: 'Centralizador',
    children: [
      { label: 'Projetos', to: '#projetos', icon: 'i-lucide-sparkles' },
      { label: 'Processo', to: '#processo', icon: 'i-lucide-git-branch' },
      { label: 'Orcamento', to: '#orcamento', icon: 'i-lucide-message-circle' }
    ]
  }
]
</script>

<template>
  <UFooter
    class="relative z-10 mt-0 border-t border-white/10 bg-slate-950 text-white"
    :ui="{
      container: 'flex-col items-stretch gap-8 py-10 sm:py-12',
      center: 'order-first w-full',
      left: 'w-full justify-start',
      right: 'w-full justify-start sm:justify-end'
    }"
  >
    <div class="grid w-full gap-10 lg:grid-cols-[0.9fr_1.1fr]">
      <div class="max-w-md">
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
          aria-label="Centralizador - inicio"
        >
          <span class="grid size-10 place-items-center rounded-lg border border-cyan-300/25 bg-cyan-300/10 text-sm font-black text-cyan-100 shadow-lg shadow-cyan-950/30">
            C
          </span>
          <span class="flex flex-col leading-none">
            <span class="text-base font-semibold tracking-normal text-white">Centralizador</span>
            <span class="mt-1 text-xs font-medium text-cyan-100/70">software e presenca digital</span>
          </span>
        </NuxtLink>

        <p class="mt-5 text-sm leading-6 text-slate-300">
          Sites, sistemas, dashboards e automacoes com visual premium, base tecnica moderna e foco em crescimento.
        </p>
      </div>

      <UFooterColumns
        :columns="footerColumns"
        class="w-full"
        :ui="{
          label: 'text-slate-100',
          link: 'text-slate-400 hover:text-cyan-100',
          linkLeadingIcon: 'text-cyan-200/80'
        }"
      />
    </div>

    <template #left>
      <p class="text-sm text-slate-400">
        © {{ currentYear }} Centralizador. Todos os direitos reservados.
      </p>
    </template>

    <template #right>
      <div class="flex items-center gap-2">
        <UButton
          to="#orcamento"
          icon="i-lucide-message-circle"
          color="neutral"
          variant="ghost"
          aria-label="Contato"
        />
        <UButton
          to="#inicio"
          icon="i-lucide-arrow-up"
          color="neutral"
          variant="ghost"
          aria-label="Voltar ao topo"
        />
      </div>
    </template>
  </UFooter>
</template>
