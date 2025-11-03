<template>
  <transition>
    <main>
      <ui_breadCrumb
        :main_page_route="`/providers/${category_id}`"
        :sub_page_route="$route.path"
      >
        <template #main_page>
          {{ $t("pages.providers") }}
        </template>
        <template #sub_page v-if="provider">
          {{ provider.name }}
        </template>
      </ui_breadCrumb>

      <ui_space>
        <ui_container>
          <div v-if="!no_data">
            <provider_skelton :provider_details="true" v-if="loading" />
            <provider_card :provider="provider" provider_details v-else />

            <shared_tabs_skelton v-if="category_loading" />

            <div v-else class="d-block w-100">
              <div
                class="d-flex align-items-start justify-content-between flex-wrap"
              >
                <div>
                  <shared_tabs
                    :tabs_data="product_categories"
                    type="products"
                    class="mb-3"
                  />
                </div>
                <div class="position-relative  mx-xs-auto mb-3">
                  <input
                    type="search"
                    class="serach_input sm"
                    v-model="search"
                    @input="get_store"
                    :placeholder="$t('search.search_with_product_name')"
                  />
                  <div class="icon_serach">
                                     <img src="@/assets/images/Magnifer.svg" alt="search" class="img_icon "/>

                  </div>
                </div>
              </div>
            </div>

            <shared_tabs_skelton v-if="menu_loading" sm />
            <shared_tabs v-else :tabs_data="menu" type="menu" class="mb-6" />
            <product_all :products="products" :loading="product_loading" />
            <div
              class="btn main_btn w-50 mx-auto justify-content-between px-3"
              @click="navigateTo('/cart')"
              v-if="total != null"
            >
              <span>
                {{ $t("cart.show") }}
              </span>
              <span>
                {{ total }}
              </span>
            </div>
            <div class="mt-4" v-if="showPaginate">
              <Paginator
                :rows="pagination?.per_page"
                @page="onPaginated"
                :totalRecords="pagination?.total"
                dir="ltr"
              >
              </Paginator>
            </div>
          </div>
          <div v-else>
            <shared_no_data>
              {{ $t("provider.no_provider") }}
            </shared_no_data>
          </div>
        </ui_container>
      </ui_space>
    </main>
  </transition>
</template>
<script setup>
/* !** Data **! */
const axios = useApi();
const gstore = useGlobalStore();
const store = useAuthStore();
const { token } = storeToRefs(store);
const { product_categories } = storeToRefs(gstore);
const { product_category_id } = storeToRefs(gstore);
const { category_id } = storeToRefs(gstore);
const { menu_id } = storeToRefs(gstore);
const { mac_address } = storeToRefs(gstore);
const category_loading = ref(true);
const loading = ref(true);
const menu_loading = ref(true);
const product_loading = ref(true);
const provider = ref(null);
const products = ref([]);
const search = ref("");
const menu = ref([]);
const route = useRoute();
const { total, lat, lng } = storeToRefs(gstore);

// pagination
const pagination = ref(null);
const currentPage = ref(1);
const totalPage = ref(null);
const pageLimit = ref(null);
const url = ref(
  `/single-store?store_id=${route.params.id}&category_id=${category_id.value}&mac_address=${mac_address.value}&search=${search.value}&lat=${lat.value}&long=${lng.value}&page=${currentPage.value}`
);
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
const { t } = useI18n();
const { successToast, errorToast } = toastMsg();
const no_data = computed(() => {
  return !provider.value && !loading.value;
});

//// Methods ////
const buildStoreUrl = () => {

  let baseUrl = `/single-store?store_id=${route.params.id}&mac_address=${mac_address.value}&search=${search.value}&lat=${lat.value}&long=${lng.value}&page=${currentPage.value}`;
  if(category_id.value != null){
    baseUrl += `&category_id=${category_id.value}`;
  }
  if (product_category_id.value && product_category_id.value !== "all") {
    baseUrl += `&product_category_id=${product_category_id.value}`;
  }

  if (menu_id.value && menu_id.value !== "all") {
    baseUrl += `&menu_id=${menu_id.value}`;
  }


  return baseUrl;
};
watch(
  search,
  debounce((newValue) => {
    url.value = buildStoreUrl();
    get_store();
  }, 500)
);

watch(menu_id, () => {
  if (menu_id.value) {
    url.value = buildStoreUrl();
    get_store();
  }
  menu_loading.value = false;
});

watch(product_category_id, () => {
  menu_loading.value = true;
  url.value = buildStoreUrl();
  get_store();
});

watch(product_categories, (newVal) => {
  //add anew data to home
  if (product_categories.value) {
    product_categories.value = newVal;
    category_loading.value = false;
  }
});

//   !** Methods **!
const get_store = async () => {
  product_loading.value = true;
  try {
    const response = await axios.get(url.value);
    if (response.data.key == "success") {
      provider.value = response.data.data.store;
      menu.value = response.data.data.store.menu;
      if (menu.value.length > 0 && menu_id.value == null) {
        gstore.set_menu_id(response.data.data.store.menu[0].id);
      }
      products.value = response.data.data.products;
      pagination.value = response.data.data.pagination;
      totalPage.value = pagination.value.total;
      pageLimit.value = pagination.value.per_page;
      loading.value = false;
    } else if (response.data.key == "fail") {
      errorToast(response.data.msg);
    }
  } catch (error) {
    console.error(error);
  } finally {
    loading.value = false;
    product_loading.value = false;
    category_loading.value = false;
    menu_loading.value = false;
  }
};
/* !** pagination **! */
const onPaginated = async (event) => {
  currentPage.value = event.page + 1;
  await get_store();
};
//   !** Computed **!
let showPaginate = computed(() => {
  return totalPage.value > pageLimit.value;
});

function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}
/* !** Mounted **! */
onBeforeMount(() => {
  if (product_categories.value.length == 0) {
    gstore.get_product_categories();
    category_loading.value = false;
  } else {
    category_loading.value = false;
  }
  get_store();
});

onMounted(() => {
  gstore.set_provider_id(route.params.id);

  if (!category_id.value && gstore.page_name !== "home" && gstore.page_name !== "search") {
    errorToast(t("provider.category_not_found"));
    setTimeout(() => {
      navigateTo("/");
    }, 1000);
  } else {
    return;
  }
});
onUnmounted(() => {
  gstore.set_total(null);
  gstore.set_provider_id(null);
  gstore.set_category_id(null);
   gstore.set_page_name("provider_details");

});
</script>
