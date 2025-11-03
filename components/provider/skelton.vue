<template>
  <div
    :class="[
      provider_details ? 'provider_card lg mb-6' : 'provider_card  mb-3',
    ]"
  >
    <skeleton
      :height="provider_details ? '500px' : '200px'"
      width="100%"
    ></skeleton>
    <skeleton class="contain_status skelton" height="2rem" width="4rem" />
    <div :class="provider_details ? 'content p-3' : 'p-3'">
      <skeleton class="mb-4" width="10rem" height="1rem"></skeleton>
      <skeleton class="mb-4" width="7rem" height="1rem"></skeleton>
      <skeleton width="10rem" height="1rem" v-if="!provider_details"></skeleton>
      <div v-if="provider_details">
        <skeleton
          width="100%"
          height="1rem"
          class="mb-4"
          v-for="i in 2"
          :key="i"
        ></skeleton>
      </div>
    </div>
  </div>
</template>
<style scoped>
.contain_status.skelton {
  background: #d7d9db;
}
</style>
<script setup>
const props = defineProps({
  provider_details: {
    type: Boolean,
    default: false,
  },
});
</script>
