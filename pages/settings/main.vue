<template>
  <transition>
    <div>
      <ui_breadCrumb :sub_page_route="$route.path" main_page_route="#">
        <template #sub_page>
          {{ page_name }}
        </template>
        <template #main_page>
          {{ $t("pages.settings") }}
        </template>
      </ui_breadCrumb>
      <ui_container>
        <ui_space>
          <div class="row justify-content-between">
            <div class="col-lg-3 col-md-4">
              <ui_settings_link
                :link="'/settings/main/edit_profile'"
                :icon="'user'"
              >
                {{ $t("pages.edit_profile") }}
              </ui_settings_link>
              <ui_settings_link
                link="/settings/main/change_phone/otp"
                :icon="'phone-volume'"
              >
                {{ $t("pages.change_phone") }}
              </ui_settings_link>
              <ui_settings_link
                :link="``"
                :icon="'xmark'"
                logout
                data-bs-toggle="modal"
                data-bs-target="#exampleModal"
                type="button"
              >
                {{ $t("auth.delete_account") }}
              </ui_settings_link>
            </div>
            <div class="col-lg-8 col-md-7">
              <div class="main_card mb-7">
                <NuxtPage />
              </div>
            </div>
          </div>
        </ui_space>
      </ui_container>
    </div>
  </transition>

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
          <div class="modal-body p-6">
            <img
              src="@/assets/images/rafiki.svg"
              alt=""
              class="dialog_img_delete"
            />
            <h3 class="font-bolder text-center text-dark mb-6 mt-2">
              {{ $t("auth.delete_account?") }}
            </h3>
            <div class="d-flex justify-content-center gap-2">
              <ui_btn mode="btn main_btn w-50" data-bs-dismiss="modal">
                {{ $t("btn.back_cancel") }}
              </ui_btn>
              <ui_btn
                mode="btn  btn-danger main_btn w-50"
                @click="delete_account"
              >
                {{ $t("btn.delete") }}
              </ui_btn>
            </div>
          </div>
         
        </div>
      </div>
    </div>
  </ClientOnly>
</template>
<script setup>
const { t } = useI18n({ useScope: "global" });

/*************** DATA **************** */
const page_name = ref("");
const route = useRoute();
const delete_account_modal = ref(false);
const store = useAuthStore();
const { successToast, errorToast } = toastMsg();

/*************** Methods **************** */
const delete_account = async () => {
  const res = await store.deleteAccountHandler();
  if (res.status == "success") {
    delete_account_modal.value = false;
    successToast(res.msg);
    navigateTo("/");
  } else {
    errorToast(res.msg);
  }
  localStorage.clear();
};
/*************** Mounted **************** */

watch(
  () => route.path,
  (newPath) => {
    // Get what's after '/settings/'
    const settingsSegment = newPath.split("/main/")[1];
    // Translate the name
    if (settingsSegment) {
      const pathSegments = settingsSegment.split("/"); // Split by "/"
      const lastSegment = pathSegments[pathSegments.length - 1]; // Get the last segment

      // Translate the last segment
      page_name.value = t(`pages.${lastSegment}`);
    } else {
      page_name.value = "";
    }
  },
  { immediate: true }
);
</script>
