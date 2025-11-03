<template>
  <transition>
    <!-- Loading State -->
    <div v-if="loading" class="gap-4 flex_center flex-wrap">
      <skeleton height="2.5rem" width="13rem" class="mb-3 rounded-4" v-for="i in 2" :key="i"></skeleton>
    </div>

    <!-- Loaded State -->
    <div v-else>
      <div class="gap-3 flex_center flex-wrap">
        <!-- Install App Links -->
        <a :href="home.website_banner?.ios_link" target="_blank" :class="[{ main: props.main }, 'install_app_bnt']">
          {{ $t("global.register_as_a_delegate") }}
        </a>
        <a :href="home.website_banner?.android_link" target="_blank" :class="[{ main: props.main }, 'install_app_bnt']">
          {{ $t("global.Registering_as_productive_families") }}
        </a>
      </div>
    </div>
  </transition>
</template>

<script setup>
// !** imports **! //
import { useHome } from "@/composables/useHome";

// !** Props **! //
const props = defineProps({
  main: {
    type: Boolean,
    default: false,
  },
});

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
