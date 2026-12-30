<!--
 * new page
 * @author: RainyLover
 * @since: 2026-07-07
 * index.vue
-->

<template>
  <div class="h-screen editor">
    <header class="h-56 border-b header flex items-center px-20">
      <div :class="materialWidth">
        <toolbar-left />
      </div>
      <div class="flex-1 text-center">中</div>
      <div class="w-300">
        <toolbar-right />
      </div>
    </header>

    <main class="h-[calc(100%-56px)] flex w-full">
      <!-- Editor will be rendered here -->
      <!-- 物料 -->
      <MaterialPanel
        class="w-3xs border-r overflow-hidden transition-all panel"
        :style="{ width: materialWidth }"
      />
      <!-- 图层 -->
      <LayerPanel
        class="w-156 border-r overflow-hidden transition-all panel"
        :style="{ width: layoutWidth }"
      >
      </LayerPanel>
      <!-- 画布 -->
      <div class="canvas flex-1">画布</div>
      <!-- 属性 -->
      <aside
        class="w-3xs border-l overflow-hidden transition-all panel"
        :style="{ width: propertyWidth }"
      >
        属性
      </aside>
    </main>
  </div>
</template>
<script setup lang="ts">
import { useEditorStore } from '../stores/editor.ts'
import ToolbarLeft from './toolbar/ToolbarLeft.vue'
import ToolbarRight from './toolbar/ToolbarRight.vue'
import MaterialPanel from '@/editor/panels/material/index.vue'
import LayerPanel from '@/editor/panels/layer/index.vue'

defineOptions({
  name: 'ScreenEditor',
})

const editorStore = useEditorStore()

const materialWidth = computed(() => {
  return editorStore.panelVisible.material ? '260px' : '0'
})

const layoutWidth = computed(() => {
  return editorStore.panelVisible.layer ? '160px' : '0'
})

const propertyWidth = computed(() => {
  return editorStore.panelVisible.property ? '260px' : '0'
})
</script>
<style scoped lang="scss">
.editor {
  background-color: var(--bg-color);

  .header {
    border-color: var(--border-color);
  }

  .panel {
    border-color: var(--border-color);
  }
}
</style>
