<template>
  <section>
    <div v-if="!loading">
      <div
        class="slider"
        :class="[showTitleOnly ? 'categoryClass' : '']"
        dir="ltr"
        v-if="slider?.length != 0"
      >
        <Carousel
          :value="slider"
          :numVisible="numVisible"
          :numScroll="numScroll"
          :responsiveOptions="responsiveOptions"
          :autoplayInterval="5000"
          :transitionInterval="3000"
          class="dir-slider"

        >
          <template #item="slotProps">
            <div @click="go_to_provider(slotProps.data.store_id)" :class="['slider-item' , 'cursor-pointer']">
              <img
                v-if="slotProps.data.image.includes('image.png')"
                src="@/assets/images/Frame.png"
                alt="image"
                class="slider-img"
              />
              <img
                :src="slotProps.data.image"
                loading="lazy"
                alt="slider-img"
                class="slider-img"
                v-else
              />
            </div>
          </template>
        </Carousel>
      </div>

      <shared_no_data v-if="!loading && slider?.length === 0">
        {{ $t("home.no_ads") }}
      </shared_no_data>
    </div>

    <div class="position-relative" v-if="loading">
      <Skeleton
        width="100%"
        height="480px"
        class="slider-img rounded-0"
      ></Skeleton>
      <img
        loading="lazy"
        src="@/assets/images/logo.svg"
        alt="image"
        class="login_logo sm position"
      />
    </div>
  </section>
</template>

<script setup>
import Carousel from "primevue/carousel";

const props = defineProps({
  slider: {
    type: Array,
    required: true,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
  numVisible: {
    type: Number,
    default: 1,
  },
  numScroll: {
    type: Number,
    default: 1,
  },

  responsiveOptions: {
    type: Array,
    default: () => [],
  },
});

const emit = defineEmits(["shop-now-click"]);
const gstore = useGlobalStore();
const scrollToProducts = () => {
  emit("shop-now-click");
};
const go_to_provider = (id) => {
    if(gstore.page_name === "home"){
    navigateTo(`/providers/provider/${id}`);
  }else{
    return;
  }
};
</script>

<style lang="scss">
@use "@/assets/css/helpers/variables" as *;
@use "@/assets/css/helpers/mixins" as *;

.slider-item {
  position: relative;
  .slider_text {
    position: absolute;
    top: 0;
    left: 0;
    background: rgba(0, 0, 0, 30%);
    width: 100%;
    height: 100%;
    color: #fff;
    gap: 15px;
    display: flex;
    flex-direction: column;
    text-align: center;
    justify-content: center;
    align-items: center;
  }

  .slider-img {
    display: block;
  }
  .title-banner {
    font-size: 25px;
    font-weight: bold;
    color: var(--wh);
    margin-bottom: 0;
  }
  .desc-banner {
    font-size: 16px;
    font-weight: 400;
    color: var(--wh);
  }

  .custom-btn {
    @media (max-width: 768px) {
      min-width: auto;
    }
  }
}
.slider {
  width: 100%;
  .slider-img {
    width: 100%;
    height: 435px;
    object-fit: cover;

    @media screen and (max-width: $screen-xs) {
      height: 300px;
    }
  }

  .p-carousel-content {
    position: relative;
    .p-carousel-prev,
    .p-carousel-next {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      background-color: white !important;
      color: #f0f0f0 !important;
      border: 1px solid #f0f0f0 !important;
      z-index: 22;
      border: 3px solid #f0f0f0 !important;
      margin: 0 !important;
      display: none !important;
    }

    .p-carousel-prev {
      left: 30px;

      @media screen and (max-width: $screen-xs) {
        left: 18px;
      }
    }

    .p-carousel-next {
      right: 30px;

      // @media screen and (max-width: $screen-xs) {
      //   right: 18px;
      // }
    }

    .p-carousel-indicators {
      position: absolute;
      bottom: 20px;
      left: 50%;
      z-index: 22;
      transform: translateX(-50%);
      gap: 8px;
      padding: 0 !important;
      #{$ltr} & {
        flex-direction: row;
      }
      #{$rtl} & {
        flex-direction: row-reverse;
      }
      .p-carousel-indicator {
        margin-bottom: 0 !important;
        margin-right: 0 !important;
        .p-link {
          display: block;
          height: 16px;
          width: 16px;
          background-color: rgba($color: #000000, $alpha: 0.1);
          border: 1px solid #fff;
          border-radius: 50%;
          @media (max-width: $screen-xs) {
            width: 12px;
            height: 12px;
          }
        }

        &.p-highlight {
          .p-link {
            background-color: $main;
            width: 45px;
            border-radius: 10px;
            @media (max-width: $screen-xs) {
              width: 30px;
              border-radius: 5px;
            }
          }
        }
      }
    }
  }

  &.categoryClass {
    .p-carousel-content {
      .p-carousel-indicators {
        position: static;
        transform: none;
        margin-top: 35px;
        .p-link {
          width: 12px;
          height: 12px;
        }
      }
    }
  }
}
.login_logo {
  max-width: 240px;

  &.sm {
    max-width: 170px;

    @media screen and (max-width: $screen-xs) {
      max-width: 140px;
    }
  }

  &.res {
    @media screen and (max-width: $screen-xs) {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      opacity: 0.1 !important;
      z-index: -1;
    }
  }

  &.position {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 10;
  }
}
</style>
