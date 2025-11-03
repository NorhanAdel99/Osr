<template>
  <transition>
    <ui_container>
      <div class="gardient_card">
        <div class="content">
          <ui_sub_title>
            {{ $t("home.install_app") }}
          </ui_sub_title>
          <p class="mb-3 text-light">
            {{ $t("home.install_app_text") }}
          </p>
          <div v-if="loading" class="gap-4 flex_start flex-wrap">
            <skeleton height="2.8rem" width="10rem" class="mb-3 rounded-5" v-for="i in 2" :key="i"></skeleton>
        </div>
          <div class="d-flex align-items-center gap-2 flex-wrap mb-3" v-else>
            <a :href="home.website_banner.android_link" target="_blank" class="d-block">
              <img src="../../assets/images/google_play.svg" alt="google_plat" loading="lazy" class="install_app_img">
            </a>
            <a :href="home.website_banner.ios_link" target="_blank"  class="d-block">
              <img src="../../assets/images/play_store.svg" alt="play_store" loading="lazy" class="install_app_img">
            </a>
          </div>
        </div>
        <img :src="home?.website_banner?.image" alt="phone" loading="lazy" class="vert_move phone">
      

      </div>
    </ui_container>
  </transition>
</template>
<script setup>
// !** imports **! //
import { useHome } from "@/composables/useHome";

/* !** Data **! */
const { home, home_loading, getHome } = useHome();
const loading = ref(true);  // Local loading state for component

/* !** Mounted **! */
onBeforeMount(async () => {
  try {
    await getHome();  // Fetch home data from the composable
    loading.value = home.value.length === 0 ? true : false;
  } catch (error) {
    console.error("Error fetching home data:", error);
    loading.value = false;
  }
});

/* !** Watch **! */
watch(home, (newHomeValue) => {
  // If the new home data is available, set loading to false
  if (newHomeValue ) {
    loading.value = false;
  }
});
</script>
