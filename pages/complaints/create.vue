<template>
  <transition>
    <div>
      <ui_breadCrumb
        :main_page_route="`/orders/${orderId}`"
        :sub_page_route="$route.path"
      >
        <template #main_page>
          <span>{{ $t("pages.order_details") }}</span>
        </template>
        <template #sub_page>
          {{ $t("complaints.reason") }}
        </template>
      </ui_breadCrumb>
      <ui_container>
        <ui_space>
          <div class="row justify-content-center">
            <div class="col-md-10">
              <div class="main_card mb-6">
                <div class="row">
                  <div class="col-lg-8 col-md-8">
                    <form
                      @submit.prevent="report_order"
                      class="p-3"
                      ref="complaint"
                    >
                      <h5 class="font-bolder">
                        {{ $t("complaints.reports_data") }}
                      </h5>

                      <form_input
                        v-model="subject"
                        name="subject"
                        type="text"
                        start
                      >
                        {{ $t("complaints.reason") }}
                      </form_input>
                      <div v-if="reasonValid" class="error-message">
                        {{ $t("validation.complaint_reason") }}
                      </div>

                      <form_input
                        start
                        id="message"
                        v-model="message"
                        name="message"
                        textarea
                      >
                        {{ $t("complaints.report_details") }}
                      </form_input>
                      <div v-if="mesgValid" class="error-message">
                        {{ $t("validation.complaint_desc") }}
                      </div>
                      <div class="form-group">
                        <form_image_uploader
                          identifier
                          :IsMultible="true"
                          :newImages="images"
                          :modelValue="images"
                          name="images[]"
                          identifierId="image"
                          @update:modelValue="handleMyImgsUpdate"
                          @removeImage="removeImage"
                        >
                          {{ $t("complaints.all_images") }}
                        </form_image_uploader>
                      </div>
                      <div v-if="imagesValid" class="error-message">
                        {{ $t("validation.complaint_images") }}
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
const store = useAuthStore();
const { token } = storeToRefs(store);
const { successToast, errorToast } = toastMsg();
const axios = useApi();
const router = useRouter();
const gstore = useGlobalStore();
const { orderId } = storeToRefs(gstore);
// Form fields
const name = ref("");
const subject = ref("");
const message = ref("");
const complaint = ref("");
const images = ref([]);

// Validation flags
const phoneValidNum = ref(false);
const reasonValid = ref(false);
const mesgValid = ref(false);
const imagesValid = ref(false);
const allValid = ref(false);

// Handle updates from image uploader
const handleMyImgsUpdate = (val) => {
  images.value = Array.isArray(val) ? val : [val];
};

const removeImage = (index) => {
  images.value.splice(index, 1);
};

const validateForm = () => {
  reasonValid.value = !subject.value.trim();
  mesgValid.value = !message.value.trim();
  imagesValid.value = images.value.length === 0;
  allValid.value = !(
    phoneValidNum.value ||
    mesgValid.value ||
    imagesValid.value
  );

  return allValid.value;
};

const report_order = () => {
  if (!validateForm()) return;

  const fd = new FormData(complaint.value);
  fd.append("text", message.value);
  fd.append("subject", subject.value);
  fd.append("order_id", gstore.orderId);

  axios
    .post("/create-ticket", fd, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token.value}`,
      },
    })
    .then((res) => {
      if (res.data.key == "success") {
        successToast(res.data.msg);
        router.push({ path: "/complaints" });
      } else {
        errorToast(res.data.msg);
      }
    });
};
</script>
