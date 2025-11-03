<template>
  <transition>
    <main>
      <ui_breadCrumb :main_page_route="$route.path" filter_provider>
        <template #main_page>
          {{ $t("pages.providers") }}
        </template>
      </ui_breadCrumb>
      <home_slider
        :slider="slider"
        :numVisible="1"
        :numScroll="1"
        :loading="loading"
        class="mb-5"

      />

      <ui_space>
        <ui_container>
          <!-- !** stores **! -->
          <provider_all
            :providers="stores"
            :loading="loading_providers"
            :category_id="route.params.id"
          />
        </ui_container>
        <div class="mt-4" v-if="showPaginate">
          <Paginator
            :rows="pagination?.per_page"
            @page="onPaginated"
            :totalRecords="pagination?.total"
            dir="ltr"
          >
          </Paginator>
        </div>
      </ui_space>
    </main>
  </transition>
</template>
<script setup>
// !** imports **! //
import { useHome } from "@/composables/useHome";

/* !** Data **! */
const { home, home_loading, getHome } = useHome();
const loading = ref(true); // Local loading state for component

import Paginator from "primevue/paginator";
/* !** Data **! */
const axios = useApi();
const gstore = useGlobalStore();

const slider = ref([]);

const loading_providers = ref(true);
const stores = ref([]);
const { type } = storeToRefs(gstore);
const { search } = storeToRefs(gstore);
const route = useRoute();
// pagination
const pagination = ref(null);
const currentPage = ref(1);
const totalPage = ref(null);
const pageLimit = ref(null);
const { lat, lng } = storeToRefs(gstore);

//  !** Methods **! //
const get_stores = () => {
  loading_providers.value = true;
  axios
    .get(
      `/category-stores?category_id=${route.params.id}&search=${search.value}&filter=${type.value}&lat=${lat.value}&long=${lng.value}&page=${currentPage.value}`
    )
    .then((response) => {
      if (response.data.key == "success") {
        stores.value = response.data.data.stores;
        pagination.value = response.data.data.pagination;
        totalPage.value = pagination.value.total;
        pageLimit.value = pagination.value.per_page;
      } else {
        return;
      }
    })

    .finally(() => {
      loading_providers.value = false;
    });
};
// pagination
const onPaginated = async (event) => {
  currentPage.value = event.page + 1;
  await get_stores();
};
//   !** Computed **!
let showPaginate = computed(() => {
  return totalPage.value > pageLimit.value;
});

/* !** Mounted **! */
onBeforeMount(async () => {
  try {
    await getHome(); // Fetch home data from the composable
    if (home.value && home.value[0]?.ads) {
      slider.value = home.value[0].ads;
      loading.value = false;
    }
  } catch (error) {
    loading.value = false;
  }

  get_stores();
});
onMounted(() => {
  search.value = "";
  gstore.set_category_id(route.params.id);
  gstore.set_page_name("provider_details");
});
watch(type, (newType) => {
  if (newType) {
    type.value = newType;
    get_stores();
  }
});
watch(search, (newValue) => {
  if (newValue) {
    search.value = newValue;
    get_stores();
  }
} , {deep: true});
/* !** Watch **! */
watch(home, (newHomeValue) => {
  // If the new home data is available, set loading to false
  if (newHomeValue) {
    loading.value = false;
    home.value = newHomeValue;
    slider.value = home.value[0]?.ads;
    loading.value = false;
  }
});
</script>
