<template>
  <transition>
    <NuxtLink
      v-if="link"
      :to="to"
      :class="[no_padding ? 'p-o main_card' : 'main_card' , margin ? 'mb-6' : '']" 
    >
      <slot></slot>
    </NuxtLink>
    <div v-else class="main_card">
      <slot></slot>
    </div>
  </transition>
</template>

<script setup>
// Define the props properly with types and optional default values
const props = defineProps({
  link: {
    type: Boolean,
  },
  to: {
    type: String,
    required: true,
  },
  no_padding: {
    type: Boolean,
    default: false,
    required: false,
  },
  margin:{
    type: Boolean,
    default: false,
  }
});
</script>
