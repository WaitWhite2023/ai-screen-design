import { defineStore } from 'pinia'

/**
 * 编辑器store状态管理
 */
export const useEditorStore = defineStore('editor', () => {
  const panelVisible = reactive({
    material: true,
    layer: true,
    property: true,
  })

  return {
    panelVisible,
  }
})
