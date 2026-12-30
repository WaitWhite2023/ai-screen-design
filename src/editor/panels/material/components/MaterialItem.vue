<script setup lang="ts">
defineOptions({
  name: 'MaterialItem',
})

defineProps(['material'])
</script>

<template>
  <div class="material-item">
    <div class="title">{{ material.name }}</div>
    <div class="icon">
      <Icon :icon="material.icon" width="80"></Icon>
    </div>
  </div>
</template>

<style scoped lang="scss">
.material-item {
  background: bg-mix(40);
  height: 120px;
  padding: 10px 20px;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  margin-top: 6px;

  .title {
    height: 26px;
    font-size: 12px;
    font-weight: 700;
  }

  .icon {
    flex: 1;
    border: 1px solid var(--border-color);
    display: flex;
    justify-content: center;
    align-items: center;
  }

  transition: all 300ms ease-in-out;

  &:hover {
    transform: translateY(-2px);
    --border-color: #4c87bb;
  }
}
</style>
