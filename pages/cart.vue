<template>
  <transition>
    <div>
      <ui_breadCrumb :main_page_route="$route.path">
        <template #main_page>
          {{ $t("pages.cart") }}
        </template>
      </ui_breadCrumb>
      <ui_container>
        <ui_space>
          <div class="row justify-content-center">
            <div class="col-md-10">
              <div v-if="loading">
                <orders_skelton v-for="i in 3" :key="i"></orders_skelton>
                <skeleton height="15rem" width="100%" class="mb-4"></skeleton>
                <skeleton height="12rem" width="100%" class="mb-4"></skeleton>
              </div>
              <div
                v-else-if="!loading && cart.products.length != 0"
                class="cart"
              >
                <div
                  class="flex_end mb-2 text-danger cursor-pointer font-bold"
                  @click="delete_method('all')"
                >
                  <img
                    src="@/assets/images/trash.svg"
                    alt="trash"
                    class="img_icon"
                    loading="lazy"
                  />
                  {{ $t("cart.remove_all") }}
                </div>
                <product-card
                  :address="{ Lat: Lat, Lng: Lng }"
                  :needs_delivery="type == 'delivery' ? true : false"
                  :events="cart.product_type == 'events' ? true : false"
                  :date="{ date: formattedDate, time: formattedTime }"
                  v-for="product in cart.products"
                  :key="product.id"
                  :product="product"
                  @updateCart="updateCart"
                  cart
                  @increaseQuantity="increaseQuantity"
                  @decreaseQuantity="decreaseQuantity"
                  @removeProduct="delete_method"
                  amount_controller_sm
                />
                <div class="gray mb-4">
                  {{ $t("cart.Minimum_purchase_order") }}: {{ cart.min_price }}
                  {{ $t("cart.cuurency") }}
                </div>
                <div class="main_card mb-4">
                  <div class="row">
                    <div class="col-lg-8 col-md-10">
                      <h6 class="mb-4 font-bold gray_2">
                        {{ $t("cart.select_deliver_way") }}
                      </h6>
                      <div class="contain_tabs mb-3 flex_between">
                        <div
                          :class="
                            type == 'delivery'
                              ? 'active tab lg w-50'
                              : 'tab lg w-50'
                          "
                          @click="type = 'delivery'"
                        >
                          {{ $t("orders.needs_delivery") }}
                        </div>
                        <div
                          :class="
                            type == 'not_delivery'
                              ? 'active tab lg w-50'
                              : 'tab lg w-50'
                          "
                          @click="type = 'not_delivery'"
                        >
                          {{ $t("cart.recieve_from_provider") }}
                        </div>
                      </div>

                      <div>
                        <div v-if="type == 'delivery'">
                          <div class="flex_between mb-4 flex-wrap">
                            <div
                              class="form-group position-relative cart_serach map_input"
                              data-bs-toggle="modal"
                              data-bs-target="#exampleModal2"
                              type="button"
                            >
                              <input
                                type="text"
                                class="w-100"
                                v-model="formatted_address"
                                name="map"
                                id="map"
                                :placeholder="$t('home.location')"
                              />
                              <label class="input_icon end" for="map">
                                <img
                                  src="@/assets/images/icons/pin-map.png"
                                  alt="location"
                                  class="img_icon"
                                />
                              </label>
                            </div>
                            <div
                              data-bs-toggle="modal"
                              data-bs-target="#exampleModal"
                              type="button"
                              class="main_color text-underline cursor-pointer font-bold text_underline"
                            >
                              {{ $t("cart.saved_addresses") }}
                            </div>
                          </div>
                        </div>
                        <div
                          class="d-flex gap-4 mb-4"
                          v-if="cart.product_type == 'events'"
                        >
                          <div class="w-50 position-relative">
                            <form_input
                              :placeholder="$t('cart.recieve_date')"
                              v-model="formattedDate"
                              @click="date_modal = true"
                            >
                            </form_input>
                            <div class="input_icon end">
                              <!-- <font-awesome-icon
                                :icon="['fas', 'calendar-days']"
                              /> -->
                              <img
                                src="../assets/images/icons/calendar.png"
                                alt=""
                                class="img_icon"
                              />
                            </div>
                          </div>
                          <div class="w-50 position-relative">
                            <form_input
                              v-model="formattedTime"
                              @click="time_modal = true"
                              hourFormat="24"
                              :placeholder="$t('cart.recieve_time')"
                              id="calendar-timeonly"
                            >
                            </form_input>
                            <div class="input_icon end">
                              <img
                                src="../assets/images/icons/clock.png"
                                alt=""
                                class="img_icon"
                              />
                            </div>
                          </div>
                        </div>
                        <form_input
                          id="notes"
                          v-model="notes"
                          mode="form-control textarea_sm"
                          name="notes"
                          :placeholder="$t('cart.notes')"
                          textarea
                          cols="10"
                        >
                        </form_input>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  class="transparent_card"
                  v-if="cart.product_type != 'today_dishes'"
                >
                  <span v-if="cart.prep_duration_text != ''">
                    {{ cart.prep_duration_text }}
                  </span>
                  <span v-else>
                    <span>{{ $t("cart.preparing_period") }}</span>
                    {{ cart.prep_duration }}
                  </span>
                </div>
                <div class="main_card mb-4">
                  <div v-if="financial_info_loading">
                    <div
                      class="flex_between mb-4 gap-3"
                      v-for="i in 5"
                      :key="i"
                    >
                      <skeleton
                        height="1.5rem"
                        width="7rem"
                        class=""
                      ></skeleton>
                      <skeleton
                        height="1.5rem"
                        width="7rem"
                        class=""
                      ></skeleton>
                    </div>
                  </div>
                  <div v-else>
                    <div class="flex_between mb-4">
                      <h6 class="font-bold">{{ $t("cart.order_total") }}</h6>
                      <h6 class="font-bold">{{ cart.financial_info.price }}</h6>
                    </div>

                    <div class="flex_between mb-4" v-if="type == 'delivery'">
                      <h6 class="font-bold">{{ $t("cart.delivery_price") }}</h6>
                      <h6 class="font-bold">
                        {{ cart.financial_info.delivery_price }}
                      </h6>
                    </div>
                    <div class="flex_between mb-4">
                      <h6 class="font-bold">{{ $t("cart.tax") }}</h6>
                      <h6 class="font-bold">
                        <!-- {{ cart.financial_info.added_value }} -->
                        %15
                      </h6>
                    </div>

                    <div class="flex_between mb-4">
                      <h6 class="font-bold">{{ $t("cart.discount_price") }}</h6>
                      <h6 class="font-bold">
                        {{ cart.financial_info.discount }}
                      </h6>
                    </div>
                    <div class="flex_between main_color">
                      <h6 class="font-bold">{{ $t("cart.total") }}</h6>
                      <h6 class="font-bold">
                        {{ cart.financial_info.total_price }}
                      </h6>
                    </div>
                  </div>
                </div>
                <ui_btn
                  mode="btn main_btn w-50 mx-auto mt-4 f-20"
                  @click="create_order"
                >
                  {{ $t("btn.certain") }}
                </ui_btn>
              </div>
              <div v-else>
                <shared_no_data>
                  {{ $t("cart.no_products") }}
                </shared_no_data>
              </div>
            </div>
          </div>
          <Dialog
            class="custom_modal_class"
            v-model:visible="date_modal"
            modal
            :style="{ width: '40rem' }"
            :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
          >
            <h6 class="font-bolder text-center mb-3">
              {{ $t("cart.select_date") }}
            </h6>

            <div class="flex_center">
              <Calendar v-model="date" inline dateFormat="dd/mm/yy" />
            </div>
            <div class="d-flex justify-content-center gap-2">
              <ui_btn mode="btn main_btn w-100" @click="date_modal = false">
                {{ $t("btn.certain") }}
              </ui_btn>
            </div>
          </Dialog>
          <Dialog
            class="custom_modal_class"
            v-model:visible="time_modal"
            modal
            :style="{ width: '30rem' }"
            :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
          >
            <h6 class="font-bolder text-center mb-3">
              {{ $t("cart.select_time") }}
            </h6>
            <div class="flex_center">
              <Calendar v-model="time" inline timeOnly />
            </div>
            <div class="d-flex justify-content-center gap-2">
              <ui_btn mode="btn main_btn w-100" @click="time_modal = false">
                {{ $t("btn.certain") }}
              </ui_btn>
            </div>
          </Dialog>
          <!-- Modal -->
          <div
            class="modal fade"
            id="exampleModal"
            tabindex="-1"
            aria-labelledby="exampleModalLabel"
            aria-hidden="true"
          >
            <div class="modal-dialog modal-dialog-centered modal-lg">
              <div class="modal-content">
                <div class="p-3 text-center">
                  <h5 class="modal-title" id="exampleModalLabel">
                    {{ $t("cart.saved_addresses") }}
                  </h5>
                </div>
                <div class="modal-body">
                  <div v-if="saved_addresses.length != 0">
                    <label
                      class="d-block mb-3"
                      v-for="address in saved_addresses"
                      :key="address.id"
                      :for="address.id"
                    >
                      <input
                        type="radio"
                        name="selected_address"
                        v-model="selectedAddressId"
                        class="pay_input"
                        hidden
                        :id="address.id"
                        :value="address.id"
                        @change="handleAddressChange(address)"
                      />
                      <div class="checkbox_shape flex_between">
                        <span>
                          {{ address.title }}
                        </span>
                        <font-awesome-icon
                          :icon="['far', 'circle-dot']"
                          class="main_color"
                        />
                      </div>
                    </label>
                  </div>
                  <shared_no_data v-else>
                    {{ $t("pages.no_saved_addresses") }}
                  </shared_no_data>
                  <ui_btn
                    mode="btn main_btn w-75 mx-auto mt-4 rounded-3 p-4"
                    type="button"
                    @click="getCurrentLocationAndClose"
                    data-bs-dismiss="modal"
                    >{{ $t("btn.certain") }}</ui_btn
                  >
                </div>
              </div>
            </div>
          </div>

          <ClientOnly>
            <div
              class="modal fade"
              id="exampleModal2"
              tabindex="-1"
              aria-labelledby="exampleModalLabel"
              aria-hidden="true"
            >
              <div class="modal-dialog modal-dialog-centered modal-lg">
                <div class="modal-content">
                  <div class="p-3 text-center">
                    <h5 class="modal-title" id="exampleModalLabel">
                      {{ $t("home.location_title") }}
                    </h5>
                  </div>
                  <div class="modal-body">
                    <GoogleMap
                      apiKey="AIzaSyAJg9pRuN1mg8JrxpLMaMf2Z1sRUIicc_Y"
                      language="ar"
                      :autocomplete="true"
                      @change-address="changeAddress"
                      height="360px"
                    />
                    <ui_btn
                      mode="btn main_btn w-75 mx-auto mt-4 rounded-3 p-4"
                      type="button"
                      @click="getCurrentLocationAndClose"
                      data-bs-dismiss="modal"
                      >{{ $t("btn.certain") }}</ui_btn
                    >
                  </div>
                </div>
              </div>
            </div>
          </ClientOnly>
        </ui_space>
      </ui_container>
    </div>
  </transition>
</template>
<script setup>
// !** imports  **!
import Calendar from "primevue/calendar";
const GoogleMap = defineAsyncComponent(() => import("vue-google-maps-ui"));
definePageMeta({
  ssr: "false",
});

// !** Data **!
const axios = useApi();
const store = useAuthStore();
const gstore = useGlobalStore();
const cart = ref([]);
const loading = ref(true);
const date = ref(null);
const time = ref(null);
const notes = ref("");
const saved_addresses = ref([]);
const saved_addresses_modal = ref(false);
const type = ref("delivery");
const date_modal = ref(false);
const time_modal = ref(false);
const { successToast, errorToast } = toastMsg();
const selectedAddressId = ref(null);
const selectedLat = ref(null);
const selectedLng = ref(null);
const financial_info_loading = ref(false);
const selectedAddress = ref(null);
const { mac_address } = storeToRefs(gstore);
const { token } = storeToRefs(store);
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
const locationName = ref("");
// map
const mapAddress = ref("");
const location = ref(null);
const Lat = ref(null);
const Lng = ref(null);
const formatted_address = ref("");
// !** Computed **!
const formattedDate = computed(() => {
  const parsedDate = new Date(date.value);
  const year = parsedDate.getFullYear();
  const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
  const day = String(parsedDate.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
});
// Format the time to "HH:mm"
const formattedTime = computed(() => {
  const parsedDate = new Date(time.value);
  const hours = String(parsedDate.getHours()).padStart(2, "0");
  const minutes = String(parsedDate.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
});
// !** MAP **!
// Function to update the address based on new data
const changeAddress = (evt) => {
  location.value = evt.address;
  Lat.value = evt.info.geometry.location.lat();
  Lng.value = evt.info.geometry.location.lng();
  formatted_address.value = evt.info.formatted_address;
};
// !** Methods **! //
// Get current location
// const getCurrentLocation = () => {
//   return new Promise((resolve, reject) => {
//     if (!navigator.geolocation) {
//       reject(new Error('Geolocation is not supported by this browser'));
//       return;
//     }

//     const options = {
//       enableHighAccuracy: true,
//       timeout: 10000,
//       maximumAge: 60000 // Cache for 1 minute
//     };

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         const { latitude, longitude } = position.coords;
//         Lat.value = latitude;
//         Lng.value = longitude;

//         // Store in global store
//         gstore.set_address(latitude, longitude);

//         // Also store in localStorage as backup
//         localStorage.setItem('user_lat', latitude);
//         localStorage.setItem('user_lng', longitude);

//         console.log('Current location obtained:', { latitude, longitude });
//         resolve({ latitude, longitude });
//       },
//       (error) => {
//         console.error('Error getting location:', error);

//         // Try to get from localStorage if available
//         const savedLat = localStorage.getItem('user_lat');
//         const savedLng = localStorage.getItem('user_lng');

//         if (savedLat && savedLng) {
//           Lat.value = parseFloat(savedLat);
//           Lng.value = parseFloat(savedLng);
//           gstore.set_address(parseFloat(savedLat), parseFloat(savedLng));
//           console.log('Using saved location:', { latitude: savedLat, longitude: savedLng });
//           resolve({ latitude: parseFloat(savedLat), longitude: parseFloat(savedLng) });
//         } else {
//           reject(error);
//         }
//       },
//       options
//     );
//   });
// };

// // Get current location and close modal
// const getCurrentLocationAndClose = async () => {
//   try {
//     await getCurrentLocation();
//     // Close the modal (Bootstrap modal)
//     const modal = document.querySelector('#exampleModal');
//     if (modal) {
//       const bootstrapModal = bootstrap.Modal.getInstance(modal);
//       if (bootstrapModal) {
//         bootstrapModal.hide();
//       }
//     }
//   } catch (error) {
//     console.error('Failed to get current location:', error);
//     errorToast('Could not get your current location. Please select manually.');
//   }
// };

const get_addresses = () => {
  axios.get("/address-book", config).then((res) => {
    if (res.data.key == "success") {
      saved_addresses.value = res.data.data.addresses;
    } else {
      console.log(res.data.msg);
    }
  });
};
const getCart = () => {
  axios
    .get(`/cart?mac_address=${mac_address.value}`, config)
    .then((res) => {
      if (res.data.key == "success") {
        cart.value = res.data.data;
      } else if (res.data.key == "fail") {
        errorToast(res.data.msg);
      }
    })
    .catch((err) => {
      console.log(err);
    })
    .finally(() => {
      loading.value = false;
    });
};
//
const decreaseQuantity = (product) => {
  if (product.qty > 1) {
    product.qty -= 1;
  }
};

// Increase quantity in the cart
const increaseQuantity = (product) => {
  if (product.qty !== undefined) {
    product.qty += 1;
  }
};
const updateCart = (data) => {
  cart.value.financial_info = data.financial_info;
};
// Update cart API request

// Remove product or all
const delete_method = (product) => {
  axios
    .post(
      "/delete-from-cart",
      {
        product_group_id: product == "all" ? "all" : product.group_id,
        mac_address: mac_address.value,
      },
      config
    )
    .then((res) => {
      if (res.data.key == "success") {
        successToast(res.data.msg);
        getCart();
      } else {
        errorToast(res.data.msg);
      }
    });
};
// Create Order
const create_order = () => {
  const fd = new FormData();
  fd.append("notes", notes.value);
  fd.append("mac_address", mac_address.value);
  if (type.value === "delivery") {
    fd.append("needs_delivery", 1);

    fd.append("deliver_long", Lng.value);
    fd.append("deliver_lat", Lat.value);
    fd.append("deliver_address", formatted_address.value);
  } else {
    fd.append("needs_delivery", 0);
  }
  if (cart.value.product_type == "events") {
    fd.append("deliver_time", formattedTime.value);
    fd.append("deliver_date", formattedDate.value);
  }
  fd.append("prep_duration", cart.value.prep_duration);

  axios
    .post("/create-order", fd, {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    })
    .then((res) => {
      if (res.data.key === "success") {
        successToast(res.data.msg);
        navigateTo("/orders/" + res.data.data.order_id);
      } else {
        errorToast(res.data.msg);
      }
    })
    .catch((err) => {
      console.error("Error creating order:", err);
      errorToast("Failed to create order.");
    });
};
const isValidForm = computed(() => {
  if (type.value === "delivery" && cart.value.product_type == "events") {
    return (
      Lat.value !== null &&
      Lng.value !== null &&
      formattedDate.value.trim() !== "" &&
      formattedTime.value.trim() !== "" &&
      notes.value.trim() !== ""
    );
  } else if (
    type.value === "delivery" &&
    cart.value.product_type !== "events"
  ) {
    return (
      selectedLat.value !== null &&
      selectedLng.value !== null &&
      notes.value.trim() !== ""
    );
  } else {
    return notes.value.trim() !== "";
  }
});

// Method to handle the address change
const handleAddressChange = (address) => {
  // Capture latitude and longitude
  selectedLat.value = address.lat;
  selectedLng.value = address.long;
  selectedAddress.value = address.title;
};
const order_enquiry = () => {
  financial_info_loading.value = true;
  const fd = new FormData();

  // Append common fields
  fd.append("notes", notes.value);
  fd.append("mac_address", mac_address.value.toString());

  // Check if product type is "events" and append date and time
  if (cart.value.product_type == "events") {
    fd.append("deliver_date", formattedTime.value);
    fd.append("deliver_time", formattedDate.value);
  }

  // Handle delivery-specific fields
  // if (type.value === "delivery") {
  //   fd.append("needs_delivery", 1);
  //   fd.append("deliver_long", Lng.value || null);
  //   fd.append("deliver_lat",  Lat.value || null);
  // } else {
  //   fd.append("needs_delivery", 0);
  // }

  // Send the form data via Axios
  axios
    .post("/order-enquiry", fd, config)
    .then((res) => {
      if (res.data.key === "success") {
        if (!cart.value.financial_info) {
          cart.value.financial_info = {};
        }
        cart.value.financial_info.price = res.data.data.price;
        cart.value.financial_info.added_value = res.data.data.added_value;
        cart.value.financial_info.discount = res.data.data.discount;
        cart.value.financial_info.total_price = res.data.data.total_price;
        cart.value.financial_info.delivery_price = res.data.data.delivery_price;
      } else {
        errorToast(res.data.msg);
      }
    })
    .catch((err) => {
      console.error("Error creating order:", err);
    })
    .finally(() => {
      financial_info_loading.value = false;
    });
};

// Watch the validity of the form

watch(
  isValidForm,
  (newVal) => {
    if (newVal) {
      order_enquiry();
    }
    if (isValidForm) {
      order_enquiry();
    }
  },
  { immediate: true }
);

watch(type, (newValue) => {
  if (newValue === "delivery") {
    const element = document.querySelector("#map");
    if (element) {
      console.log("Element found:", element);
    }
  }
});

watch(
  [notes, date, time, Lat, Lng, selectedLat, selectedLng, type],
  (newValue) => {
    if (cart.value && cart.value.financial_info && isValidForm.value) {
      order_enquiry();
    }
  },
  { deep: true, immediate: true }
);

// !** Mounted **!
onMounted(async () => {
  get_addresses();

  getCart();
});
</script>

<style>
.p-calendar {
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
  border-radius: 10px;
  margin-bottom: 20px;
}
.p-datepicker table td.p-datepicker-today > span {
  background: #f9b03360 !important;
}
.p-datepicker table td.p-datepicker-today > span,
.p-datepicker table td > span.p-highlight,
.p-datepicker:not(.p-disabled)
  table
  td
  span:not(.p-highlight):not(.p-disabled):hover {
  background: #f9b233;
  color: white;
  border-color: transparent;
  border-radius: 5px;
}
.p-timepicker {
  gap: 30px;
}
.transparent_card {
  background: #f9b03327 !important;
  color: #f9b233;
  font-weight: bold;
  text-align: center;
  font-size: 16px;
  padding: 18.1px;
  width: 42.5%;
  border-radius: 10px;
  margin: 30px 0;
  height: 60px;
}
</style>
