<template>
  <transition>
    <div>
      <ui_breadCrumb :main_page_route="$route.path">
        <template #main_page>
          {{ $t("pages.profile") }}
        </template>
      </ui_breadCrumb>
      <ui_container>
        <ui_space>
          <div class="row justify-content-center">
            <div class="col-md-6">
              <ui_mainCard>
                <div class="row" v-if="loading">
                  <div class="col-12">
                    <Skeleton
                      shape="circle"
                      size="5rem"
                      class="mb-4"
                    ></Skeleton>
                  </div>
                  <div class="col-md-6" v-for="i in 6" :key="i">
                    <skeleton width="25%" height="1rem" class="mb-2"></skeleton>
                    <skeleton
                      width="30%"
                      height="1.5rem"
                      class="mb-4"
                    ></skeleton>
                  </div>
                </div>
                <div class="row" v-else>
                  <div class="col-12">
                    <img
                      :src="profile.avatar"
                      class="profile_img mb-3 lg"
                      alt="base-image-input"
                      loading="lazy"
                    />
                  </div>
                  <div class="col-md-6">
                    <div class="profile_label mb-2">
                      {{ $t("auth.phone_label") }}
                    </div>
                    <h6 class="profile_data mb-3">
                      {{ profile.phone }}
                    </h6>
                  </div>
                  <div class="col-md-6">
                    <div class="profile_label mb-2">
                      {{ $t("auth.name") }}
                    </div>
                    <h6 class="profile_data mb-4">
                      {{ profile.name }}
                    </h6>
                  </div>
                  <div class="col-md-6">
                    <div class="profile_label mb-2">
                      {{ $t("auth.email") }}
                    </div>
                    <h6 class="profile_data mb-4">
                      {{ profile.email }}
                    </h6>
                  </div>
                  <div class="col-md-6">
                    <div class="profile_label mb-2">
                      {{ $t("auth.nationality") }}
                    </div>
                    <h6 class="profile_data mb-4">
                      {{ profile.nationality_name }}
                    </h6>
                  </div>
                  <div class="col-md-6">
                    <div class="profile_label mb-2">
                      {{ $t("auth.gender") }}
                    </div>
                    <h6
                      class="profile_data mb-4"
                      v-if="profile.gender == 'female'"
                    >
                      {{ $t("auth.gender_female") }}
                    </h6>
                    <h6 class="profile_data mb-4" v-else>
                      {{ $t("auth.gender_male") }}
                    </h6>
                  </div>
                  <div class="col-md-6">
                    <div class="profile_label mb-2">
                      {{ $t("auth.city") }}
                    </div>
                    <h6 class="profile_data mb-4">
                      {{ profile.city_name }}
                    </h6>
                  </div>
                </div>
              </ui_mainCard>
            </div>
          </div>
        </ui_space>
      </ui_container>
    </div>
  </transition>
</template>
<script setup>
/*************** DATA **************** */
const profile = ref(null);
const { successToast, errorToast } = toastMsg();
const axios = useApi();
const store = useAuthStore();
const token = storeToRefs(store).token;
const loading = ref(true);
/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */
const get_profile = async () => {
  await axios
    .get("/profile/show", {
      headers: { Authorization: `Bearer ${token.value}` },
    })
    .then((res) => {
      if (res.data.key === "success") {
        profile.value = res.data.data.user;
        loading.value = false;
      } else {
        loading.value = false;
        errorToast(res.data.msg);
      }
    });
};
/*************** Mounted **************** */
onMounted(() => {
  get_profile();
});
</script>
<style>
.profile_label {
  font-weight: 400;
  font-size: 18px;
  line-height: 28px;
  letter-spacing: 0%;
  text-align: right;
 color: #747474;

}
.profile_data{
font-weight: 600;
font-size: 20px;
line-height: 28px;
letter-spacing: 0%;
vertical-align: middle;

}
</style>
