<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useTarefas } from '@/stores/Tarefas'
import { Plus } from 'lucide-vue-next'
import { computed, ref } from 'vue'

const tarefas = useTarefas()

const newTaskRef = ref('')
const inputRef = ref<InstanceType<typeof Input> | null>(null)

const controlledInput = computed({
  get() {
    return newTaskRef.value
  },
  set(newValue) {
    newTaskRef.value = newValue
  },
})

function adicionarTarefa() {
  if (!newTaskRef.value) return alert('Preencha o título')

  tarefas.adicionarTarefa({
    title: newTaskRef.value,
  })
  newTaskRef.value = ''
}

defineExpose({
  focus: () => inputRef.value?.focus(),
})
</script>

<template>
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
</template>
