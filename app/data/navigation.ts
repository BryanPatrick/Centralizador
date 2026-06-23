import type { NavigationItem } from '~/types/site'

export const navigationItems: NavigationItem[] = [
  {
    label: 'Produtos',
    children: [
      {
        label: 'Site institucional',
        description: 'Presenca profissional para apresentar marca, servicos e contato.',
        icon: 'i-lucide-monitor-smartphone',
        to: '#produtos'
      },
      {
        label: 'Landing page',
        description: 'Pagina focada em campanha, captura de leads e conversao.',
        icon: 'i-lucide-rocket',
        to: '#produtos'
      },
      {
        label: 'Dashboard',
        description: 'Painel visual para acompanhar dados, operacao e indicadores.',
        icon: 'i-lucide-chart-no-axes-combined',
        to: '#produtos'
      }
    ]
  },
  {
    label: 'Soluções',
    children: [
      {
        label: 'Automacoes',
        description: 'Fluxos digitais para reduzir tarefas repetitivas e retrabalho.',
        icon: 'i-lucide-workflow',
        to: '#solucoes'
      },
      {
        label: 'Sistemas web',
        description: 'Aplicacoes sob medida para processos internos e produtos digitais.',
        icon: 'i-lucide-panels-top-left',
        to: '#solucoes'
      },
      {
        label: 'Consultoria tecnica',
        description: 'Diagnostico, arquitetura e plano de evolucao para tecnologia.',
        icon: 'i-lucide-compass',
        to: '#solucoes'
      }
    ]
  },
  {
    label: 'Projetos',
    children: [
      {
        label: 'Cases em destaque',
        description: 'Projetos selecionados para demonstrar estrategia e execucao.',
        icon: 'i-lucide-sparkles',
        to: '#projetos'
      },
      {
        label: 'Portfolios',
        description: 'Experiencias visuais para profissionais, criadores e marcas.',
        icon: 'i-lucide-images',
        to: '#projetos'
      },
      {
        label: 'Produtos digitais',
        description: 'Interfaces, sistemas e validacoes de ideias com base tecnica.',
        icon: 'i-lucide-box',
        to: '#projetos'
      }
    ]
  },
  { label: 'Processo', to: '#processo' },
  { label: 'Contato', to: '#orcamento' }
]
