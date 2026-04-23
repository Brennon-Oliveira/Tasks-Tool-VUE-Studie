<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useTarefas } from '@/stores/Tarefas'
import { ListChecks, Plus } from 'lucide-vue-next'
import { computed, ref } from 'vue'

const newTaskRef = ref('')
const inputRef = ref<InstanceType<typeof Input> | null>(null)

const tarefas = useTarefas()

const controlledInput = computed({
  get() {
    return newTaskRef.value
  },
  set(newValue) {
    newTaskRef.value = newValue
  },
})

async function focusOnNewTask() {
  inputRef.value?.focus()
}

function adicionarTarefa() {
  if (!newTaskRef.value) return alert('Preencha o título')

  tarefas.adicionarTarefa({
    title: newTaskRef.value,
  })
  newTaskRef.value = ''
}
</script>

<template>
  <Card>
    <CardHeader>
      <h1>Tasks Tool</h1>
    </CardHeader>
    <CardContent>
      <header>
        <form @submit.prevent="adicionarTarefa" class="flex justify-between gap-4">
          <Field class="flex-1">
            <Input
              ref="inputRef"
              placeholder="Ex. Enviar relatório semanal por e-mail..."
              v-model="controlledInput"
            />
          </Field>
          <Button type="submit"><Plus /> Adicionar tarefa</Button>
        </form>
      </header>
      <main>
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
            <Button @click="focusOnNewTask">
              <Plus />
              Nova tarefa
            </Button>
          </EmptyContent>
        </Empty>
        <div v-else>
          <p v-for="tarefa in tarefas.tarefas" v-bind:key="tarefa.title">
            {{ tarefa.title }}
          </p>
        </div>
      </main>
    </CardContent>
  </Card>
</template>
