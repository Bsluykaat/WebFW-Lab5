<script setup lang="ts">
</script>

<template>
  <div>
    <h1 :style="{ color: $color('primary') }">
      Primary color text
    </h1>

    <p :style="{ color: $color('danger.light') }">
      Danger light
    </p>

    <p :style="{ color: $color('danger.dark') }">
      Danger dark
    </p>
  </div>
</template>
