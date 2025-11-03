<template>
    <transition>
        <h1 class="title">
            <slot></slot>
        </h1>
    </transition>
</template>
<style scoped>
    .title {
        font-size: 1.7rem;
    }
</style>