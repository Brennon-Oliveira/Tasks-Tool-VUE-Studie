<script setup lang="ts">
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import AddTaskForm from '@/views/components/AddTaskForm.vue'
import TasksList from '@/views/components/TasksList.vue'
import { ref } from 'vue'

const addTaskFormRef = ref<InstanceType<typeof AddTaskForm> | null>(null)

async function focusOnNewTask() {
  addTaskFormRef.value?.focus()
}
</script>

<template>
  <Card class="max-h-full overflow-hidden h-full">
    <CardHeader>
      <h1>Tasks Tool</h1>
    </CardHeader>
    <CardContent class="max-h-full h-full overflow-hidden">
      <AddTaskForm ref="addTaskFormRef" />
      <TasksList @focus-on-new-task="focusOnNewTask" />
    </CardContent>
  </Card>
</template>
