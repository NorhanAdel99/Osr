<template>
  <transition>
    <div>
      <ui_breadCrumb :main_page_route="$route.path">
        <template #main_page>
          {{ $t("pages.offers") }}
        </template>
      </ui_breadCrumb>
      <ui_space>
        <ui_container>
          <shared_tabs_skelton v-if="category_loading" />
          <shared_tabs v-else :tabs_data="product_categories" type="products" />
          <product_all :products="products" :loading="product_loading" />
        </ui_container>
      </ui_space>
    </div>
  </transition>
</template>

<script setup>
// !** Data **! //
const category_loading = ref(true);
const gstore = useGlobalStore();
const { product_categories } = storeToRefs(gstore);
const  product_loading  = ref(true);
const products = ref([]);
const { product_category_id }  = storeToRefs(gstore);
const axios = useApi();
// !** Methods **!//
const get_products = () => {
  product_loading.value = true;
  products.value = [];
  axios
 .get(`/offers?product_category_id=${product_category_id.value}`)
    .then((res) => {
      if (res.data.key == "success") {
        product_loading.value = false;
        products.value = res.data.data.products;
      } else {
        console.log(res.data.msg);
      }
    });
}

const toggleFavautire = () => {
  get_products();
};

// !** Mounted **!//
onBeforeMount(async () => {
  if (product_categories.value.length == 0) {
    await gstore.get_product_categories();
    get_products();
    category_loading.value = false;
  }else{
    get_products();
    category_loading.value = false;
  }
  
});
onMounted(() => {
  gstore.set_page_name("offers");
  
})

// !** Watch **!//
watch(product_categories, (newVal) => {
  //add anew data to home
  if (product_categories.value) {
    product_categories.value = newVal;
    category_loading.value = false;
  }
});
watch(product_category_id, (new_id) => {
  //add anew data to home
  if (new_id) {
    product_category_id.value = new_id;
    get_products();
    product_loading.value = false;
  }
});
</script>
