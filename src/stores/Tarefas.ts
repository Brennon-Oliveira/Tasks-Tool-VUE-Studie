import type { BadgeVariants } from '@/components/ui/badge'
import { defineStore } from 'pinia'

export type Priority = 'unprioritized' | 'low' | 'medium' | 'high'

export const priorities: Record<
  Priority,
  {
    label: string
    variant: BadgeVariants['variant']
  }
> = {
  unprioritized: {
    label: 'Não priorizada',
    variant: 'outline',
  },
  low: {
    label: 'Baixa',
    variant: 'outline',
  },
  medium: {
    label: 'Média',
    variant: 'default',
  },
  high: {
    label: 'Alta',
    variant: 'destructive',
  },
}

export type Tarefa = {
  id: string
  title: string
  checked: boolean
  description: string
  priority: Priority
  tags: string[]
}

export const useTarefas = defineStore('tarefas', {
  state: () => ({
    tarefas: [] as Tarefa[],
  }),
  getters: {
    temTarefas(): boolean {
      return this.tarefas.length > 0
    },
    tarefasOrdenadas(): Tarefa[] {
      return [...this.tarefas].sort((a, b) => {
        if (a.checked && !b.checked) return 1
        if (!a.checked && b.checked) return -1
        return 0
      })
    },
  },
  actions: {
    adicionarTarefa(tarefa: Pick<Tarefa, 'title'>) {
      this.tarefas.push({
        id: crypto.randomUUID(),
        checked: false,
        description: '',
        priority: 'unprioritized',
        tags: [],
        ...tarefa,
      })
    },
    alternarTarefa(id: string) {
      const tarefaIndex = this.tarefas.findIndex((tarefa) => tarefa.id === id)

      const tarefa = this.tarefas[tarefaIndex]

      if (tarefaIndex === -1 || !tarefa) return

      tarefa.checked = !tarefa.checked
    },
    editarTarefa(id: string, tarefa: Partial<Omit<Tarefa, 'id'>>) {
      const tarefaIndex = this.tarefas.findIndex((tarefa) => tarefa.id === id)

      const tarefaOriginal = this.tarefas[tarefaIndex]

      if (tarefaIndex === -1 || !tarefaOriginal) return

      for (const [chave, valor] of Object.entries(tarefa)) {
        if (valor === undefined) continue

        tarefaOriginal[chave as keyof Omit<Tarefa, 'id'>] = valor as never
      }
    },
    excluirTarefa(id: string) {
      const tarefaIndex = this.tarefas.findIndex((tarefa) => tarefa.id === id)

      if (tarefaIndex === -1) return

      this.tarefas.splice(tarefaIndex, 1)
    },
  },
})
