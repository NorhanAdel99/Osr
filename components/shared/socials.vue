<template>
  <div v-if="loading" class="d-flex gap-2">
    <Skeleton
      height="2rem"
      width="2rem"
      class="rounded-3 mb-4"
      v-for="i in 4"
      :key="i"
    ></Skeleton>
  </div>

  <div class="flex_start gap-2" v-else>
    <a
      v-for="social in socials"
      :href="social.link"
      target="_blank"
      class="social-icon translateY"
    
      :key="social.link"
    >
      <img :src="social.image" class="social_image" :alt="social.name"    :class="contact_us ? 'social_image rounded' : 'social_image' "/>
    </a>
  </div>
</template>

<script setup>
//  !** imports **! //
import { useSocials } from "@/composables/useSocials";

// !** props **! //
const props = defineProps({
  contact_us: { type: Boolean, default: false },
});

//  !** Use the composable to manage social links ** ! //
const { socials, socials_loading, getSocials } = useSocials();
const loading = ref(true);

onBeforeMount(async () => {
  await getSocials();
  loading.value = socials_loading.value;
});

// !** Watch for changes in socials to set loading state **!
watch(socials, (newVal) => {
  loading.value = socials_loading.value;
});
</script>
