<!--
 * @author: RainyLover
 * @since: 2026-07-07
 * ToolbarLeft.vue
-->

<template>
  <div class="toolbar-left flex gap-20">
    <span :class="{ active: panelVisible.material }" @click="togglePanel('material')">
      <Icon icon="qlementine-icons:ui-panel-left-16" />
    </span>
    <span :class="{ active: panelVisible.property }" @click="togglePanel('property')">
      <Icon icon="qlementine-icons:ui-panel-right-16" />
    </span>
    <span :class="{ active: panelVisible.layer }" @click="togglePanel('layer')">
      <Icon icon="streamline-plump:layers-1"></Icon>
    </span>
    <span>
      <Icon icon="gridicons:undo" />
    </span>
    <span>
      <Icon icon="gridicons:redo" />
    </span>
  </div>
</template>
<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { useEditorStore } from '@/stores/editor.ts'

defineOptions({
  name: 'ToolbarLeft',
})

const { panelVisible } = useEditorStore()

const togglePanel = (panel: keyof typeof panelVisible) => {
  panelVisible[panel] = !panelVisible[panel]
}
</script>
<style scoped lang="scss">
.toolbar-left {
  span {
    border: 1px solid #1a4667;
    border-radius: 4px;
    cursor: pointer;
    padding: 4px;

    &.active {
      background-color: #2a70ae;
    }
  }
}
</style>
