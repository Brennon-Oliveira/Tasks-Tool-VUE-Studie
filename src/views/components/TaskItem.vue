<script setup lang="ts">
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'
import { Label } from '@/components/ui/label'
import { priorities, useTarefas, type Tarefa } from '@/stores/Tarefas'
import TaskDialog from '@/views/components/TaskDialog.vue'
import TaskRemoveDialog from '@/views/components/TaskRemoveDialog.vue'
import { Edit, FileSpreadsheet, Trash2 } from 'lucide-vue-next'
import { ref } from 'vue'

const tarefas = useTarefas()

const taskDialogRef = ref<InstanceType<typeof TaskDialog> | null>(null)
const taskRemoveDialogRef = ref<InstanceType<typeof TaskRemoveDialog> | null>(null)

const { tarefa } = defineProps<{
  tarefa: Tarefa
}>()

function excluirTarefa() {
  taskRemoveDialogRef.value?.show()
}
</script>

<template>
  <TaskDialog ref="taskDialogRef" :tarefa="tarefa">
    <ContextMenu>
      <ContextMenuTrigger>
        <Label
          class="hover:bg-accent/50 flex justify-between items-center gap-3 rounded-lg border p-3 has-aria-checked:text-neutral-400 has-aria-checked:[&_p]:line-through has-aria-checked:border-neutral-900 has-aria-checked:bg-neutral-950 dark:has-aria-checked:border-neutral-700 dark:has-aria-checked:bg-neutral-800"
        >
          <div class="flex gap-3 items-center justify-start">
            <Checkbox
              @click.stop
              @update:model-value="tarefas.alternarTarefa(tarefa.id)"
              :value="tarefa.checked ? 'on' : 'off'"
              id="toggle-2"
              :default-value="tarefa.checked"
              class="data-[state=checked]:border-neutral-600 data-[state=checked]:bg-neutral-600 data-[state=checked]:text-white dark:data-[state=checked]:border-neutral-700 dark:data-[state=checked]:bg-neutral-700"
            />
            <p class="text-sm leading-none font-medium">
              {{ tarefa.title }}
            </p>
            <FileSpreadsheet v-if="tarefa.description" style="width: 16px" />
          </div>
          <div class="flex gap-3 justify-end items-center">
            <Badge
              v-if="tarefa.priority !== 'unprioritized'"
              class="no-underline!"
              :variant="priorities[tarefa.priority].variant"
              >{{ priorities[tarefa.priority].label }}</Badge
            >
            <Button
              @click.stop="taskDialogRef?.show()"
              variant="ghost"
              size="icon"
              class="rounded-full w-5 h-5"
            >
              <Edit />
            </Button>
            <Button
              @click.stop="excluirTarefa"
              variant="ghost"
              size="icon"
              class="rounded-full w-5 h-5"
            >
              <Trash2 />
            </Button>
          </div>
        </Label>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem @select="taskDialogRef?.show()"> <Edit /> Editar </ContextMenuItem>
        <ContextMenuItem @select="excluirTarefa"> <Trash2 /> Excluir </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  </TaskDialog>
  <TaskRemoveDialog
    ref="taskRemoveDialogRef"
    :tarefa="tarefa"
    @on-accept="() => tarefas.excluirTarefa(tarefa.id)"
  />
</template>
