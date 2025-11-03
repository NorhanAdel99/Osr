<template>
  <!-- :( ---- :( -->
  <transition>
    <ui_space>
      <ui_container>
        <div
          class="d-flex justify-content-between align-items-baseline flex-wrap"
        >
          <ui_sub_title>
            {{ $t("home.sections") }}
          </ui_sub_title>
          <div
            class="form-group position-relative contain_input_map"
            data-bs-toggle="modal"
            data-bs-target="#exampleModal"
            type="button"
          >
            <input
              type="text"
              v-model="mapAddress"
              name="map"
              id="map"
              :placeholder="$t('home.location')"
              readonly
              class="cursor-pointer"
            />

            <label class="input_icon end" for="map">
              <img
                src="@/assets/images/location_icon.svg"
                alt="location"
                class="img_icon"
              />
            </label>
          </div>

          <!-- Modal -->
          <ClientOnly>
            <div
              class="modal fade"
              id="exampleModal"
              tabindex="-1"
              aria-labelledby="exampleModalLabel"
              aria-hidden="true"
            >
              <div class="modal-dialog modal-dialog-centered modal-lg">
                <div class="modal-content">
                  <div class="p-3 text-center">
                    <h5 class="modal-title" id="exampleModalLabel">
                      {{ $t("home.location_title") }}
                    </h5>
                  </div>
                  <div class="modal-body">
                    <GoogleMap
                      apiKey="AIzaSyAJg9pRuN1mg8JrxpLMaMf2Z1sRUIicc_Y"
                      language="ar"
                      :autocomplete="true"
                      @change-address="changeAddress"
                      height="360px"
                    />
                    <ui_btn
                      mode="btn main_btn w-75 mx-auto mt-4 rounded-3 p-4"
                      type="button"
                      @click="getCurrentLocationAndClose"
                      data-bs-dismiss="modal"
                      >{{ $t("btn.certain") }}</ui_btn
                    >
                  </div>
                </div>
              </div>
            </div>
          </ClientOnly>
        </div>
        <div class="row" v-if="catgeories_loading">
          <div class="col-lg-4" v-for="i in 5" :key="i">
            <categories_skeleton></categories_skeleton>
          </div>
        </div>
        <div class="row" v-else-if="Categories.length != 0">
          <div
            class="col-lg-4"
            v-for="category in Categories"
            :key="category.id"
          >
            <CategoriesCard :category="category"></CategoriesCard>
          </div>
        </div>
      </ui_container>
    </ui_space>
  </transition>
</template>

<script setup>
// !** imports **! //
import { useHome } from "@/composables/useHome";
const GoogleMap = defineAsyncComponent(() => import("vue-google-maps-ui"));
definePageMeta({
  ssr: "false",
});
// !** data  **! //
const { home, home_loading, getHome } = useHome();
const gstore = useGlobalStore();
const catgeories_loading = ref(true);
const Categories = ref([]);
const mapAddress = ref("");
const location = ref(null);
const Lat = ref(null);
const Lng = ref(null);
// Function to update the address based on new data
const changeAddress = (evt) => {
  location.value = evt.address;
  Lat.value = evt.info.geometry.location.lat();
  Lng.value = evt.info.geometry.location.lng();
  mapAddress.value = evt.info.formatted_address;
  gstore.set_address(Lat.value, Lng.value);
};

/* !** Mounted **! */
onBeforeMount(async () => {
  try {
    await getHome();
    catgeories_loading.value = home.value.length === 0 ? true : false;
    Categories.value = home.value[1]?.categories || [];
    if (Categories.value.length != 0) {
      catgeories_loading.value = false;
    }
  } catch (error) {
    console.error("Error fetching home data:", error);
    catgeories_loading.value = false;
  }
  // getCurrentLocation(); // Set default location as current location
});

/* !** Watch **! */
watch(home, (newHomeValue) => {
  // If the new home data is available, set loading to false
  if (newHomeValue) {
    catgeories_loading.value = false;
    home.value = newHomeValue;
    Categories.value = home.value[1]?.categories || [];
    catgeories_loading.value = false;
  }
});
</script>
