<script setup lang="ts">
definePageMeta({
  layout: false
})

const route = useRoute()

const name = ref('Bryan Patrick')
const email = ref('admin@centralizador.local')
const password = ref('centralizador')
const passwordConfirmation = ref('centralizador')
const redirectTarget = computed(() => typeof route.query.redirect === 'string'
  ? route.query.redirect
  : '/app/dashboard')
const errorMessage = computed(() => {
  if (route.query.error === 'missing') {
    return 'Preencha todos os campos para criar o admin.'
  }

  if (route.query.error === 'password') {
    return 'A senha precisa ter pelo menos 8 caracteres.'
  }

  if (route.query.error === 'confirmation') {
    return 'A confirmacao de senha nao confere.'
  }

  if (route.query.error === 'exists') {
    return 'Ja existe um admin cadastrado. Use a pagina de login.'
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
            Primeiro acesso
          </UBadge>

          <h1 class="text-3xl font-semibold text-white">
            Criar admin
          </h1>
          <p class="mt-3 text-sm leading-6 text-slate-300">
            Cadastre o usuario administrador inicial para acessar o sistema interno.
          </p>

          <form
            class="mt-8 space-y-5"
            method="post"
            action="/auth/register"
          >
            <input
              type="hidden"
              name="redirect"
              :value="redirectTarget"
            >

            <UFormField label="Nome">
              <UInput
                v-model="name"
                name="name"
                icon="i-lucide-user"
                placeholder="Seu nome"
                autocomplete="name"
                required
              />
            </UFormField>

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
                placeholder="Minimo 8 caracteres"
                autocomplete="new-password"
                required
              />
            </UFormField>

            <UFormField label="Confirmar senha">
              <UInput
                v-model="passwordConfirmation"
                name="passwordConfirmation"
                type="password"
                icon="i-lucide-shield-check"
                placeholder="Repita a senha"
                autocomplete="new-password"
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
              icon="i-lucide-user-plus"
              color="primary"
              size="xl"
              block
            >
              Criar admin
            </UButton>
          </form>

          <p class="mt-6 text-center text-sm text-slate-300">
            Ja tem cadastro?
            <NuxtLink
              :to="{ path: '/login', query: { redirect: redirectTarget } }"
              class="font-medium text-cyan-200 hover:text-cyan-100"
            >
              Entrar
            </NuxtLink>
          </p>
        </div>
      </div>
    </UContainer>
  </section>
</template>
