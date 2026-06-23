<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const authStore = useAuthStore()

const appNavigation: NavigationMenuItem[] = [
  { label: 'Dashboard', to: '/app/dashboard', icon: 'i-lucide-layout-dashboard' },
  { label: 'Clientes', icon: 'i-lucide-users', disabled: true },
  { label: 'Projetos', icon: 'i-lucide-folder-kanban', disabled: true },
  { label: 'Kanban', icon: 'i-lucide-columns-3', disabled: true },
  { label: 'Servicos', icon: 'i-lucide-layers-3', disabled: true },
  { label: 'Orcamentos', icon: 'i-lucide-file-text', disabled: true },
  { label: 'Financeiro', icon: 'i-lucide-wallet', disabled: true },
  { label: 'Configuracoes', icon: 'i-lucide-settings', disabled: true }
]
</script>

<template>
  <UDashboardGroup
    storage-key="centralizador-dashboard"
    class="min-h-screen bg-slate-950 text-white"
  >
    <UDashboardSidebar
      id="centralizador-sidebar"
      collapsible
      resizable
      :default-size="18"
      :min-size="14"
      :max-size="24"
      class="border-white/10 bg-slate-950/95"
    >
      <template #header="{ collapsed }">
        <div class="flex min-h-16 items-center gap-3 px-2">
          <NuxtLink
            to="/app/dashboard"
            class="flex min-w-0 flex-1 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
            aria-label="Centralizador - dashboard"
          >
            <span class="grid size-9 shrink-0 place-items-center rounded-lg border border-cyan-300/25 bg-cyan-300/10 text-sm font-black text-cyan-100">
              C
            </span>
            <span
              v-if="!collapsed"
              class="flex min-w-0 flex-col leading-none"
            >
              <span class="truncate text-base font-semibold text-white">Centralizador</span>
              <span class="mt-1 truncate text-xs font-medium text-cyan-100/70">area interna</span>
            </span>
          </NuxtLink>

          <UDashboardSidebarCollapse
            color="neutral"
            variant="ghost"
          />
        </div>
      </template>

      <template #default="{ collapsed }">
        <UNavigationMenu
          :items="appNavigation"
          :collapsed="collapsed"
          :tooltip="collapsed"
          orientation="vertical"
          color="neutral"
          variant="link"
          highlight
          highlight-color="primary"
          :ui="{
            list: 'gap-1 px-2',
            link: 'justify-start text-slate-300 hover:text-white data-[active=true]:text-cyan-100',
            linkLeadingIcon: 'text-cyan-200/80'
          }"
        />
      </template>

      <template #footer="{ collapsed }">
        <div class="border-t border-white/10 px-2 pt-4">
          <div class="mb-3 flex items-center gap-3">
            <UAvatar
              alt="Bryan Patrick"
              size="sm"
            />
            <div
              v-if="!collapsed"
              class="min-w-0"
            >
              <p class="truncate text-sm font-medium text-white">
                {{ authStore.user?.name }}
              </p>
              <p class="truncate text-xs text-slate-400">
                {{ authStore.user?.role }}
              </p>
            </div>
          </div>

          <form
            method="post"
            action="/auth/logout"
          >
            <UButton
              type="submit"
              icon="i-lucide-log-out"
              color="neutral"
              variant="subtle"
              :block="!collapsed"
              :aria-label="collapsed ? 'Sair' : undefined"
            >
              <span v-if="!collapsed">Sair</span>
            </UButton>
          </form>
        </div>
      </template>
    </UDashboardSidebar>

    <UDashboardPanel id="centralizador-main">
      <template #header>
        <UDashboardNavbar
          title="Sistema interno"
          icon="i-lucide-panels-top-left"
          class="border-white/10 bg-slate-950/80 backdrop-blur-2xl"
        >
          <template #right>
            <UBadge
              color="primary"
              variant="subtle"
              class="hidden sm:inline-flex"
            >
              Fundacao
            </UBadge>

            <UButton
              to="/"
              icon="i-lucide-globe"
              color="neutral"
              variant="ghost"
              aria-label="Ver area publica"
            />
          </template>
        </UDashboardNavbar>
      </template>

      <template #body>
        <slot />
      </template>
    </UDashboardPanel>
  </UDashboardGroup>
</template>
