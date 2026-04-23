<script setup lang="ts">
import { Button } from '@/components/ui/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { useTarefas } from '@/stores/Tarefas'
import TaskItem from '@/views/components/TaskItem.vue'
import { ListChecks, Plus } from 'lucide-vue-next'

const tarefas = useTarefas()

const emits = defineEmits(['focusOnNewTask'])
</script>

<template>
  <main class="overflow-auto h-full px-4">
    <Empty v-if="!tarefas.temTarefas">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <ListChecks />
        </EmptyMedia>
        <EmptyTitle>Sem tarefas</EmptyTitle>
        <EmptyDescription>
          Você ainda não tem tarefas. Adicione uma nova tarefa para começar a organizar seu dia!
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button @click="emits('focusOnNewTask')">
          <Plus />
          Nova tarefa
        </Button>
      </EmptyContent>
    </Empty>
    <div v-else class="flex gap-3 py-3 flex-col">
      <p v-for="tarefa in tarefas.tarefasOrdenadas" v-bind:key="tarefa.id">
        <TaskItem :tarefa="tarefa" />
      </p>
    </div>
  </main>
</template>
