<script setup lang="ts">
definePageMeta({
  layout: false
})

const route = useRoute()

const email = ref('admin@centralizador.local')
const password = ref('centralizador')
const redirectTarget = computed(() => typeof route.query.redirect === 'string'
  ? route.query.redirect
  : '/app/dashboard')
const errorMessage = computed(() => {
  if (route.query.error === 'missing') {
    return 'Informe e-mail e senha para acessar.'
  }

  if (route.query.error === 'invalid') {
    return 'E-mail ou senha invalidos.'
  }

  return ''
})
</script>

<template>
  <section class="relative isolate min-h-screen overflow-hidden pt-18">
    <div class="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_70%_20%,rgba(103,232,249,0.16),transparent_32rem),linear-gradient(135deg,#05080b,#071014_50%,#0f172a)]" />

    <UContainer class="grid min-h-[calc(100vh-4.5rem)] items-center py-14">
      <div class="mx-auto w-full max-w-md">
        <div class="glass-surface rounded-lg p-6 sm:p-8">
          <UBadge
            color="primary"
            variant="subtle"
            class="mb-5"
          >
            Area autenticada
          </UBadge>

          <h1 class="text-3xl font-semibold text-white">
            Entrar no Centralizador
          </h1>
          <p class="mt-3 text-sm leading-6 text-slate-300">
            Acesse a base interna para dashboard, clientes, projetos e proximos modulos de gestao.
          </p>

          <form
            class="mt-8 space-y-5"
            method="post"
            action="/auth/login"
          >
            <input
              type="hidden"
              name="redirect"
              :value="redirectTarget"
            >

            <UFormField label="E-mail">
              <UInput
                v-model="email"
                name="email"
                type="email"
                icon="i-lucide-mail"
                placeholder="voce@empresa.com"
                autocomplete="email"
                required
              />
            </UFormField>

            <UFormField label="Senha">
              <UInput
                v-model="password"
                name="password"
                type="password"
                icon="i-lucide-lock"
                placeholder="Sua senha"
                autocomplete="current-password"
                required
              />
            </UFormField>

            <UAlert
              v-if="errorMessage"
              color="error"
              variant="subtle"
              icon="i-lucide-circle-alert"
              :description="errorMessage"
            />

            <UButton
              type="submit"
              icon="i-lucide-arrow-right"
              color="primary"
              size="xl"
              block
              trailing
            >
              Entrar
            </UButton>
          </form>

          <p class="mt-6 text-center text-sm text-slate-300">
            Ainda nao tem admin?
            <NuxtLink
              :to="{ path: '/cadastro', query: { redirect: redirectTarget } }"
              class="font-medium text-cyan-200 hover:text-cyan-100"
            >
              Criar cadastro
            </NuxtLink>
          </p>
        </div>
      </div>
    </UContainer>
  </section>
</template>
