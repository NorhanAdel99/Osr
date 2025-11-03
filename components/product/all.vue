<template>
  <transition>
    <div>
      <div class="row" v-if="loading">
        <div class="col-lg-4 col-md-6 mb-3"  v-for="i in 5"
        :key="i">
          <product_skelton></product_skelton>
        </div>
      </div>
      <div class="row">
        <div
          class="col-lg-4 col-md-6 mb-3"
          v-for="product in products"
          :key="product.id"
        >
          <product_card :product="product" @toggleFav="$emit('toggleFav')"></product_card>
        </div>
      </div>
      <shared_no_data v-if="products.length == 0 && !loading">
        {{ $t("home.no_products") }}
      </shared_no_data>
    </div>
  </transition>
</template>
<script setup>
const props = defineProps({
  products: {
    type: Array,
    default: [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
});
</script>
