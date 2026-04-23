<script setup lang="ts">
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  TagsInput,
  TagsInputInput,
  TagsInputItem,
  TagsInputItemDelete,
  TagsInputItemText,
} from '@/components/ui/tags-input'
import { Textarea } from '@/components/ui/textarea'
import { priorities, useTarefas, type Tarefa } from '@/stores/Tarefas'
import { ref } from 'vue'

const { tarefa } = defineProps<{
  tarefa: Tarefa
}>()

const open = ref(false)

defineExpose({
  show() {
    open.value = true
  },
  hide() {
    open.value = true
  },
})

const tarefas = useTarefas()

const title = ref(tarefa.title)
const description = ref(tarefa.description)
const tags = ref(tarefa.tags)
const priority = ref(tarefa.priority)

function salvarTarefa() {
  tarefas.editarTarefa(tarefa.id, {
    title: title.value,
    description: description.value,
    tags: tags.value,
    priority: priority.value,
  })

  open.value = false
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogTrigger as-child>
      <slot />
    </DialogTrigger>
    <DialogContent w>
      <DialogHeader>
        <DialogClose class="hidden" />
        <DialogTitle>
          <Input v-model="title" class="bg-transparent border-none max-w-4/5">{{
            tarefa.title
          }}</Input>
        </DialogTitle>
      </DialogHeader>
      <form @submit.prevent="salvarTarefa" class="flex flex-col gap-4">
        <Label class="flex flex-col flex-1 w-full items-start">
          <FieldLabel>Descrição</FieldLabel>
          <Textarea class="min-h-12 h-16 max-h-36" v-model="description"></Textarea>
        </Label>
        <div class="flex gap-4">
          <Label class="flex flex-col flex-1 w-full items-start">
            <FieldLabel>Prioridade</FieldLabel>
            <Select v-model="priority" class="w-full">
              <SelectTrigger class="w-full">
                <SelectValue placeholder="Selecione a prioridade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem
                  v-for="priority in Object.entries(priorities)"
                  :value="priority[0]"
                  v-bind:key="priority[0]"
                >
                  {{ priority[1].label }}
                </SelectItem>
              </SelectContent>
            </Select>
          </Label>
          <Label class="flex flex-col flex-1 w-full items-start">
            <FieldLabel>Tags</FieldLabel>
            <TagsInput v-model="tags">
              <TagsInputItem v-for="tag in tags" :key="tag" :value="tag">
                <TagsInputItemText />
                <TagsInputItemDelete />
              </TagsInputItem>

              <TagsInputInput placeholder="Tags..." />
            </TagsInput>
          </Label>
        </div>
        <Button type="submit">Salvar</Button>
      </form>
    </DialogContent>
  </Dialog>
</template>
