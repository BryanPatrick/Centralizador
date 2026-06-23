<template>
  <section
    id="inicio"
    class="relative isolate min-h-screen overflow-hidden pt-18"
  >
    <img
      src="/images/hero-architecture.png"
      alt=""
      class="absolute inset-0 -z-20 h-full w-full object-cover object-center opacity-70"
      aria-hidden="true"
    >
    <div class="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#05080b_0%,rgba(5,8,11,0.92)_34%,rgba(5,8,11,0.58)_64%,rgba(5,8,11,0.36)_100%)]" />

    <UContainer class="grid min-h-[calc(100vh-4.5rem)] items-center gap-10 py-14 lg:grid-cols-[1.02fr_0.98fr] lg:py-20">
      <div class="max-w-3xl">
        <UBadge
          color="primary"
          variant="subtle"
          size="lg"
          class="mb-6 border border-cyan-200/20 bg-cyan-300/10 text-cyan-100"
        >
          Sites, sistemas e automacoes para negocios em evolucao
        </UBadge>

        <h1 class="max-w-4xl text-4xl font-semibold leading-tight tracking-normal text-white sm:text-5xl lg:text-6xl">
          Uma central premium para transformar ideias em presenca digital, produtos e resultados.
        </h1>

        <p class="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
          Desenvolvimento de sites, landing pages, sistemas web, dashboards, portfolios, automacoes e consultoria tecnica com estrategia, design moderno e base pronta para crescer.
        </p>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
          <UButton
            to="#orcamento"
            icon="i-lucide-message-circle"
            trailing-icon="i-lucide-arrow-right"
            color="primary"
            size="xl"
            class="justify-center"
          >
            Pedir orcamento
          </UButton>
          <UButton
            to="#servicos"
            icon="i-lucide-layers-3"
            color="neutral"
            variant="subtle"
            size="xl"
            class="justify-center border border-white/10 bg-white/8 text-white hover:bg-white/14"
          >
            Ver servicos
          </UButton>
        </div>

        <dl class="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
          <div class="glass-surface rounded-lg p-4">
            <dt class="text-xs font-medium uppercase text-slate-400">
              Foco
            </dt>
            <dd class="mt-2 text-sm font-semibold text-white">
              Conversao e clareza
            </dd>
          </div>
          <div class="glass-surface rounded-lg p-4">
            <dt class="text-xs font-medium uppercase text-slate-400">
              Stack
            </dt>
            <dd class="mt-2 text-sm font-semibold text-white">
              Nuxt, Vue e Tailwind
            </dd>
          </div>
          <div class="glass-surface rounded-lg p-4">
            <dt class="text-xs font-medium uppercase text-slate-400">
              Entrega
            </dt>
            <dd class="mt-2 text-sm font-semibold text-white">
              Etapas pequenas
            </dd>
          </div>
        </dl>
      </div>

      <aside class="glass-surface rounded-lg p-4 sm:p-5 lg:ml-auto lg:max-w-md">
        <div class="rounded-lg border border-white/10 bg-slate-950/70 p-4">
          <div class="mb-5 flex items-center justify-between gap-4">
            <div>
              <p class="text-xs font-medium uppercase text-cyan-100/70">
                Mapa de solucoes
              </p>
              <h2 class="mt-1 text-xl font-semibold text-white">
                Centralizador
              </h2>
            </div>
            <UIcon
              name="i-lucide-sparkles"
              class="size-6 text-cyan-200"
            />
          </div>

          <div class="space-y-3">
            <div
              v-for="item in ['Sites institucionais', 'Landing pages', 'Sistemas web', 'Dashboards', 'Automacoes']"
              :key="item"
              class="flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3"
            >
              <span class="text-sm font-medium text-slate-100">{{ item }}</span>
              <UIcon
                name="i-lucide-check-circle-2"
                class="size-5 text-emerald-300"
              />
            </div>
          </div>
        </div>
      </aside>
    </UContainer>
  </section>
</template>
