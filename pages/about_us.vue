<template>
  <transition>
    <div>
      <ui_breadCrumb :main_page_route="$route.path">
        <template #main_page>
          {{ $t("pages.about_app") }}
        </template>
      </ui_breadCrumb>
      <ui_container>
        <ui_space>
          <div class="row justify-content-center">
            <div class="col-md-8">
              <div class="main_card into_pages_padding">
                <div v-if="loading">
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
                  <p class="text" v-html="about">
                  
                  </p>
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
/*************** DATA **************** */
const about = ref();
const axios = useApi();
const loading = ref(true);

/*************** Methods **************** */
const get_about = () => {
  axios.get("/about").then((res) => {
    if (res.data.key == "success") {
      about.value = res.data.data.about;
      loading.value = false;
    } else {
      console.log(res.data.msg);
    }
  });
};
onMounted(() => {
  get_about();
});
</script>
