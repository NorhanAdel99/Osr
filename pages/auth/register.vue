<template>
  <transition>
    <ui-auth-container auth>
      <ui-space>
        <NuxtLink to="/" class="flex_center">
          <img
            src="@/assets/images/logo.svg"
            class="login_logo mx-auto mb-4"
            alt="enter phone number"
            loading="lazy"
          />
        </NuxtLink>
        <ui_auth_title class="mb-4">
          <template #title>
            {{ $t("auth.new_login") }}
          </template>
          <template #sub_title>
            {{ $t("global.enter_data") }}
          </template>
        </ui_auth_title>

        <form ref="registerForm" @submit.prevent="register">
          <form_image_uploader
            :modelValue="image"
            @removeImage="removeImage"
            name="avatar"
            @updateMyImgs="handleMyImgsUpdate"
            id="image"
            @update:modelValue="handleMyImgsUpdate"
          >
          </form_image_uploader>

          <form_input id="phone" v-model="phone" name="phone" type="number"
            >{{ $t("auth.phone_label") }}
          </form_input>
          <div v-if="phoneValidNum" class="error-message">
            {{ $t("validation.phoneValide") }}
          </div>
          <form_input id="name" v-model="name" name="name" type="text">
            {{ $t("auth.name") }}
          </form_input>
          <div v-if="nameValid" class="error-message">
            {{ $t("validation.enterValidName") }}
          </div>
          <form_input id="email" v-model="email" name="email" type="email" icon>
            {{ $t("auth.email") }}
            <!-- <template #icon>
              {{ $t("auth.optional") }}
            </template> -->
          </form_input>

          <div class="form-group">
            <Dropdown
              v-model="selectedNatiolaity"
              variant="filled"
              :options="nationalities"
              optionLabel="name"
              :placeholder="$t('auth.nationality')"
              class="w-100 mb-2"
            />
          </div>
          <div v-if="nationalityValid" class="error-message">
            {{ $t("validation.nationalityValid") }}
          </div>
          <div class="form-group">
            <Dropdown
              v-model="selectedGender"
              variant="filled"
              :options="gengers"
              optionLabel="name"
              :placeholder="$t('auth.gender')"
              class="w-100 mb-2"
            />
          </div>
          <div v-if="genderValid" class="error-message">
            {{ $t("validation.genderValid") }}
          </div>
          <div class="form-group">
            <Dropdown
              v-model="selectedCity"
              variant="filled"
              :options="cities"
              optionLabel="name"
              :placeholder="$t('auth.city')"
              class="w-100 mb-2"
            />
          </div>
          <div v-if="cityValid" class="error-message">
            {{ $t("validation.cityValid") }}
          </div>
          <div class="d-flex align-items-center gap-2 form-group">
            <label for="terms">
              <input type="checkbox" id="terms" hidden />
              <div class="check_box_shape">
                <font-awesome-icon :icon="['fas', 'check']" />
              </div>
            </label>

            <NuxtLink to="/terms_and_conditions" class="text-muted">
              {{ $t("auth.accept_terms") }}
            </NuxtLink>
          </div>
          <div v-if="checkValid" class="error-message mb-4">
            {{ $t("validation.checkValid") }}
          </div>
          <ui_btn mode="btn main_btn w-100 mb-4" type="submit">
            {{ $t("auth.register") }}
          </ui_btn>
          <div class="font-bold f-15 mb-4 text-center">
            <span class="gray">
              {{ $t("auth.already_have_an_account") }}
            </span>
            <NuxtLink to="/auth/login" class="main_color">
              {{ $t("auth.login") }}
            </NuxtLink>
          </div>
        </form>
      </ui-space>
    </ui-auth-container>
  </transition>
</template>

<script setup>
definePageMeta({
  layout: "false",
});
// !** imports **!  //
import { useCities } from "@/composables/useCities";

// !** data **!  //
const { t } = useI18n({ useScope: "global" });
const axios = useApi();
const { successToast, errorToast } = toastMsg();
const image = ref();
const gstore = useGlobalStore();
const { cities, cities_loading, getCities } = useCities();
const selectedCity = ref(null);
const nationalities = ref(null);
const selectedNatiolaity = ref();
const registerForm = ref(null);
const phone = ref("");
const name = ref("");
const email = ref("");
const gengers = ref([
  {
    name: t("auth.male"),
  },
  {
    name: t("auth.female"),
  },
]);
const selectedGender = ref();
// !** validation **! //
const phoneValidNum = ref(false);
const cityValid = ref(false);

//
const nameValid = ref(false);
const emailValid = ref(false);
const imageValid = ref(false);
const nationalityValid = ref(false);
const genderValid = ref(false);
const checkValid = ref(false);
const allValid = ref();

// !** method **!  //
const validateForm = () => {
  // Validate name
  nameValid.value = !name.value.trim();
  // emailValid.value = !email.value.trim() || !/\S+@\S+\.\S+/.test(email.value);
  // imageValid.value = !image.value;
  nationalityValid.value = !selectedNatiolaity.value;
  genderValid.value = !selectedGender.value;
  // Validate phone number
  const phoneNumber = phone.value.toString();
  phoneValidNum.value = !/^\d{9,10}$/.test(phoneNumber) || !phone.value;
  const checkBox = document.getElementById("terms");
  checkValid.value = !checkBox.checked;
  // Validate city
  cityValid.value =
    selectedCity.value == null ||
    selectedCity.value == undefined ||
    selectedCity.value == "";

  // Determine overall form validity
  allValid.value = !(
    nameValid.value ||
    phoneValidNum.value ||
    cityValid.value ||
    genderValid.value ||
    nationalityValid.value ||
    checkValid.value
  );
  return allValid.value; // Return whether the form is valid
};
const handleMyImgsUpdate = (newImageUrl) => {
  image.value = newImageUrl;
};
const register = async () => {
  if (!validateForm()) {
    return;
  }
  const fd = new FormData(registerForm.value);
  fd.append("name", name.value);
  fd.append("phone", phone.value);
  fd.append("email", email.value);
  fd.append("nationality_id", selectedNatiolaity.value.id);
  fd.append("city_id", selectedCity.value.id);

  if (selectedGender.value.id == 1) {
    fd.append("gender", "male");
  } else {
    fd.append("gender", "female");
  }
  fd.append("device_id", localStorage.getItem("device_id"));
  fd.append("device_type", "android");

  const res = await useAuthStore().handelRegister(fd);

  if (res.status == "success") {
    successToast(t("auth.registered_successfully"));
    useRouter().push({ path: "/auth/otp" });
  } else {
    errorToast(res.msg);
  }
};

const get_nationalities = () => {
  axios
    .get("/nationalities")
    .then((res) => {
      nationalities.value = res.data.data;
    })
    .catch((err) => {
      console.log(err);
    });
};
/*************** mounted **************** */
onBeforeMount(async () => {
  gstore.get_nationalities();
  nationalities.value = gstore.nationalities;
  get_nationalities();
  await getCities();
  if (!cities_loading.value) {
    cities.value = cities.value; // Use the fetched cities
  }
});
// !** watch **!
watch(cities, (newVal) => {
  if (newVal && newVal.length) {
    cities.value = newVal;
  }
});
</script>
<style scoped lang="scss">
.check_box_shape {
  border: 1px solid #c7c5c5;
  border-radius: 5px;
  width: 20px;
  height: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #c7c5c5;
  transition: all 0.3s ease;
  .fa-check {
    visibility: hidden;
    color: #c7c5c5 !important;
  }
}
#terms:checked + .check_box_shape {
  .fa-check {
    visibility: visible;
  }
}
</style>
