<template>
    <transition>
        <NuxtLink :to="`/providers/${category.id}`"  class="produc_card mb-3">
            <div class="product_title shadow "> {{ category.name }}</div>
            <img :src="category.image" alt="" class="card_bg">
            <!-- <img src="@/assets/images/product_image.svg" alt="" class="card_bg"> -->
        </NuxtLink>
    </transition>
</template>
<script setup>

/*************** DATA **************** */

/*************** Computed **************** */

/*************** Props **************** */
const props = defineProps({
    category: {
        type: Object,
        default: {}
    }
})
/*************** Methods **************** */

/*************** Mounted **************** */
</script>
