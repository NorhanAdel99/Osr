<template>
  <transition>
    <div>
      <ui-breadCrumb :main_page_route="$route.path">
        <template #main_page>
          {{ $t("pages.complaints") }}
        </template>
      </ui-breadCrumb>
      <ui-space>
        <ui-container>
          <div class="row justify-content-center" v-if="loading">
            <div class="col-lg-5 col-md-6 mb-3" v-for="i in 4" :key="i">
              <ui-main-card link to="#">
                <div class="flex_between mb-3">
                  <div class="gap-1 flex_start">
                    <skeleton width="5rem" height="1.5rem"></skeleton>
                    :
                    <skeleton width="5rem" height="1.5rem"></skeleton>
                  </div>
                  <skeleton width="5rem" height="1.5rem"></skeleton>
                </div>
                <div class="flex_between">
                  <div class="gap-1 flex_start">
                    <skeleton width="5rem" height="1.5rem"></skeleton>
                    :
                    <skeleton width="5rem" height="1.5rem"></skeleton>
                  </div>
                  <skeleton width="7rem" height="1.5rem"></skeleton>
                </div>
              </ui-main-card>
            </div>
          </div>
          <div class="row justify-content-center" v-else>
            <div
              class="col-md-5"
              v-for="complaint in complaints"
              :key="complaint.id"
            >
              <ui-main-card
                class="mb-3"
                link
                :to="`/complaints/${complaint.id}`"
              >
                <div class="flex_between mb-3">
                  <h6 class="complaint_title">
                    <span> {{ $t("orders.order_num") }}</span
                    >:<span> {{ complaint.order_num }} </span>
                  </h6>
                  <div class="text-muted f-18 fw-500 ltr">{{ complaint.created_at }}</div>
                </div>
                <div class="flex_between">
                  <div class="text-muted f-18 fw-500">
                    <span> {{ $t("complaints.number") }}</span
                    >:<span> {{ complaint.id }} </span>
                  </div>
                  <div  :class="[complaint.status_text == 'open' ? 'main_color' : 'text-success' , 'status']">{{ complaint.status }}</div>
                </div>
              </ui-main-card>
            </div>
          </div>
          <div v-if="!loading && complaints.length == 0">
            <shared_noData>
              {{ $t("global.no_complaints") }}
            </shared_noData>
          </div>
        </ui-container>
      </ui-space>
    </div>
  </transition>
</template>
<script setup>
/*************** DATA **************** */
const loading = ref(true);
const complaints = ref([]);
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
  axios.get("/get-tickets", config).then((res) => {
    if (res.data.key == "success") {
      loading.value = false;
      complaints.value = res.data.data.tickets;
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
<style>
.complaint_title{
    font-size: 22px;
    font-weight: bolder;
}
.fw-500 {
  font-weight: 500
}
.ltr{
    direction: ltr

}
.status{
font-weight: 500;
font-size: 20px;
}
</style>