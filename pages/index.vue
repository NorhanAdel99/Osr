<template>
  <main>
    <home_slider
      :slider="slider"
      :numVisible="1"
      :numScroll="1"
      :loading="loading"
      class="mb-5"
    />
    <home_categories />
    <ui_space>
      <ui_container>
        <div class="row justify-content-center">
          <div class="col-lg-5 col-md-8 col-sm-10">
            <home_instalBtn />
          </div>
        </div>
      </ui_container>
    </ui_space>
  </main>
</template>
<script setup>
import { onBeforeMount } from "vue";
import { useHome } from "@/composables/useHome";
/* !** Data **! */
const gstore = useGlobalStore();

const slider = ref([]);
const loading = ref(true);
const { home, getHome } = useHome();

/* !** Mounted **! */
onMounted(() => {
  setTimeout(() => {
    gstore.set_page_name("home");
  }, 1000);
});
onBeforeMount(async () => {
  try {
    await getHome(); // Fetch home data from the composable
    if (home.value && home.value[0]?.ads) {
      slider.value = home.value[0].ads; // Set slider data from the home data
      loading.value = false;
    }
  } catch (error) {
    console.error("Error fetching home data:", error);
    loading.value = false;
  }
});

/* !** Watch **! */
watch(home, (newHomeValue) => {
  if (newHomeValue && newHomeValue[0]?.ads) {
    slider.value = newHomeValue[0].ads; // Update slider when home data changes
    loading.value = false;
  }
});
</script>
