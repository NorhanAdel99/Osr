<template>
  <transition>
    <div
      @click="go_to_provider(provider.id)"
      :class="[
        provider_details
          ? 'provider_card lg mb-6'
          : 'provider_card mb-4 cursor-pointer',
      ]"
    >
      <div  :class="[provider.available && provider.is_open ? 'available' : 'not_available'  , 'contain_status']">
        <span v-if="provider.available && provider.is_open">
          {{ $t("provider.available") }}
        </span>
        <span v-else >
          {{ $t("provider.not_available") }}
        </span>
      </div>
      <img
        :src="provider.icon"
        alt="provider_card_img"
        :title="provider.name"
        loading="lazy"
        :class="[
          provider_details ? 'provider_card_img lg' : 'provider_card_img',
        ]"
      />
      <div :class="[provider_details ? 'content p-3' : 'p-3']">
        <div class="flex_between flex-wrap">
          <h5 class="mb-3 font-bold">
            {{ provider.name }}
          </h5>
        <div v-if="!search" class="mb-3">
          <span
            class="main_color font-bold desc"
            v-if="provider.can_receive_order"
          >
            {{ $t("provider.can_delivery_order") }}
          </span>
          <span class="main_color font-bold desc" v-else>
            {{ $t("provider.cant_receive_order") }}
          </span>
        </div>
        </div>
        <div
          :class="[
            provider_details
              ? ' gap-5 align-items-center mb-3 w-75 flex_between contain_provider_details flex-wrap'
              : '',
          ]"
        >
          <Rating
            v-model="provider.rate"
            readonly
            :class="[!provider_details ? 'mb-3' : '']"
          />
          <div class="main_color flex_start gap-1">
            <img
              src="../../assets/images/distance.svg"
              alt=""
              :class="provider_details ? 'img_icon xlg' : 'img_icon md'"

            />

            <span class="f-20">
              {{ provider.distance }}
            </span>
          </div>
          <div
            class="cursor-pointer main_color flex_start gap-1"
            v-if="provider_details"
            data-bs-toggle="modal"
            data-bs-target="#exampleModal"
            type="button"
          >
            <img
              src="../../assets/images/calender.svg"
              alt=""
              :class="provider_details ? 'img_icon xlg' : 'img_icon md'"
            />

            <span class="f-20">  {{  $t('provider.working_time') }} </span>
          </div>
        </div>
        <p class="provider_desc">
          {{ provider.desc }}
        </p>
      </div>
      <div
        class="modal fade"
        id="exampleModal"
        tabindex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content">
            <div class="pt-4 text-center">
              <h6 class="font-bolder text-center time_title">
                {{ $t("provider.working_time") }}
              </h6>
            </div>
            <div class="p-4">
              <div
                v-for="time in provider.store_timings"
                :key="time.id"
                class="d-flex justify-content-center gap-2 mb-3"
              >
                <div>
                  {{ time.day_text }}
                </div>
                <div>
                  {{ time.from }}
                </div>
                :
                <div>
                  {{ time.to }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>
<script setup>
const props = defineProps({
  provider: {
    type: Object,
    default: {},
  },
  provider_details: {
    type: Boolean,
    default: false,
  },
  search: {
    type: Boolean,
    default: false,
  },
  category_id: {
    type: Number,
    default: null,
  },
});
const gstore = useGlobalStore();
const opening_hours = ref(false);
const go_to_provider = (id) => {
  if (!props.provider_details) {
    navigateTo(`/providers/provider/${id}`);
    gstore.set_provider_id(id);
  }
};
</script>
<style scoped>
.contain_status.not_available{
  background-color: rgb(196, 5, 5);
  color: white;
 
}
</style>