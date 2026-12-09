<script setup lang="ts">
defineOptions({
  name: 'MaterialPanel',
})
</script>

<template>
  <div class="material-panel flex">
    <div class="w-50 nav">
      <div>
        <span>
          <Icon icon="solar:chart-bold"></Icon>
        </span>
      </div>
      <div>表单</div>
    </div>

    <div class="flex-1">物料区</div>
  </div>
</template>

<style scoped lang="scss">
.material-panel {
  background: color-mix(in srgb, var(--bg-color), black 20%);

  .nav {
    border-right: 1px solid var(--border-color);

    div {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 50px;
    }
  }
}
</style>
