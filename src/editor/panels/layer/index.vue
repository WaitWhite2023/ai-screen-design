<script setup lang="ts">
defineOptions({
  name: 'LayerPanel',
})
</script>

<template>
  <div class="layer-panel overflow-auto">
    <div class="active">
      <span>柱状图</span>
      <span><Icon icon="fluent:list-bar-24-filled"></Icon></span>
    </div>
    <div>
      <span>柱状图</span>
      <span><Icon icon="fluent:list-bar-24-filled"></Icon></span>
    </div>
    <div>
      <span>柱状图</span>
      <span><Icon icon="fluent:list-bar-24-filled"></Icon></span>
    </div>
    <div>
      <span>柱状图</span>
      <span><Icon icon="fluent:list-bar-24-filled"></Icon></span>
    </div>
    <div>
      <span>柱状图</span>
      <span><Icon icon="fluent:list-bar-24-filled"></Icon></span>
    </div>
    <div>
      <span>柱状图</span>
      <span><Icon icon="fluent:list-bar-24-filled"></Icon></span>
    </div>
    <div>
      <span>柱状图</span>
      <span><Icon icon="fluent:list-bar-24-filled"></Icon></span>
    </div>
    <div>
      <span>柱状图</span>
      <span><Icon icon="fluent:list-bar-24-filled"></Icon></span>
    </div>
    <div>
      <span>柱状图</span>
      <span><Icon icon="fluent:list-bar-24-filled"></Icon></span>
    </div>
    <div>
      <span>柱状图</span>
      <span><Icon icon="fluent:list-bar-24-filled"></Icon></span>
    </div>
    <div>
      <span>柱状图</span>
      <span><Icon icon="fluent:list-bar-24-filled"></Icon></span>
    </div>
    <div>
      <span>柱状图</span>
      <span><Icon icon="fluent:list-bar-24-filled"></Icon></span>
    </div>
    <div>
      <span>柱状图</span>
      <span><Icon icon="fluent:list-bar-24-filled"></Icon></span>
    </div>
    <div>
      <span>柱状图</span>
      <span><Icon icon="fluent:list-bar-24-filled"></Icon></span>
    </div>
  </div>
</template>

<style scoped lang="scss">
.layer-panel {
  padding: 10px;
  background: bg-mix(50%);

  & > div {
    margin-top: 4px;
    height: 30px;
    padding: 0 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border: 1px solid var(--border-color);
    background: bg-mix(70%);
    font-size: 12px;
    border-radius: 4px;

    &.active {
      background: #2e7077;
    }
  }
}
</style>
