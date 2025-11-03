<template>
  <transition>
    <NuxtLink
      :to="`/orders/${order.id}`"
      class="mb-4 main_card flex-center p-3 f-15"
    >
      <div class="flex_between flex-wrap gap-3 ">
        <div class="d-flex justify-content-center gap-3 flex-wrap" :class="{'align-items-center': !order.needs_delivery}">
          <img
            :src="order.image"
            v-if="!details"
            alt="group"
            class="order_card_img"
          />
          <img
            :src="order.store.icon"
            v-if="details"
            alt="group"
            class="order_card_img"
          />

          <div>
            <h6 class="font-bold mb-3 order_card_title m-auto" v-if="!details">
              {{ order.name }}
            </h6>
            <h6 class="font-bold mb-3 order_card_title" v-else>
              {{ order.store.name }}
            </h6>
            <div class="gray mb-3 order_card_det">
              <span>
                {{ $t("orders.order_num") }}
              </span>
              <span>:</span>
              <span> {{ order.id }} </span>
            </div>
            <div class="main_color" V-IF="order.needs_delivery">
              <img
                src="@/assets/images/location.svg"
                alt="distance"
                loading="lazy"
                title="distance"
                class="img_icon"
                v-if="order.distance"
              />
              <span >
                {{ order.distance }}
              </span>
            </div>
          </div>
        </div>
        <div class="my-auto- m-auto-sm">
          <h6 class="font-bold mb-3 ltr text-end">{{ order.created_at }}</h6>
          <div class="gray mb-3 text-end">
            <span>
              {{ $t("orders.products_num") }}
            </span>
            <span>:</span>
            <span>{{ order.products_count }}</span>
          </div>
          <div class="main_color font-bold text-end" v-if="details">
            {{ order.status_text }}
          </div>
        </div>
      </div>
    </NuxtLink>
  </transition>
</template>
<script setup>
// !** data **! //
const props = defineProps({
  order: {
    type: Object,
    default: {},
  },
  details: {
    type: Boolean,
    default: false,
  },
});
</script>
<style lang="scss" scoped>
.m-auto-sm {
  @media (max-width: 320px) {
    margin: auto;
    .text-end{
      text-align: center !important;
    }
  }
}
@media (max-width: 425px) {
  .order_card_title{
    text-align: center !important;
  }
}
</style>
