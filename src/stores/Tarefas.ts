import { defineStore } from 'pinia'

export type Tarefa = {
  title: string
}

export const useTarefas = defineStore('tarefas', {
  state: () => ({ tarefas: [] as Tarefa[] }),
  getters: {
    temTarefas(): boolean {
      return this.tarefas.length > 0
    },
  },
  actions: {
    adicionarTarefa(tarefa: Tarefa) {
      this.tarefas.push(tarefa)
    },
  },
})
