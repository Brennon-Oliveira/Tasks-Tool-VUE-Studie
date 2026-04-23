<script setup lang="ts">
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import type { Tarefa } from '@/stores/Tarefas'
import { ref } from 'vue'

const { tarefa } = defineProps<{
  tarefa: Tarefa
}>()

const emit = defineEmits(['onCancel', 'onAccept'])

const open = ref(false)

defineExpose({
  show() {
    open.value = true
  },
  hide() {
    open.value = true
  },
})

function cancel() {
  open.value = false
  emit('onCancel')
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogTrigger as-child>
      <slot />
    </DialogTrigger>
    <DialogContent>
      <DialogHeader>
        <DialogClose class="hidden" />
        <DialogTitle>
          <h3>Excluir {{ tarefa.title }}</h3>
        </DialogTitle>
        <DialogDescription>Tem certeza que deseja excluir essa tarefa</DialogDescription>
      </DialogHeader>
      <div class="flex justify-end gap-4">
        <Button @click="cancel" :variant="'secondary'">Cancelar</Button>
        <Button @click="emit('onAccept')" :variant="'destructive'">Excluir</Button>
      </div>
    </DialogContent>
  </Dialog>
</template>
