<script setup lang="ts">
import { navigationItems } from '~/data/navigation'

const interfaceStore = useInterfaceStore()

function withCloseOnSelect(items: typeof navigationItems): typeof navigationItems {
  return items.map(item => ({
    ...item,
    onSelect: interfaceStore.closeMobileMenu,
    children: item.children ? withCloseOnSelect(item.children) : undefined
  }))
}

const mobileNavigationItems = computed(() =>
  withCloseOnSelect(navigationItems)
)
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/55 backdrop-blur-2xl">
    <UContainer class="flex h-18 items-center justify-between gap-4">
      <NuxtLink
        to="/"
        class="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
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

      <UNavigationMenu
        :items="navigationItems"
        color="neutral"
        variant="link"
        :unmount-on-hide="false"
        class="hidden lg:flex"
        :ui="{
          list: 'gap-2',
          link: 'text-slate-200 hover:text-white data-[active=true]:text-white',
          content: 'glass-surface rounded-lg border-white/10 bg-slate-950/90'
        }"
        aria-label="Navegacao principal"
      />

      <div class="hidden items-center gap-2 lg:flex">
        <UButton
          to="/login"
          icon="i-lucide-log-in"
          trailing-icon="i-lucide-arrow-right"
          color="primary"
          size="md"
        >
          Login / Cadastro
        </UButton>
      </div>

      <UButton
        class="lg:hidden"
        color="neutral"
        variant="subtle"
        :icon="interfaceStore.isMobileMenuOpen ? 'i-lucide-x' : 'i-lucide-menu'"
        :aria-label="interfaceStore.isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'"
        @click="interfaceStore.toggleMobileMenu"
      />
    </UContainer>

    <div
      v-if="interfaceStore.isMobileMenuOpen"
      class="border-t border-white/10 bg-slate-950/95 px-4 py-4 backdrop-blur-2xl lg:hidden"
    >
      <UNavigationMenu
        :items="mobileNavigationItems"
        orientation="vertical"
        color="neutral"
        variant="link"
        :unmount-on-hide="false"
        class="mx-auto max-w-xl"
        :ui="{
          list: 'gap-1',
          link: 'justify-start text-slate-100'
        }"
        aria-label="Navegacao mobile"
      />

      <div class="mx-auto mt-2 flex max-w-xl">
        <UButton
          to="/login"
          icon="i-lucide-log-in"
          trailing-icon="i-lucide-arrow-right"
          color="primary"
          class="mt-2 justify-center"
          @click="interfaceStore.closeMobileMenu"
        >
          Login / Cadastro
        </UButton>
      </div>
    </div>
  </header>
</template>
