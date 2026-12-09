<!--
 * 顶部工具栏右侧区域
 * @author: RainyLover
 * @since: 2026-07-07
 * ToolbarRight.vue
-->

<template>
  <div class="toolbar-right flex gap-20 justify-end">
    <span>
      <Icon icon="fluent:preview-link-16-filled" />
    </span>
    <span>
      <Icon icon="si:json-duotone" />
    </span>
    <span>
      <Icon icon="entypo:publish"></Icon>
    </span>
    <span>
      <Icon icon="mdi:import" />
    </span>
    <span>
      <Icon icon="mdi:export" />
    </span>
  </div>
</template>
<script setup lang="ts">
import { Icon } from '@iconify/vue'
defineOptions({
  name: 'ToolbarRight',
})
</script>
<style scoped lang="scss">
.toolbar-right {
  span {
    border: 1px solid #1a3167;
    border-radius: 4px;
    cursor: pointer;
    padding: 4px;
  }
}
</style>
