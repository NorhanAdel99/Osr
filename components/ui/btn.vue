<template>
  <button v-if="!link" :class="mode">
    <span>
      <slot></slot>
    </span>
  </button>
  <NuxtLink :class="mode" :to="to" v-else>
    <span>
      <slot></slot>
    </span>
  </NuxtLink>
</template>
<script>
export default {
  props: {
    mode: {
      type: String,
      required: false,
      default: "",
    },
    to: {
      type: String,
      require: false,
      default: "/",
    },
    link: {
      type: Boolean,
      required: false,
      default: false,
    },
    type: {
      type: String,
      required: false,
      default: "button",
    },
  },
};
</script>
