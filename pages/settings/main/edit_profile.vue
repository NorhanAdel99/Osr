<template>
  <transition>
    <div class="row justify-content-center">
      <div class="col-lg-6">
        <form ref="profile_form" @submit.prevent="updateProfile">
          <form_image_uploader
            :newImages="image"
            :modelValue="image"
            @removeImage="removeImage"
            name="edit_avatar"
            @updateMyImgs="handleMyImgsUpdate"
            id="image"
            @update:modelValue="handleMyImgsUpdate"
          >
          </form_image_uploader>

          <form_input id="name" v-model="name" name="name" type="text">
            {{ $t("auth.name") }}
          </form_input>
<div v-if="nameValid" class="error-message">
                        {{ $t("validation.nameValid") }}
                      </div>

          <form_input id="email" v-model="email" name="email" type="email" icon>
            {{ $t("auth.email") }}
            <!-- <template #icon>
                            {{ $t("auth.optional") }}
                        </template> -->
          </form_input>

          <div class="form-group">
            <Dropdown
              v-model="selectedCity"
              variant="filled"
              :options="cities"
              optionLabel="name"
              :placeholder="$t('auth.city')"
              class="mb-2"
            />
          </div>

          <div class="form-group">
            <Dropdown
              v-model="selectedGender"
              variant="filled"
              :options="gengers"
              optionLabel="name"
              :placeholder="$t('auth.gender')"
              class="mb-2"
            />
          </div>

          <div class="form-group">
            <Dropdown
              v-model="selectedNatiolaity"
              variant="filled"
              :options="nationalities"
              optionLabel="name"
              :placeholder="$t('auth.nationality')"
              class="mb-2"
            />
          </div>

          <ui_btn mode="btn main_btn  mb-4 w-75 " type="submit">
            {{ $t("auth.save_changes") }}
          </ui_btn>
        </form>
      </div>
    </div>
  </transition>
</template>

<script setup>
// !** imports **!  //
import { useCities } from "@/composables/useCities";

/*************** data **************** */
const { t } = useI18n({ useScope: "global" });
const store = useAuthStore();
const gstore = useGlobalStore();
const user = ref({});
const { successToast, errorToast } = toastMsg();
const name = ref();
const phone = ref();
const email = ref();
const avatar = ref();
const cityId = ref();
const cityName = ref();
const selectedCity = ref({});
const selectedGender = ref({});
const selectedNatiolaity = ref();
const profile_form = ref(null);
const image = ref();
const { profile } = store;
const { cities, cities_loading, getCities } = useCities();
const nationalities = storeToRefs(gstore).nationalities;

const gengers = ref([{ name: t("auth.male") }, { name: t("auth.female") }]);
// validation 
const nameValid = ref(false);

const allValid = ref(false);
/*************** Methods **************** */
const handleMyImgsUpdate = (newImageUrl) => {
  image.value = newImageUrl;
};
const validateForm = () => {
  nameValid.value = !name.value.trim();
  allValid.value = !(
    nameValid.value 
  );

  return allValid.value;
};
const updateProfile = async () => {
  if (!validateForm()) {
    return;
  }
  const fd = new FormData(profile_form.value);
  fd.append("name", name.value);
  fd.append("email", email.value);
  fd.append("nationality_id", selectedNatiolaity.value.id);
  fd.append("city_id", selectedCity.value.id);
  fd.append(
    "gender",
    selectedGender.value.name === ("male" && "ذكر") ? "male" : "female"
  );
  fd.append("device_id", 12345);
  fd.append("device_type", "android");

  const res = await useAuthStore().profileHandler(fd);

  if (res.status === "success") {
    successToast(res.msg);
    useRouter().push({ path: "/auth/otp" });
  } else {
    errorToast(res.msg);
  }
};

/*************** Mounted **************** */
onBeforeMount(async () => {
  await getCities();
  if (!cities_loading.value) {
    cities.value = cities.value; // Use the fetched cities
  }
  gstore.get_nationalities();
  user.value = store.authUser;
  phone.value = user.value.phone;
  name.value = user.value.name;
  email.value = user.value.email;
  avatar.value = user.value.avatar;
  cityName.value = user.value.city_name;
  image.value = user.value.avatar;
  handleMyImgsUpdate(user.value.avatar);
  cityId.value = user.value.city_id;
  selectedCity.value = { id: cityId.value, name: cityName.value };
  if (user.value.gender === "female") {
    selectedGender.value = { name: t("auth.female") };
  } else {
    selectedGender.value = { name: t("auth.male") };
  }

  selectedNatiolaity.value = {
    id: user.value.nationality_id,
    name: user.value.nationality_name,
  };
  image.value = user.value.avatar;
});
// !** watch **!
watch(cities, (newVal) => {
  if (newVal && newVal.length) {
    cities.value = newVal;
  }
});
</script>
