<template>
   <main>
    <div class="d-flex align-items-center  flex-wrap gap-3">
        <skeleton height="2.5rem" :width="[sm  ? '100px' : '200px']" class="rounded-5 mb-4" v-for="i in 3" :key="i"></skeleton>
    </div>
   </main>
</template>
<script setup>
    const props = defineProps({
        sm: {
            type: Boolean,
            default: false,
        },
    })
</script>
