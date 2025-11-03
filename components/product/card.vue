<template>
  <transition>
    <div
      @click="got_to_product_details(product)"
      :class="
        cart
          ? 'product_card p-3 mb-4 d-flex  justify-content-between gap-4  '
          : 'product_card  p-3 mb-4'
      "
    >
      <div
        v-if="!cart"
        class="contain_fav"
        @click="handleToggleFav(product, $event)"
      >
        <span
          class="spinner-border spinner-border-sm m-0"
          v-if="loading[product.id]"
          role="status"
          aria-hidden="true"
        ></span>
        <img
          src="../../assets/images/Heart Angle.png"
          alt=""
          v-if="!product.is_fav && !loading[product.id]"
        />
        <img
          src="../../assets/images/fav.svg"
          alt=""
          v-if="product.is_fav && !loading[product.id]"
        />
      </div>
      <div :class="cart ? 'd-flex gap-4 align-items-center flex-wrap' : ''">
        <img
          :src="product.image"
          :alt="product.name"
          :class="cart ? 'product_card_img sm' : 'product_card_img'"
          loading="lazy"
          :title="product.name"
        />
        <div class="py-3">
          <h5 :class="['mb-3 pro_title', cart ? 'lg' : '']">
            {{ product.name }}
          </h5>
          <p class="mb-3 one_line" v-if="!cart">
            {{ product.desc }}
          </p>

          <div
            v-if="!cart"
            v-html="product.display_price"
            class="d-flex gap-2 align-items-center price"
          ></div>
          <div class="mb-3 product_price_cart main_color" v-if="cart">
            <span> {{ product.price }} </span>
            <span class="ms-2"> {{ product.currency }}</span>
          </div>
          <div v-if="cart" class="d-flex gap-4 align-items-center">
            <div
              :class="[
                amount_controller_sm
                  ? 'amount_controller sm'
                  : 'amount_controller',
              ]"
            >
              <div @click="increaseQuantity(product)" class="cursor-pointer">
                <font-awesome-icon :icon="['fas', 'plus']" />
              </div>
              <div>{{ product.qty }}</div>
              <div
                @click="decreaseQuantity(product)"
                :class="
                  product.qty <= 1 ? 'decrease disabled' : 'cursor-pointer'
                "
              >
                <font-awesome-icon :icon="['fas', 'minus']" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <img
        v-if="cart"
        src="../../assets/images/trash.svg"
        alt=""
        @click="removeProduct(product)"
        class="img_icon lg"
      />
    </div>
  </transition>
</template>
<script setup>
const props = defineProps({
  product: {
    type: Object,
    default: {},
  },
  cart: {
    type: Boolean,
    default: false,
  },
  amount_controller_sm: {
    type: Boolean,
    default: false,
  },
  address: {
    type: Object,
    default: "",
  },
  needs_delivery: {
    type: Boolean,
    default: false,
  },
  events: {
    type: Boolean,
    default: false,
  },
  date: {
    type: Object,
    default: "",
  },
});
// Define the emit function
const gstore = useGlobalStore();
const loading = ref({});
const store = useAuthStore();
const axios = useApi();

const { successToast, errorToast } = toastMsg();
const update = ref(false);
const { mac_address } = storeToRefs(gstore);
const { token } = storeToRefs(store);
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
// !** emits **!
const emit = defineEmits([
  "decreaseQuantity",
  "increaseQuantity",
  "updateCart",
  "removeProduct",
  "toggleFav",
]);

// !** Methods **! //
// Method to trigger the event
const handleToggleFav = (product, event) => {
  event.stopPropagation();
  loading.value[product.id] = true;
  axios
    .post(`/profile/toggle-fav`, { product_id: product.id }, config)
    .then((res) => {
      if (res.data.key === "success") {
        emit("toggleFav", product.id);
        product.is_fav = res.data.data.is_fav;
        successToast(res.data.msg);
      } else if (res.data.key === "unauthenticated") {
        errorToast(res.data.msg);
      } else {
        errorToast(res.data.msg);
      }
    })
    .finally(() => {
      loading.value[product.id] = false;
    });
};
// Method to got to product details
const got_to_product_details = (product) => {
  gstore.set_store_id(product.store_id);

  if (!props.cart) {
    navigateTo(`/product/${product.id}`);
  } else {
    return;
  }
};
// !** Method to increase quantity **!
const increaseQuantity = (product) => {
  emit("increaseQuantity", product); // Emit event to parent
  update.value = true;
};

// !** Method to decrease quantity **!
const decreaseQuantity = (product) => {
  if (product.qty != 0) {
    emit("decreaseQuantity", product);
    update.value = true;
  }
};

// !** Method to update cart **!
const updateCart = (product) => {
  const fd = new FormData();

  if (props.needs_delivery) {
    fd.append("needs_delivery", "1");
    fd.append("deliver_long", props.address.Lng);
    fd.append("deliver_lat", props.address.Lat);
  } else {
    fd.append("needs_delivery", "0");
  }
  if (props.events) {
    fd.append("deliver_date", props.date.date);
    fd.append("deliver_time", props.date.time);
  }

  fd.append("product_group_id", product.group_id);
  fd.append("qty", product.qty);
  fd.append("mac_address", mac_address.value);

  axios
    .post("/update-cart", fd, config)
    .then((res) => {
      if (res.data.key === "success") {
        successToast(res.data.msg);
        emit("updateCart", res.data.data);

        if (props.cart) {
          props.product.price = res.data.data.products[0].price;
        }
      } else {
        errorToast(res.data.msg); // Show error message
      }
    })
    .catch((err) => {
      console.error("Error updating cart:", err);
      errorToast("Failed to update the cart.");
    });
};

// !** Method to remove from cart **!

const removeProduct = (product) => {
  emit("removeProduct", product);
};
watch(
  () => props.product.qty,
  (newQty, oldQty) => {
    if (newQty !== oldQty) {
      updateCart(props.product);
    }
  }
);
onMounted(() => {
  console.log(props.address.Lng, props.needs_delivery);
});
</script>
