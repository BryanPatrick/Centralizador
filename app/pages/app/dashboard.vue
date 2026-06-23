<script setup lang="ts">
definePageMeta({
  layout: 'app',
  middleware: 'auth'
})

const summaryCards = [
  {
    title: 'Projetos ativos',
    value: '08',
    icon: 'i-lucide-folder-kanban',
    description: 'Base preparada para modulo de projetos'
  },
  {
    title: 'Tarefas pendentes',
    value: '24',
    icon: 'i-lucide-list-checks',
    description: 'Kanban sera implementado em etapa futura'
  },
  {
    title: 'Clientes recentes',
    value: '05',
    icon: 'i-lucide-users',
    description: 'Cadastro de clientes ainda nao implementado'
  },
  {
    title: 'Propostas',
    value: '03',
    icon: 'i-lucide-file-text',
    description: 'Orcamentos entram em modulo proprio'
  }
]

const nextModules = [
  'Autenticacao real com backend',
  'Clientes',
  'Projetos',
  'Kanban e tarefas',
  'Servicos',
  'Propostas e orcamentos'
]
</script>

<template>
  <section class="p-4 sm:p-6 lg:p-8">
    <div class="mx-auto max-w-7xl space-y-8">
      <div class="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <UBadge
            color="primary"
            variant="subtle"
            class="mb-4"
          >
            Dashboard principal
          </UBadge>
          <h1 class="text-3xl font-semibold text-white sm:text-4xl">
            Visao geral da operacao
          </h1>
          <p class="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
            Painel inicial da area logada. Os dados abaixo sao temporarios para validar estrutura, layout e protecao de rota.
          </p>
        </div>

        <UButton
          to="/"
          icon="i-lucide-globe"
          color="neutral"
          variant="subtle"
        >
          Ver landing page
        </UButton>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <UPageCard
          v-for="card in summaryCards"
          :key="card.title"
          :title="card.title"
          :description="card.description"
          :icon="card.icon"
          variant="outline"
          spotlight
          spotlight-color="primary"
          :ui="{
            root: 'bg-white/[0.04] border-white/10',
            leadingIcon: 'text-cyan-200'
          }"
        >
          <p class="text-3xl font-semibold text-white">
            {{ card.value }}
          </p>
        </UPageCard>
      </div>

      <div class="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <UPageCard
          title="Proximos prazos"
          description="Itens temporarios para validar composicao do dashboard."
          variant="outline"
          :ui="{ root: 'bg-white/[0.04] border-white/10' }"
        >
          <div class="mt-5 space-y-3">
            <div
              v-for="item in ['Revisar proposta comercial', 'Preparar escopo do novo site', 'Organizar backlog do Kanban']"
              :key="item"
              class="flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-slate-950/50 px-4 py-3"
            >
              <span class="text-sm text-slate-200">{{ item }}</span>
              <UBadge
                color="neutral"
                variant="subtle"
              >
                fake
              </UBadge>
            </div>
          </div>
        </UPageCard>

        <UPageCard
          title="Ordem dos modulos"
          description="Roadmap operacional sem implementar os modulos futuros nesta fase."
          variant="outline"
          :ui="{ root: 'bg-white/[0.04] border-white/10' }"
        >
          <ol class="mt-5 space-y-3">
            <li
              v-for="(module, index) in nextModules"
              :key="module"
              class="flex gap-3 text-sm text-slate-300"
            >
              <span class="grid size-6 shrink-0 place-items-center rounded-md bg-cyan-300/10 text-xs font-semibold text-cyan-100">
                {{ index + 1 }}
              </span>
              <span>{{ module }}</span>
            </li>
          </ol>
        </UPageCard>
      </div>
    </div>
  </section>
</template>
