<template>
  <transition>
    <div>
      <ui-breadCrumb
        :main_page_route="$route.path"
      >
        <template #main_page>
          {{ $t("pages.terms_and_conditions") }}
        </template>
      </ui-breadCrumb>
      <ui-container>
        <ui-space>
          <div class="row justify-content-center">
            <div class="col-md-8">
              <div class="main_card  into_pages_padding">
                <div v-if="loading" class="">
                  <skeleton
                    height="10rem"
                    width="15rem"
                    class="mb-3 mx-auto"
                  ></skeleton>

                  <skeleton
                    height="1rem"
                    width="100%"
                    v-for="i in 5"
                    :key="i"
                    class="mb-3"
                  ></skeleton>
                </div>
                <div v-else>
                  <img
                    src="../assets/images/data.svg"
                    alt="contact"
                    loading="lazy"
                    class="data_desc_img mb-3 mx-auto d-block"
                  />
                  <p class="text" v-html="terms_and_conditions">
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ui-space>
      </ui-container>
    </div>
  </transition>
</template>
<script setup>
/*************** DATA **************** */
const terms_and_conditions = ref();
const axios = useApi();
const loading = ref(true);

/*************** Methods **************** */
const get_terms = () => {
  axios.get("/terms").then((res) => {
    if (res.data.key == "success") {
      terms_and_conditions.value = res.data.data.terms;
      loading.value = false;
    } else {
      console.log(res.data.msg);
    }
  });
};
onMounted(() => {
  get_terms();
});
</script>
