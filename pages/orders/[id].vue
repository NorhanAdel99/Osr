<template>
  <transition>
    <div>
      <ui_breadCrumb
        :sub_page_route="$route.path"
        main_page_route="/orders"
        :report="order?.status == 'prepared'"
      >
        <template #sub_page>
          {{ $t("pages.order_details") }}
        </template>
        <template #main_page>
          {{ $t("pages.orders") }}
        </template>
      </ui_breadCrumb>

      <ui_container>
        <ui_space>
          <div class="row justify-content-center">
            <div class="col-md-10">
              <!-- loading -->
              <div v-if="loading">
                <orders_skelton v-for="i in 3" :key="i"></orders_skelton>
                <skeleton height="15rem" width="100%" class="mb-4"></skeleton>
                <skeleton height="12rem" width="100%" class="mb-4"></skeleton>
              </div>
              <!-- data -->
              <div v-else>
                <orders_steps
                  :order="order"
                  v-if="
                    order.status != 'pending' &&
                    order.status != 'closed' &&
                    order.status != 'accepted' &&
                    order.status != 'paid' &&
                    order.status != 'store_accepted' &&
                    order.status != 'no_answer_from_delegates'
                  "
                ></orders_steps>
                <orders_card :order="order" :details="true"></orders_card>
                <div class="main_card p-0 mb-3">
                  <h5 class="p-4 font-bold mb-0">
                    {{ $t("orders.products") }}
                  </h5>
                  <hr class="p-0 m-0" />
                  <div class="p-4">
                    <div class="row">
                      <div
                        class="col-md-6"
                        v-for="product in order.products"
                        :key="product.id"
                      >
                        <div class="d-flex gap-2 align-items-center">
                          <img
                            :src="product.image"
                            alt="product_image"
                            class="order_card_img sm"
                          />
                          <div>
                            <h6 class="mb-3 order_card_title md">
                              {{ product.name }}
                            </h6>
                            <div class="font-bold mb-3 gray">
                              <span>
                                {{ $t("orders.quantity") }}
                              </span>
                              <span>:</span>
                              <span> {{ product.qty }} </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="main_card p-0 mb-3">
                  <h5 class="p-4 font-bold mb-0">
                    {{ $t("orders.order_details") }}
                  </h5>
                  <hr class="p-0 m-0" />
                  <div class="p-4">
                    <div class="row">
                      <div class="col-md-6 mb-3" v-if="order.payment_status">
                        <div>
                          <h6 class="font-bold mb-3 gray">
                            {{ $t("orders.code") }}
                          </h6>
                          <div class="order_card_title md">
                            <span>{{ order.order_code }} </span>
                          </div>
                        </div>
                      </div>
                      <div class="col-md-6 mb-3">
                        <div>
                          <h6 class="font-bold mb-3 gray">
                            {{ $t("orders.Delivery_method") }}
                          </h6>
                          <div class="order_card_title md">
                            <span v-if="order.needs_delivery"
                              >{{ $t("orders.needs_delivery") }}
                            </span>
                            <span v-if="!order.needs_delivery"
                              >{{ $t("orders.not_needs_delivery") }}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div class="col-md-6 mb-3">
                        <div>
                          <h6 class="font-bold mb-3 gray">
                            {{ $t("orders.product_type") }}
                          </h6>
                          <div class="order_card_title md">
                            {{ order.product_type_text }}
                          </div>
                        </div>
                      </div>
                      <div class="col-md-6 mb-3" v-if="order.needs_delivery">
                        <div>
                          <h6 class="font-bold mb-3 gray">
                            {{ $t("orders.Delivery_location") }}
                          </h6>
                          <div class="order_card_title md">
                            {{ order.deliver_address }}
                          </div>
                        </div>
                      </div>
                      <div class="col-md-6 mb-3" v-if="!order.needs_delivery">
                        <div>
                          <h6 class="font-bold mb-3 gray">
                            {{ $t("orders.store_address") }}
                          </h6>
                          <div class="order_card_title md">
                            {{ order.store.address }}
                          </div>
                        </div>
                      </div>
                      <div class="col-md-12">
                        <div>
                          <h6 class="font-bold mb-3 gray">
                            {{ $t("orders.notes") }}
                          </h6>
                          <div class="order_card_title md">
                            {{ order.notes }}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="main_card p-4 mb-3">
                  <div class="flex_between mb-4">
                    <h6 class="font-bold">{{ $t("cart.order_total") }}</h6>
                    <h6 class="font-bold fixed_width">{{ order.price }}</h6>
                  </div>
                  <div class="flex_between mb-4">
                    <h6 class="font-bold">{{ $t("orders.delivery_price") }}</h6>
                    <h6 class="font-bold fixed_width">
                      {{ order.delivery_price }}
                    </h6>
                  </div>
                  <div class="flex_between mb-4">
                    <h6 class="font-bold">{{ $t("cart.tax") }}</h6>
                    <h6 class="font-bold fixed_width">
                      <!-- {{ order.added_value_ratio }} -->
                       %15
                    </h6>
                  </div>
                  <div class="flex_between mb-4">
                    <h6 class="font-bold">{{ $t("cart.discount_price") }}</h6>
                    <h6 class="font-bold fixed_width">{{ order.discount }}</h6>
                  </div>
                 
                  <div class="flex_between main_color">
                    <h6 class="font-bold">{{ $t("cart.total") }}</h6>
                    <h6 class="font-bold fixed_width">
                      {{ order.total_price }}
                    </h6>
                  </div>
                </div>
                <!-- if order new  -->
                <ui_btn
                  mode="btn main_btn 
                   mx-auto btn-danger rd w-60 f-20"
                  v-if="order.status == 'pending'"
                  @click="cancel_order_modal = true"
                >
                  {{ $t("orders.cancel_order") }}
                </ui_btn>
                <!-- if order prepare  -->
                <ui_btn
                  mode="btn main_btn w-60 mx-auto f-20"
                  v-if="order.status == 'prepared'"
                  @click="reach_strore"
                >
                  {{ $t("orders.reachedStore") }}
                </ui_btn>
                <!-- if canceled order -->
                <div class="main_card p-3 mb-3" v-if="order.status == 'closed'">
                  <h6 class="font-bold mb-3 f-20">
                    {{ $t("orders.cancel_reason") }}
                  </h6>
                  <div class="gray">
                    {{ order.close_reason }}
                  </div>
                </div>
                <!-- if no delegates response  -->
                <div class="mb-3" v-if="order.status == 'no_delegate_response'">
                  <h6 class="font-bold mb-3 f-20 text-center">
                    {{ $t("orders.no_delegate_response") }}
                  </h6>
                  <div
                    class="d-flex align-items-center justify-content-center gap-3"
                  >
                    <ui_btn
                      mode="btn main_btn xlg"
                      @click="accept_or_refuse('1')"
                    >
                      قبول
                    </ui_btn>
                    <ui_btn
                      mode="btn main_btn btn-danger xlg"
                      @click="accept_or_refuse('0')"
                    >
                      رفض
                    </ui_btn>
                  </div>
                </div>
                <!-- if order accepted -->
                <div class="flex_center gap-3 flex-wrap">
                  <ui_btn
                    mode="btn main_btn lg w-60 f-20"
                    v-if="order.status == 'accepted'"
                    @click="pay_order = true"
                  >
                    {{ $t("orders.accepted") }}
                  </ui_btn>
                  <!-- if order finished -->
                  <div class="flex_center gap-3">
                    <ui_btn
                      mode="btn main_btn xlg f-20"
                      v-if="order.status == 'finished'"
                      @click="open_rate_modal('store')"
                    >
                      {{ $t("orders.provider_rate") }}
                    </ui_btn>
                    <ui_btn
                      v-if="
                        order.delegate_id != 0 && order.status == 'finished'
                      "
                      mode="btn main_btn btn-dark  xlg f-20 "
                      @click="open_rate_modal('delegate')"
                    >
                      {{ $t("orders.delegate_rate") }}
                    </ui_btn>
                    <a
                      class="btn main_btn btn-dark xlg f-20"
                      :href="order.invoice_url"
                      target="_blank"
                      download
                      v-if="order.status == 'finished'"
                    >
                      {{ $t("orders.invoice") }}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ui_space>
      </ui_container>
      <!-- cancel order -->
      <Dialog
        class="custom_modal_class"
        v-model:visible="cancel_order_modal"
        modal
        :style="{ width: '30rem' }"
        :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
      >
        <h6 class="font-bolder text-center mb-3">
          {{ $t("orders.enter_cancel_reason") }}
        </h6>
        <form @submit.prevent="cancel_order">
          <form_input id="reason" v-model="reason" textarea>
            {{ $t("orders.enter_reason") }}
          </form_input>
          <div class="d-flex justify-content-center gap-2">
            <ui_btn mode="btn main_btn w-100">
              {{ $t("btn.send") }}
            </ui_btn>
          </div>
        </form>
      </Dialog>
      <!-- rate provider or delegate depend on type -->
      <Dialog
        class="custom_modal_class"
        v-model:visible="rate_modal"
        modal
        :style="{ width: '30rem' }"
        :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
      >
        <form @submit.prevent="rate_method">
          <img
            src="@/assets/images/rate.svg"
            alt="rate_img"
            title="rate_img"
            class="rate_img mb-4"
          />
          <div class="flex_center">
            <Rating v-model="rate" :cancel="false" />
          </div>
          <form_input id="comment" v-model="comment" textarea>
            {{ $t("orders.enter_comment") }}
          </form_input>
          <div class="d-flex justify-content-center gap-2">
            <ui_btn mode="btn main_btn w-100">
              {{ $t("btn.send") }}
            </ui_btn>
          </div>
        </form>
      </Dialog>
      <!-- invoic -->
      <Dialog
        class="custom_modal_class"
        v-model:visible="invoice"
        modal
        :style="{ width: '30rem' }"
        :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
      >
        invoic
      </Dialog>
      <Dialog
        class="custom_modal_class"
        v-model:visible="pay_order"
        modal
        :style="{ width: '30rem' }"
        :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
      >
        <h6 class="font-bolder text-center mb-4">
          {{ $t("orders.Pay_the_order_value") }}
        </h6>
        <h6 class="font-bolder text-center mb-2">
          {{ $t("orders.total_price") }}
        </h6>
        <span class="gray mb-3 text-center mb-4 d-block">
          {{ order.total_price }}
        </span>
        <form @submit.prevent="pay_order_method">
          <label class="d-block mb-3" for="visa">
            <input
              type="radio"
              name="payment_type"
              v-model="payment_type"
              value="online"
              class="pay_input"
              hidden
              id="visa"
            />
            <div class="checkbox_shape">
              <img
                src="../../assets/images/visa.svg"
                alt="visa"
                loading="lazy"
                class="img_icon"
              />
              {{ $t("orders.card_payment") }}

              <div></div>
            </div>
          </label>

          <label class="d-block mb-3" for="wallet">
            <input
              type="radio"
              name="payment_type"
              v-model="payment_type"
              value="wallet"
              class="pay_input"
              hidden
              id="wallet"
            />
            <div class="checkbox_shape">
              <img
                src="../../assets/images/wallet.svg"
                alt="visa"
                loading="lazy"
                class="img_icon"
              />
              {{ $t("orders.wallet_payment") }}

              <div></div>
            </div>
          </label>
          <div class="d-flex justify-content-center gap-2">
            <ui_btn mode="btn main_btn w-100">
              {{ $t("btn.send") }}
            </ui_btn>
          </div>
        </form>
      </Dialog>
    </div>
  </transition>
</template>
<script setup>
import { number } from "~/node_modules/@intlify/core-base/dist/core-base";

const order = ref();
const loading = ref(true);
const store = useAuthStore();
const { token } = storeToRefs(store);
const route = useRoute();
const gstore = useGlobalStore();
const axios = useApi();
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
const { successToast, errorToast } = toastMsg();
const cancel_order_modal = ref(false);
const reason = ref();
const invoic = ref(false);
const rate_modal = ref(false);
const rate_type = ref("");
const rate = ref(null);
const comment = ref("");
const pay_order = ref(false);
const payment_type = ref("");
const invoice = ref(false);
// !** Get orders **!
const get_order_details = () => {
  loading.value = true;
  axios
    .get(`/user-single-order?order_id=${route.params.id}`, config)
    .then((res) => {
      if (res.data.key == "success") {
        order.value = res.data.data.order;
        gstore.set_orderId(route.params.id);

        loading.value = false;
      } else if (res.data.key == "fail") {
        console.log(res.data.msg);
        loading.value = false;
      }
    })
    .catch((err) => {
      console.log(err);
      loading.value = true;
    })
    .finally(() => {
      loading.value = false;
    });
};
const accept_or_refuse = (type) => {
  axios
    .post(
      `/user-answer-receive-order`,
      { response: Number(type), order_id: order.value.id },
      config
    )
    .then((res) => {
      if (res.data.key == "success") {
        successToast(res.data.msg);
        get_order_details();
      } else {
        errorToast(res.data.msg);
      }
    });
};
const cancel_order = () => {
  axios
    .post(
      `/cancel-order`,
      { reason: reason.value, order_id: order.value.id },
      config
    )
    .then((res) => {
      if (res.data.key == "success") {
        successToast(res.data.msg);
        cancel_order_modal.value = false;
        get_order_details();
      } else {
        errorToast(res.data.msg);
        cancel_order_modal.value = false;
        reason.value = "";
      }
    })
    .catch((err) => {
      errorToast(err);
      cancel_order_modal.value = false;
      reason.value = "";
    });
};
const reach_strore = () => {
  axios
    .post(`/user-reached-store`, { order_id: order.value.id }, config)
    .then((res) => {
      if (res.data.key == "success") {
        successToast(res.data.msg);
        get_order_details();
      } else {
        errorToast(res.data.msg);
      }
    })
    .catch((err) => {
      errorToast(res.data.msg);
    });
};

const rate_method = () => {
  // Define the dynamic URL based on the rate_type
  const url = rate_type.value === "store" ? "/review-store" : "/review-user";
  const fd = new FormData();
  fd.append("rate", rate.value);
  fd.append("comment", comment.value);
  fd.append("order_id", order.value.id);
  if (rate_type.value === "store") {
    fd.append("store_id", order.value.store.id);
  } else {
    fd.append("seconduser_id", order.value.delegate_id);
  }
  // Send the rating request
  axios
    .post(url, fd, config)
    .then((res) => {
      if (res.data.key === "success") {
        successToast(res.data.msg);
        rate_modal.value = false;

        // get_order_details(); // Refresh the order details
      } else {
        errorToast(res.data.msg);
      }
    })
    .catch((err) => {
      errorToast(err.response?.data?.msg || err.message);
    })
    .finally(() => {
      rate.value = null;
      comment.value = "";
    });
};
const open_rate_modal = (type) => {
  rate_type.value = type;
  rate_modal.value = true;
};
// pay order
const pay_order_method = () => {
  axios
    .post(
      `/pay-order`,
      { payment_type: payment_type.value, order_id: order.value.id },
      config
    )
    .then((res) => {
      if (res.data.key == "success") {
        successToast(res.data.msg);
        pay_order.value = false;
        get_order_details();
      } else {
      }
    });
};
const open_invoice = () => {
  invoice.value = true;
};
// !** mounted **!
onMounted(() => {
  get_order_details();
});
</script>
<style>
.btn-danger.rd {
  background-color: #c9273a !important;
  background: #c9273a !important;
}
.w-60 {
  width: 60% !important;
}
.fixed_width {
  min-width: 90px;
  max-width: 100%;
  text-align: start;
}
</style>
