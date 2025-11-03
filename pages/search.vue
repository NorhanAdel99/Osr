<template>
  <transition>
    <div>
      <ui_breadCrumb :main_page_route="$route.path">
        <template #main_page>
          {{ $t("pages.search") }}
        </template>
      </ui_breadCrumb>
      <ui_container>
        <ui_space>
          <div class="mb-4">
            <div class="contain_tabs justify-content-center">
              <div
                :class="['tab search', type == 'product' ? 'active' : '']"
                @click="(type = 'product'), (search = '')"
              >
                {{ $t("search.with_product_name") }}
              </div>
              <div
                :class="['tab search', type == 'store' ? 'active' : '']"
                @click="(type = 'store'), (search = '')"
              >
                {{ $t("search.with_provider_name") }}
              </div>
            </div>
          </div>
          <div class="mb-4">
            <div v-if="type == 'product'">
              <div class="contain_tabs justify-content-center mb-4">
                <div
                  :class="[
                    'tab search',
                    products_type == 'normal' ? 'active' : '',
                  ]"
                  @click="products_type = 'normal'"
                >
                  {{ $t("search.normal") }}
                </div>
                <div
                  :class="[
                    'tab search',
                    products_type == 'scheduled' ? 'active' : '',
                  ]"
                  @click="products_type = 'scheduled'"
                >
                  {{ $t("search.schedule") }}
                </div>
              </div>
              <div class="contain_search_filter_input mx-auto">
                <input
                  type="search"
                  class="serach_input filter_input"
                  v-model="search"
                  @input="get_data"
                  :placeholder="$t('search.search_with_product_name')"
                />

                <div class="icon_serach">
                  <img
                    src="@/assets/images/Magnifer.svg"
                    alt="search"
                    class="img_icon"
                  />
                </div>
              </div>
            </div>

            <div class="contain_search_filter_input mx-auto" v-else>
              <input
                type="search"
                class="serach_input filter_input"
                v-model="search"
                @input="get_data"
                :placeholder="$t('search.search_with_provider_name')"
              />

              <div class="icon_serach">
                <img
                  src="@/assets/images/Magnifer.svg"
                  alt="search"
                  class="img_icon"
                />
              </div>
            </div>
          </div>
          <!-- !** products **! -->
          <product_all
            :products="products"
            :loading="loading"
            @toggleFav="toggleFavautire"
            v-if="type == 'product'"
          />
          <!-- !** stores **! -->
          <provider_all :providers="stores" :loading="loading" search v-else />
          <!-- !** pagination **! -->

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
      </ui_container>
    </div>
  </transition>
</template>
<script setup>
// !** Data **! //
const axios = useApi();
const store = useAuthStore();
const { token } = storeToRefs(store);
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
// products - providers
const type = ref("product");
// scheduled - normal
const products_type = ref("normal");
const search = ref("");
const stores = ref([]);
const products = ref([]);
const loading = ref(false);
const gstore = useGlobalStore();
// pagination
const pagination = ref(null);
const currentPage = ref(1);
const totalPage = ref(null);
const pageLimit = ref(null);

// !** Methods **! //

const get_data = () => {
  const url = ref("");

  if (type.value === "store") {
    url.value = `/search-home?type=store&search=${search.value}&page=${currentPage.value}`;
  } else if (type.value === "product") {
    url.value = `/search-home?type=product&product_category=${products_type.value}&search=${search.value}&page=${currentPage.value}`;
  }

  if (url.value) {
    fetchData(url.value);
  }
};

const fetchData = (url) => {
  loading.value = true;
  stores.value = [];
  products.value = [];
  currentPage.value = 1;
  axios
    .get(url)
    .then((res) => {
      if (type.value === "store") {
        stores.value = res.data.data.stores;
        pagination.value = res.data.data.pagination;
        totalPage.value = pagination.value.total;
        pageLimit.value = pagination.value.per_page;
        products.value = [];
      } else if (type.value === "product") {
        products.value = res.data.data.products;
        pagination.value = res.data.data.pagination;
        totalPage.value = pagination.value.total;
        pageLimit.value = pagination.value.per_page;
        stores.value = [];
      }
    })
    .catch((err) => {
      console.error("Error fetching data:", err);
    })
    .finally(() => {
      loading.value = false;
    });
};
const toggleFavautire = () => {
  get_data();
};
/* !** pagination **! */
const onPaginated = async (event) => {
  currentPage.value = event.page + 1;
  await get_data();
};
//   !** Computed **!
let showPaginate = computed(() => {
  return totalPage.value > pageLimit.value;
});

// !** Mounted **! //
onMounted(() => {
  get_data();
  gstore.set_page_name("search");
});
// !** Watchers **! //

// Call get_data when 'type' changes
watch(type, (newType) => {
  if (newType) {
    get_data();
  }
});

// Call get_data when 'products_type' changes
watch(products_type, () => {
  get_data();
});

// Call get_data when 'search' changes
watch(search, () => {
  get_data();
});
</script>
