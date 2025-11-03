<template>
  <transition>
    <div>
      <ui-breadCrumb
        :sub_page_route="$route.path"
        main_page_route="/settings/main"
      >
        <template #sub_page>
          {{ $t("pages.saved_addresses") }}
        </template>
        <template #main_page>
          {{ $t("pages.settings") }}
        </template>
      </ui-breadCrumb>
      <ui-space>
        <Dialog
          :modal="true"
          class="p-custom"
          v-model:visible="visible"
          :style="{ width: '40rem' }"
          :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
          :dismissableMask="true"
        >
          <template #header>
            <h5 class="text-center w-100">
              {{
                isEditing ? $t("home.edit_location") : $t("home.location_title")
              }}
            </h5>
          </template>
          <div class="modal-content">
            <div class="">
              <GoogleMap
                v-if="isEditing"
                apiKey="AIzaSyAJg9pRuN1mg8JrxpLMaMf2Z1sRUIicc_Y"
                language="ar"
                :autocomplete="true"
                @change-address="changeAddress"
                height="360px"
                :location="getLocation"
              />
              <GoogleMap
                v-else
                apiKey="AIzaSyAJg9pRuN1mg8JrxpLMaMf2Z1sRUIicc_Y"
                language="ar"
                :autocomplete="true"
                @change-address="changeAddress"
                height="360px"
              />
              <ui_btn
                mode="btn main_btn w-75 mx-auto mt-4  p-3 "
                type="button"
                @click="isEditing ? update_location() : add_location()"
              >
                {{ isEditing ? $t("btn.edit") : $t("btn.certain") }}
              </ui_btn>
            </div>
          </div>
        </Dialog>
        <Dialog
          :modal="true"
          class="p-custom done_modal"
          v-model:visible="done"
          :style="{ width: '40rem' }"
          :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
          :dismissableMask="true"
        >
          <div class="modal-content">
            <img src="../assets/images/amico.svg" alt="" class="img_icon" />
            <h5 class="text-center font-bold">
              {{ msg }}
            </h5>
            <ui_btn
              mode="btn main_btn w-75 mx-auto mt-4  p-3 "
              @click="done = false"
            >
              {{ $t("btn.back") }}
            </ui_btn>
          </div>
        </Dialog>
        <Dialog
          :modal="true"
          class="p-custom done_modal"
          v-model:visible="delete_modal"
          :style="{ width: '40rem' }"
          :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
          :dismissableMask="true"
        >
          <div class="text-center">
            <img
              src="../assets/images/rafiki.svg"
              alt="rafiki"
              title="rafiki"
              class="img_icon"
            />
            <h5 class="font-bolder text-center mb-5 mt-2">
              {{ $t("addresses.delete_location") }}
            </h5>
            <div class="d-flex justify-content-center gap-2">
              <uiBtn
                mode="btn main_btn w-50"
                data-bs-dismiss="modal"
                ref="backBtnDelete"
              >
                {{ $t("btn.back") }}
              </uiBtn>
              <uiBtn
                mode="btn  btn-danger main_btn w-50"
                @click="certainDelete"
              >
                {{ $t("btn.delete") }}
              </uiBtn>
            </div>
          </div>
        </Dialog>

        <ui-container>
          <div class="row justify-content-center" v-if="loading">
            <div class="col-lg-5 col-md-6 mb-3" v-for="i in 4" :key="i">
              <ui-main-card link to="#">
                <div class="flex_between">
                  <div>
                    <skeleton
                      width="5rem"
                      height="1.5rem"
                      class="mb-3"
                    ></skeleton>
                    <skeleton width="7rem" height="1.15rem"></skeleton>
                  </div>
                  <div class="d-flex gap-2">
                    <skeleton
                      width="2rem"
                      height="2rem"
                      v-for="i in 2"
                      :key="i"
                    ></skeleton>
                  </div>
                </div>
              </ui-main-card>
            </div>
          </div>
          <div class="row justify-content-center" v-else>
            <div class="col-md-5 mb-3" v-for="address in adresses" :key="address.id">
              <ui-main-card class="mb-3 p-4 fixed_h">
                <div class="flex_between gap-1">
                  <div>
                    <h5 class="mb-3 font-bolder">
                      {{ address.title }}
                    </h5>
                    <div class="text-muted font-bold">
                      {{ address.address }}
                    </div>
                  </div>
                  <div class="flex_start gap-2">
                    <div
                      class="icon_box main"
                      @click="open_modal('edit_address', address)"
                    >
                      <font-awesome-icon :icon="['far', 'pen-to-square']" />
                    </div>
                    <div
                      class="icon_box danger"
                      @click="deleteAddress(address)"
                    >
                      <font-awesome-icon :icon="['fas', 'trash-can']" />
                    </div>
                  </div>
                </div>
              </ui-main-card>
            </div>
          </div>

          <button
            class="btn main_btn w-40 m-auto mb-4 mt-3"
            @click="open_modal('add_address', null)"
            type="button"
          >
            {{ $t("btn.add_new_location") }}
          </button>
        </ui-container>
      </ui-space>
    </div>
  </transition>
</template>

<script setup>
const GoogleMap = defineAsyncComponent(() => import("vue-google-maps-ui"));
definePageMeta({
  ssr: "false",
});
const visible = ref(false);
// !** data **!
const loading = ref(true);
const adresses = ref([]);
const axios = useApi();
const store = useAuthStore();
const token = storeToRefs(store).token;
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
// const getLocation = ref({ lat: 24.7136, lng: 46.6753 });
const getLocation = ref({});
const selectedAddress = ref(null);
const backBtnDelete = ref(null);
const done = ref(false);
const msg = ref("");
// map

const mapAddress = ref("");
const location = ref(null);
const Lat = ref("24.7136");
const Lng = ref("46.6753");
const formatted_address = ref("");
const isEditing = ref(false); // Toggle between add/edit mode
// const address = ref(null);
const { successToast, errorToast } = toastMsg();
const title = ref("");
const delete_modal = ref(false);

/*************** Methods **************** */
const open_modal = (type, address) => {
  visible.value = true;
  if (type == "add_address") {
    isEditing.value = false;
    getLocation.value = null;
  } else if (type == "edit_address") {
    selectedAddress.value = { ...address };
    Lat.value = address.lat;
    Lng.value = address.long;
    formatted_address.value = address.address;
    isEditing.value = true;
    console.log(selectedAddress.value);

    getLocation.value = { lat: Number(address.lat), lng: Number(address.long) };
    isEditing.value = true;
  }
};

// !** start to get all address ** !
const get_adresses = () => {
  loading.value = true;
  axios.get("/address-book", config).then((res) => {
    if (res.data.key == "success") {
      loading.value = false;
      adresses.value = res.data.data.addresses;
    } else {
      console.log(res.data.msg);
      loading.value = false;
    }
  });
};
//  !** delete address **!
const deleteAddress = (address) => {
  selectedAddress.value = address;
  delete_modal.value = true;
};
const certainDelete = () => {
  axios
    .post(`/delete-address`, { address_id: selectedAddress.value.id }, config)
    .then((res) => {
      if (res.data.key == "success") {
        delete_modal.value = false;
        successToast(res.data.msg);
        get_adresses();
      } else {
        delete_modal.value = false;
        errorToast(res.data.msg);
        get_adresses();
      }
    });
};

const add_location = () => {
  const fd = new FormData();
  fd.append("address", formatted_address.value);
  fd.append("lat", Lat.value);
  fd.append("long", Lng.value);
  fd.append("title", title.value);
  axios.post("/add-address", fd, config).then((res) => {
    if (res.data.key == "success") {
      visible.value = false;
      done.value = true;
      msg.value = res.data.msg;
      isEditing.value = false;
      get_adresses();

      get_adresses();
    } else {
      console.log(res.data.msg);
      errorToast(res.data.msg);

      isEditing.value = false;
      get_adresses();
    }
  });
};
const update_location = () => {
  const fd = new FormData();
  fd.append("address_id", selectedAddress.value.id);
  fd.append("address", formatted_address.value);
  fd.append("lat", Lat.value);
  fd.append("long", Lng.value);
  fd.append("title", title.value);

  axios.post("/edit-address", fd, config).then((res) => {
    if (res.data.key == "success") {
      visible.value = false;
      done.value = true;
      msg.value = res.data.msg;
      isEditing.value = false;
      get_adresses();
    } else {
      errorToast(res.data.msg);
      isEditing.value = false;
      get_adresses();
    }
  });
};

// !** MAP **!
// Function to update the address based on new data
const changeAddress = (evt) => {
  location.value = evt.address;
  Lat.value = evt.info.geometry.location.lat();
  Lng.value = evt.info.geometry.location.lng();
  formatted_address.value = evt.info.formatted_address;
  title.value = evt.info.address_components[2].short_name;
};
watch(
  () => getLocation.value,
  (newValue) => {
    if (newValue) {
      getLocation.value = newValue;
    }
  },
  { deep: true }
);
/*************** Mounted **************** */
onMounted(() => {
  get_adresses();
});
</script>

<style scoped>
#map {
  height: 100%;
  width: 100%;
}
.img_icon {
  width: 250px;
  height: 250px;
  display: block;
  margin: auto;
}
.main_card.fixed_h {
  height: 100%;
}
</style>
