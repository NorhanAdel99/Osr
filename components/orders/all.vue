<template>
  <transition>
    <div v-if="loading">
        <orders_skelton v-for="i in 5" :key="i"></orders_skelton>
    </div>
     <div v-else-if="orders.length != 0 && !loading"> <orders_card v-for="order in orders" :key="order.id" :order="order"></orders_card></div>
     <div v-else-if="orders.length == 0 && !loading"><shared_no_data>{{ $t("orders.no_orders") }}</shared_no_data>
    
     </div>
  </transition>
</template>
<script setup>
const props = defineProps({
    orders: {
        type: Array,
        default: []
    },
    loading: {
        type: Boolean,
        default: false
    }
}) 

</script>

