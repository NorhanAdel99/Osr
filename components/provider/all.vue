<template>
    <transition>
      <div>
        <div class="row" v-if="loading">
          <div class="col-lg-3 col-md-4  mb-3"  v-for="i in 5"
          :key="i">
            <provider_skelton></provider_skelton>
          </div>
        </div>
        <div class="row">
          <div
            class="col-lg-3 col-md-4 mb-3"
            v-for="provider in providers"
            :key="provider.id"
          >
            <provider_card :provider="provider" :search="search"></provider_card>
          </div>
        </div>
        <shared_no_data v-if="providers.length == 0 && !loading">
          {{ $t("provider.no_providers") }}
        </shared_no_data>
      </div>
    </transition>
  </template>
  <script setup>
  const props = defineProps({
    providers: {
      type: Array,
      default: [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
    search: {
      type: Boolean,
      default: false,
    },
  });
  </script>
  