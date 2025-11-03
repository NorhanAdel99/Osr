<template>
  <transition>
    <div>
      <ui_breadCrumb
        :main_page_route="
          page_name !== ''
            ? page_name === 'provider_details'
              ? provider_details_route
              : `/${page_name}`
            : $route.path
        "
        :sub_page_route="page_name !== '' ? $route.path : ''"
      >
        <template #main_page>
          <span v-if="page_name != ''">
            {{ $t(`pages.${page_name}`) }}
          </span>
          <span v-else>
            {{ $t("pages.product_details") }}
          </span>
        </template>
        <template #sub_page v-if="page_name != ''">
          {{ $t("pages.product_details") }}
        </template>
      </ui_breadCrumb>
      <ui_container>
        <ui_space>
          <div class="row">
            <div class="col-md-6">
              <Product_galleria
                :images="product?.images"
                :product_fav="product.is_fav"
                :loading="loading"
                @toggleFav="toggleFav"
                :product_loading="product_loading"
              />
            </div>
            <div class="col-md-6">
              <div v-if="loading">
                <!-- Skeleton for product details -->
                <div class="flex_between">
                  <skeleton
                    height="1.5rem"
                    width="10rem"
                    class="mb-4"
                  ></skeleton>
                  <skeleton
                    height="1.5rem"
                    width="10rem"
                    class="mb-4"
                  ></skeleton>
                </div>
                <div class="mb-4">
                  <skeleton height="1rem" width="100%" class="mb-2"></skeleton>
                </div>
                <skeleton height="1.5rem" width="10rem" class="mb-4"></skeleton>
                <skeleton height="2.5rem" width="8rem" class="mb-4"></skeleton>
                <skeleton height="1rem" width="8rem" class="mb-4"></skeleton>
                <skeleton height="1rem" width="8rem" class="mb-4"></skeleton>
                <div class="flex_start gap-3" v-for="i in 2" :key="i">
                  <skeleton
                    height="1.5rem"
                    width="3rem"
                    class="mb-4"
                    v-for="i in 4"
                    :key="i"
                  ></skeleton>
                </div>

                <div class="flex_between w-50" v-for="i in 2" :key="i">
                  <skeleton
                    height="1.5rem"
                    width="5rem"
                    class="mb-4"
                  ></skeleton>
                  <div class="flex_start gap-2">
                    <skeleton
                      height="1.5rem"
                      width="5rem"
                      class="mb-4"
                    ></skeleton>
                    <skeleton
                      height="1.5rem"
                      width="1.5rem"
                      class="mb-4"
                    ></skeleton>
                  </div>
                </div>
                <skeleton
                  height="2rem"
                  width="50%"
                  class="rounded-4 mb-4"
                ></skeleton>
              </div>
              <div v-else class="mt-5">
                <div class="flex_between mb-4">
                  <h5 class="product_title">
                    {{ product.name }}
                  </h5>
                  <p
                    v-html="product.display_price"
                    class="contain_price text-nowrap"
                  ></p>
                </div>
                <p class="product_details mb-4">
                  {{ product.desc }}
                </p>
                <h6
                  class="d-flex gap-1 align-items-center mb-4 contain_product_title"
                >
                  <span class="gray_2">{{ product.category_name }}</span>
                  <span class="gray_2">></span>
                  <span class="main_color">{{ product.product_category }}</span>
                </h6>
                <div class="amount_controller mb-4">
                  <div @click="increaseQuantity" class="cursor-pointer">
                    <font-awesome-icon :icon="['fas', 'plus']" />
                  </div>
                  <!-- <div>{{ product.group.qty }}</div> -->
                  <div>{{ product_qty }}</div>

                  <div
                    @click="decreaseQuantity"
                    :class="
                      product.quantity <= 1
                        ? 'decrease disabled'
                        : 'cursor-pointer'
                    "
                  >
                    <font-awesome-icon :icon="['fas', 'minus']" />
                  </div>
                </div>
                <div v-for="feature in product.features" :key="feature.id">
                  <div class="mb-4">
                    <h5 class="mb-3 font-bold">{{ feature.name }}</h5>
                    <div
                      class="flex_start gap-2 flex-wrap align-items-center mb-4"
                    >
                      <label
                        v-for="properity in feature.properities"
                        :key="properity.id"
                        class="d-flex gap-2 align-items-center"
                      >
                        <input
                          type="radio"
                          :id="properity.id"
                          :name="feature.id + 1"
                          :value="properity.id"
                          v-model="selectedProperties[feature.id]"
                          hidden
                          class="feature_input"
                          @change="onFeatureSelect"
                        />
                        <span class="feature">
                          {{ properity.name }}
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
                <div
                  class="w-50 mb-4"
                  v-if="product.product_additives.length > 0"
                >
                  <h5 class="mb-3 font-bold">{{ $t("product.additions") }}</h5>
                  <label
                    v-for="addition in product.product_additives"
                    :key="addition.id"
                    :for="addition.id"
                    class="flex_between mb-3"
                  >
                    <span>
                      {{ addition.name }}
                    </span>
                    <div class="d-flex align-items-center gap-2">
                      <span class="gray">
                        {{ addition.price }}
                      </span>
                      <span>
                        {{ $t("wallet.currency") }}
                      </span>
                      <div>
                        <input
                          type="checkbox"
                          hidden
                          :id="addition.id"
                          class="addition_input"
                          @change="toggleAddition(addition.id)"
                        />
                        <label :for="addition.id" class="check_addition">
                          <font-awesome-icon :icon="['fas', 'check']" />
                        </label>
                      </div>
                    </div>
                  </label>
                </div>
                <ui_btn mode="btn main_btn w-75 py-3 h-100" @click="addToCart">
                  {{ $t("btn.add_to_cart") }}</ui_btn
                >
              </div>
            </div>
          </div>
        </ui_space>
      </ui_container>
    </div>
  </transition>
</template>
<script setup>
const axios = useApi();
const product = ref({});
const { successToast, errorToast } = toastMsg();
const selectedAdditions = ref([]);
const store = useAuthStore();
const { token } = storeToRefs(store);
const loading = ref(true);
const product_qty = ref(1);
const gstore = useGlobalStore();
const { page_name } = storeToRefs(gstore);
const product_loading = ref(false);
const route = useRoute();
const { store_id } = storeToRefs(gstore);
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
const { t } = useI18n({ useScope: "global" });
const group_id = ref();
const { mac_address } = storeToRefs(gstore);
const provider_details_route = ref(null);
// Capture selected property per feature by feature ID
const selectedProperties = reactive({});

const onFeatureSelect = () => {
  const selectedIds = Object.values(selectedProperties); // [1, 2, 3]
  console.log(selectedIds);

  const query = `/select-group?product_id=${
    product.value.id
  }&properities=[${selectedIds.join(",")}]`;

  axios
    .get(query)
    .then((response) => {
      if (response.data.key == "success") {
        product.value.display_price = response.data.data.group.display_price;
      
        group_id.value = response.data.data.group.id;
      } else {
        errorToast(response.data.msg);
      }
    })
    .catch((error) => {
      console.error("Error fetching group:", error);
    });
};
const toggleAddition = (additionId) => {
  const addition = product.value.product_additives.find(
    (item) => item.id === additionId
  );

  if (!addition) return;

  const index = selectedAdditions.value.findIndex(
    (item) => item.id === additionId
  );

  if (index === -1) {
    // If not already selected, add it
    selectedAdditions.value.push({
      id: addition.id,
      price: addition.price,
    });
  } else {
    // If already selected, remove it
    selectedAdditions.value.splice(index, 1);
  }
};

const get_produtc_details = async () => {
  await axios
    .get(`/single-product?product_id=${route.params.id}`)
    .then((res) => {
      if (res.data.key == "success") {
        product.value = res.data.data.product;
        gstore.set_product_category_id(product.value.product_category_id);
        gstore.set_category_id(product.value.category_id);
      } else if (res.data.key == "fail") {
        errorToast(res.data.msg);
        setTimeout(() => {
          navigateTo("/");
        }, 1000);
      }
    })
    .finally(() => {
      loading.value = false;
    });
};
// Handle quantity increase
const increaseQuantity = () => {
  if (product_qty.value !== undefined) {
    // product.value.group.qty += 1;
    product_qty.value += 1;
    product.value.group.qty = product_qty.value;
  }
};

// Handle quantity decrease
const decreaseQuantity = () => {
  if (product_qty.value > 1) {
    product_qty.value -= 1;
    product.value.group.qty = product_qty.value;
  }
};
// !** handleToggleFav **!
const toggleFav = () => {
  product_loading.value = true;
  axios
    .post(`/profile/toggle-fav`, { product_id: product.value.id }, config)
    .then((res) => {
      if (res.data.key === "success") {
        successToast(res.data.msg);
        product.is_fav = res.data.data.is_fav;
      } else if (res.data.key === "unauthenticated") {
        errorToast(res.data.msg);
      } else {
        errorToast(res.data.msg);
      }
    })
    .finally(() => {
      product_loading.value = false;
    });
};
// add to cart
const addToCart = () => {
  if (product.value.type === "multiple") {
    const requiredFeatureCount = product.value.features.length;
    const selectedCount = Object.keys(selectedProperties).length;
    if (selectedCount < requiredFeatureCount) {
      errorToast(t("product.select_product_feature"));
      return;
    }
  }
  if (product.value.type === "multiple" && product.value.features.length > 1) {
  } else if (
    product.value.type === "simple" ||
    (product.value.type === "multiple" && product.value.features.length == 0)
  ) {
    group_id.value = product.value.group.id;
  }
  const payload = {
    mac_address: mac_address.value,
    product_group_id: group_id.value,
    qty: product_qty.value,
    additives: JSON.stringify(selectedAdditions.value.map((item) => ({
      "id": item.id.toString(),
      "price": item.price.toString(),
    })))
  };
  if (product.value.quantity !== undefined) {
    axios.post("/add-to-cart", payload, config).then((res) => {
      if (res.data.key == "success") {
        successToast(res.data.msg);
        setTimeout(() => {
          gstore.set_total(res.data.data.total_price);
          navigateTo(`/providers/provider/${store_id.value}`);
        }, 1000);
      } else if (res.data.key == "fail") {
        errorToast(res.data.msg);
      }
    });
  } else {
    errorToast("يرجى اختيار الكمية");
  }
};
// !** mounted **! //
onMounted(async () => {
  await get_produtc_details();
  if (page_name.value == "provider_details") {
    provider_details_route.value = `/providers/provider/${gstore.provider_id}`;
  }
});

// Watch route changes to capture the previous route
watch(page_name, (newVal) => {
  //add anew data to home
  if (newVal) {
    page_name.value = newVal;
  }
});
</script>
<style lang="scss">
.w-fitContent {
  width: fit-content;
}

.feature {
  background-color: #fff;
  border: 1px solid #ebeaea;
  padding: 5px 10px;
  border-radius: 5px;
}
.feature_input:checked + span {
  background-color: #f9b03327;
  border-color: #f9b233;
  color: #f9b233;
  padding: 5px 10px;
  border-radius: 5px;
}
.check_addition {
  width: 20px;
  height: 20px;
  border-radius: 3px;
  border: 1px solid #ebeaea;
  color: #f9b233;

  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  svg {
    display: none !important;
  }
}
.addition_input:checked + .check_addition {
  border-color: #f9b233;
  svg {
    display: block !important;
  }
}
div::selection {
  background: unset;
}
</style>
