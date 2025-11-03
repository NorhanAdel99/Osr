<template>
  <transition>
    <div>
      <ui-breadCrumb :main_page_route="$route.path">
        <template #main_page>
          {{ $t("pages.orders") }}
        </template>
        <template #sub_page>
          {{ $t("pages.order_details") }}
        </template>
        <template>
          <h6 class="mb-3 gray sub_title mb-3">
            {{ $t("pages.order_items") }}
          </h6>
        </template>
      </ui-breadCrumb>
      <ui-space>
        <ui-container>
          <div class="row justify-content-center">
            <div class="col-lg-8 col-md-10">
              <ui-main-card no_padding="true" v-if="loading" link>
                <div class="p-3">
                  <skeleton height="1rem" width="10rem"></skeleton>
                </div>
                <hr class="p-0 m-0" />
                <div class="p-3">
                  <div class="row">
                    <div class="col-6" v-for="i in 2" :key="i">
                      <skeleton
                        height="1rem"
                        width="8rem"
                        class="mb-3"
                      ></skeleton>
                      <skeleton height="1rem" width="5rem"></skeleton>
                    </div>
                    <div class="col-12">
                      <skeleton
                        height="1rem"
                        width="8rem"
                        class="mb-3 d-block"
                      ></skeleton>
                      <skeleton
                        height="1rem"
                        width="80%"
                        class="mb-3"
                      ></skeleton>
                      <skeleton
                        height="1rem"
                        width="8rem"
                        class="mb-3 d-block"
                      ></skeleton>
                      <div class="flex_start flex-wrap gap-2">
                        <skeleton
                          height="5rem"
                          width="5rem"
                          v-for="i in 4"
                          :key="i"
                        ></skeleton>
                      </div>
                    </div>
                  </div>
                </div>
              </ui-main-card>
              <ui-main-card class="p-0" link to="#" v-else no_padding>
                <h6 class="font-bolder p-3 f-18">
                  {{ $t("global.details") }}
                </h6>
                <hr class="p-0 m-0" />
                <div class="p-3">
                  <div class="row">
                    <div class="col-6">
                      <h6 class="mb-3 gray sub_title">
                        {{ $t("complaints.reason") }}
                      </h6>
                      <h6 class="mb-3 f-15">
                        {{ complaint_details.subject }}
                      </h6>
                    </div>
                    <div class="col-6">
                      <h6
                        class="mb-3 gray sub_title"
                        v-if="complaint_details.have_answer"
                      >
                        {{ $t("provider.name") }}
                      </h6>
                      <h6 class="mb-3 f-15">
                        {{ complaint_details.other_member_name }}
                      </h6>
                    </div>
                  </div>
                  <h6 class="mb-3 gray sub_title mb-3">
                    {{ $t("complaints.details") }}
                  </h6>
                  <h6 class="mb-3 f-15">
                    {{ complaint_details.text }}
                  </h6>
                  <h6 class="mb-3 gray sub_title mb-3">
                    {{ $t("complaints.images") }}
                  </h6>
                  <div
                    class="flex_center"
                    v-if="!complaint_details.images.length"
                  >
                    <shared_no_data>
                      {{ $t("product.no_imgs") }}
                    </shared_no_data>
                  </div>
                  <div class="flex_start flex-wrap gap-2" v-else>
                    <div
                      class="img_preview"
                      v-for="image in complaint_details.images"
                      :key="image.id"
                    >
                      <Image
                        :src="image.url"
                        alt="Image"
                        width="100"
                        height="100"
                        preview
                      />
                    </div>
                  </div>
                </div>
              </ui-main-card>
            </div>
          </div>
        </ui-container>
      </ui-space>
    </div>
  </transition>
</template>

<script setup>
/*************** DATA **************** */
const loading = ref(true);
const complaint_details = ref([]);
const axios = useApi();
const store = useAuthStore();
const token = storeToRefs(store).token;
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
/*************** Methods **************** */
const get_complaints = () => {
  axios
    .get(`/single-ticket?ticket_id=${useRoute().params.id}`, config)
    .then((res) => {
      if (res.data.key == "success") {
        loading.value = false;
        complaint_details.value = res.data.data.ticket;
      } else {
        console.log(res.data.msg);
      }
    });
};
/*************** Mounted **************** */

onMounted(() => {
  get_complaints();
});
</script>
