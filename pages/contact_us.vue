<template>
  <transition>
    <div>
      <ui_breadCrumb :main_page_route="$route.path">
        <template #main_page>
          {{ $t("pages.contact_us") }}
        </template>
      </ui_breadCrumb>
      <ui_container>
        <ui_space>
          <div class="row justify-content-center">
            <div class="col-md-10">
              <div class="main_card mb-6">
                <div class="row justify-content-center">
                  <div class="col-lg-6 col-md-8">
                    <img
                      src="../assets/images/phone-pana.svg"
                      alt="contact"
                      loading="lazy"
                      class="contact_img"
                    />
                    <form @submit.prevent="contact_us">
                      <form_input v-model="phone" name="phone" type="number">
                        {{ $t("auth.phone_label") }}
                      </form_input>
                         <div v-if="phoneValidNum" class="error-message">
                        {{ $t("validation.phoneValid") }}
                      </div>
                      <form_input
                        id="name"
                        v-model="name"
                        name="name"
                        type="text"
                      >
                        {{ $t("auth.name") }}
                      </form_input>
                      <div v-if="nameValid" class="error-message">
                        {{ $t("validation.nameValid") }}
                      </div>

                      <form_input
                        id="subject"
                        v-model="subject"
                        name="subject"
                        type="text"
                      >
                        {{ $t("contact_us.subject") }}
                      </form_input>
                        <div v-if="subValid" class="error-message">
                        {{ $t("validation.subValid") }}
                      </div>

                      <form_input
                        id="message"
                        v-model="message"
                        name="message"
                        textarea
                      >
                        {{ $t("contact_us.message") }}
                      </form_input>
                         <div v-if="mesgValid" class="error-message">
                        {{ $t("validation.msgValide") }}
                      </div>
                      <div class="flex_center">
                        <shared_socials contact_us />
                      </div>
                      <ui_btn mode="btn main_btn w-50   mb-4" type="submit">
                        {{ $t("btn.send") }}
                      </ui_btn>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ui_space>
      </ui_container>
    
    </div>
  </transition>
</template>
<script setup>
const { t } = useI18n({ useScope: "global" });
/*************** DATA **************** */
const name = ref("");
const store = useAuthStore();
const { successToast, errorToast } = toastMsg();
const subject = ref("");
const message = ref("");
const phone = ref("");
const axios = useApi();
// validation 
const nameValid = ref(false);
const phoneValidNum = ref(false);
const subValid = ref(false);
const mesgValid = ref(false);
const allValid = ref(false);
/*************** Methods **************** */
const validateForm = () => {
  nameValid.value = !name.value.trim();
  phoneValidNum.value = !/^\d{9,10}$/.test(phone.value);
  subValid.value = !subject.value.trim();
  mesgValid.value = !message.value.trim();

  allValid.value = !(
    nameValid.value ||
    phoneValidNum.value ||
    subValid.value ||
    mesgValid.value
  );

  return allValid.value;
};
const contact_us = () => {
    if (!validateForm()) return;

  const fd = new FormData();
  fd.append("name", name.value);
  fd.append("phone", phone.value);
  fd.append("subject", subject.value);
  fd.append("message", message.value);
  fd.append("senderType", "user");
  axios.post("/contact-us", fd).then((res) => {
    if (res.data.key == "success") {
      successToast(res.data.msg);
      useRouter().push({ path: "/" });
    } else {
      errorToast(res.data.msg);
    }
  });
};
</script>
