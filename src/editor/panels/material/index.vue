<script setup lang="ts">
import MaterialItem from '@/editor/panels/material/components/MaterialItem.vue'
import { getGroups, getMaterialsByGroup } from '@/materials'

defineOptions({
  name: 'MaterialPanel',
})

const activeGroup = ref('chart')

const currentMaterials = computed(() => {
  return getMaterialsByGroup(activeGroup.value)
})
</script>

<template>
  <div class="material-panel flex">
    <div class="w-50 nav">
      <div
        :class="{ active: activeGroup === item.key }"
        v-for="item in getGroups()"
        :key="item.key"
        @click="activeGroup = item.key"
      >
        <span>
          <Icon :icon="item.icon" width="16"></Icon>
        </span>
        <span>
          {{ item.name }}
        </span>
      </div>
    </div>

    <div class="flex-1 p-10 overflow-auto">
      <MaterialItem
        v-for="item in currentMaterials"
        :key="item as any"
        :material="item"
      ></MaterialItem>
    </div>
  </div>
</template>

<style scoped lang="scss">
.material-panel {
  background: bg-mix(20%);

  .nav {
    border-right: 1px solid var(--border-color);

    div {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 50px;
      font-size: 12px;
      cursor: pointer;

      &.active {
        background: bg-mix(90%);
      }
    }
  }
}
</style>
