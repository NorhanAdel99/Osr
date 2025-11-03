<template>
  <div>
    <div class="dir position-relative" v-if="!loading">
      <div v-if="!cart" class="contain_fav shadow lg" @click="fav">
        <span
          class="spinner-border spinner-border-sm m-0"
               v-if="product_loading"
          role="status"
          aria-hidden="true"
        ></span>
        <img
          src="../../assets/images/Heart Angle.png"
          alt=""
          v-if="!localProductFav && !product_loading"
        />
        <img
          src="../../assets/images/fav.svg"
          alt=""
             v-if="localProductFav && !product_loading"
        />
      </div>
      <Galleria
        v-model:activeIndex="activeIndex"
        :value="images"
        :responsiveOptions="responsiveOptions"
        v-if="Array.isArray(images) && images.length > 0"
        :numVisible="images.length < 4 ? images.length : 4"
        :circular="true"
        :autoPlay="true"
        :transitionInterval="3000"
      >
        <template #item="slotProps">
          <img
            loading="lazy"
            class="galleria_img"
            :src="slotProps.item.image"
            alt="product image"
            style="width: 100%; display: block"
          />
          <Image :src="slotProps.item.image" alt="Image" class="fancyImg" preview />
        </template>
        <template #thumbnail="slotProps">
          <img
            loading="lazy"
            class="thumbnail_image"
            :src="slotProps.item.image"
            alt="thumbnail"
            style="display: block"
          />
        </template>
      </Galleria>

      <shared_no_data v-else>
        {{ $t("home.no_imgs") }}
      </shared_no_data>
    </div>

    <div v-if="loading">
      <Skeleton height="400px" class="product-img"></Skeleton>
      <div class="thumbnail_parent">
        <Skeleton
          v-for="i in 4"
          :key="i"
          class="thumbnail_skelton"
          :class="`thumbnail_skelton_${i}`"
        ></Skeleton>
      </div>
    </div>
  </div>
</template>

<script setup>
// !** emits **!
const emit = defineEmits(["toggleFav"]);
const activeIndex = ref(0);

const responsiveOptions = ref([
  {
    breakpoint: "991px",
    numVisible: 4,
  },
  {
    breakpoint: "767px",
    numVisible: 3,
  },
  {
    breakpoint: "575px",
    numVisible: 2,
  },
]);

const props = defineProps({
  loading: {
    type: Boolean,
    default: false,
  },

  images: {
    type: [Array, Object],
    default: () => [],
  },
  product_fav: {
    type: Boolean,
  },
  product_loading: {
    type: Boolean,
    default: false,
  },
});

// !** data **! //

const store = useAuthStore();
const { token } = storeToRefs(store);
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
const localProductFav = ref(props.product_fav);
// !** Methods **! //

// Computed property to ensure `images` is reactive
const images = computed(() => props.images);

onMounted(() => {
  const observer = new MutationObserver(() => {
    const nextButton = document.querySelector(".p-galleria-thumbnail-next");
    const prevButton = document.querySelector(".p-galleria-thumbnail-prev");

    if (nextButton) {
      nextButton.classList.remove("p-disabled");
      nextButton.removeAttribute("disabled");
    }

    if (prevButton) {
      prevButton.classList.remove("p-disabled");
      prevButton.removeAttribute("disabled");
    }

    if (nextButton && prevButton) {
      observer.disconnect();
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
});

const fav = () => {
  localProductFav.value = !localProductFav.value;
  emit("toggleFav" ); // Emit event to parent
};
// Watch for changes in prop `product_fav` and update the local state
watch(() => props.product_fav, (newVal) => {
  localProductFav.value = newVal;
});
</script>

<style lang="scss" scoped>
.product-img {
  width: 100%;
  height: 300px;
  object-fit: cover;
  border-radius: 10px;
}

.thumbnail_parent {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 20px;
  .thumbnail_skelton {
    width: 85px !important;
    height: 85px !important;
    border-radius: 10px;
  }
  @media (max-width: 790px) {
    .thumbnail_skelton_4 {
      display: none !important;
    }

    .thumbnail_skelton {
      width: 70px !important;
      height: 70px !important;
    }
  }
}

.dir {
  direction: ltr;
}
</style>
