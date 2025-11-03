<template>
  <transition>
    <NuxtLink
      :to="link"
      :class="[
        logout
          ? 'logout settings_link mb-3 flex_between'
          : 'settings_link mb-3 flex_between',
      ]"
    >
      <div class="flex_start gap-2">
        <font-awesome-icon :icon="['fas', `${icon}`]" class="m_end_5" />
        <span>
          <slot></slot>
        </span>
      </div>
      <font-awesome-icon :icon="['fas', 'caret-left']" />
    </NuxtLink>
  </transition>
</template>
<script setup>
const props = defineProps({
  link: {
    type: String,
    default: "",
  },
  icon: {
    type: String,
    default: "",
  },
  logout: {
    type: Boolean,
    default: false,
  },
});
</script>
<style lang="scss">
.settings_link {
  height: 60px;
  border-radius: 30px;
  padding: 0 20px;
  gap: 20px;
  font-weight: bolder;
  background: #fff;
  box-shadow: 0px 4px 66px 0px rgba(0, 0, 0, 0.08);
  padding: 10px 15px;
  &.router-link-active:not(.logout) {
    background: #f9b233;
    color: white;
  }
  svg {
    width: 20px;
    height: 20px;
  }
}
.logout {
  background: #ffcccc;
  color: #be1622 !important;
}
</style>
