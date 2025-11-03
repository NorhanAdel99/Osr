<template>
   <div :class="[{contain_auth: auth}]">
    <img src="@/assets/images/layer.png" alt="layer" loading="lazy" class="layer" v-if="auth">
    <img src="@/assets/images/bg_icon.svg" alt="layer" loading="lazy" class="bg_icon" v-if="auth">

    <div class="row justify-content-center">
        <div class="col-lg-4 col-md-8 ">
            <slot></slot>
        </div>
    </div>
   </div>
</template>
<script setup>
const props = defineProps({
    auth: {
        type: Boolean,
        default: false
    }
})
</script>
