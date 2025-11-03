<template>
  <transition>
    <footer>
      <div class="container">
        <div class="row align-items-start justify-content-between">
          <div class="col-lg-2 col-md-3 col-sm-6">
            <img
              src="@/assets/images/logo.svg"
              alt=""
              class="footer_logo mb-4 d-block mx-auto" 
            />
            <div v-if="loading">
              <skeleton
                width="100%"
                height="1rem"
                class="mb-4"
                v-for="i in 2"
                :key="i"
              ></skeleton>
            </div>
            <p class="mb-4 footer_txt" v-else>
              {{ footer_text }}
            </p>
          </div>
          <div class="col-lg-2 col-md-3 col-sm-6">
            <ul>
              <li>
                <h6 class="font-bold main_color mb-4 footer_title">
                  {{ $t("home.Quick_links") }}
                </h6>
              </li>
              <li>
                <NuxtLink to="/" class="footer_link d-block mb-4">
                  <img
                    src="@/assets/images/menu/home.png"
                    alt="home_icon"
                    class="img_icon"
                  />
                  <span>{{ $t("home.home") }}</span>
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/favourite" class="footer_link d-block mb-4">
                  <img
                    src="@/assets/images/menu/Heart.png"
                    alt="home_icon"
                    class="img_icon"
                  />
                  <span>
                    {{ $t("home.favourite") }}
                  </span>
                </NuxtLink>
              </li>
              <li>
                <NuxtLink class="footer_link d-block mb-4" to="/contact_us">
                  <img
                    src="@/assets/images/menu/letter.png"
                    alt="home_icon"
                    class="img_icon"
                  />
                  <span>{{ $t("home.contact_us") }}</span>
                </NuxtLink>
              </li>
              <li>
                <NuxtLink
                  to="/terms_and_conditions"
                  class="footer_link d-block mb-4"
                >
                  <img
                    src="@/assets/images/Notebook.svg"
                    alt="home_icon"
                    class="img_icon"
                  />

                  <span>
                    {{ $t("home.terms_and_conditions") }}
                  </span>
                </NuxtLink>
              </li>
            </ul>
          </div>
          <div class="col-lg-2 col-md-3 col-sm-6">
            <h6 class="font-bold main_color mb-4 footer_title">
              {{ $t("home.sections") }}
            </h6>
            <div v-if="loading">
              <skeleton
                width="40%"
                height="1rem"
                class="mb-4"
                v-for="i in 4"
                :key="i"
              ></skeleton>
            </div>
            <ul class="contain_categories">
              <li v-for="category in categories" :key="category.id">
                <NuxtLink
                  class="footer_link d-block mb-4"
                  :to="`/providers/${category.id}`"
                >
                  {{ category.name }}
                </NuxtLink>
              </li>
            </ul>
          </div>
          <div class="col-lg-2">
            <ul>
              <li>
                <h6 class="font-bold main_color mb-50">
                  {{ $t("home.contact_information") }}
                </h6>
              </li>
              <li>
                <SharedSocials />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  </transition>
</template>
<script setup>
// !** imports **! //
import { useHome } from "@/composables/useHome";
/*************** DATA **************** */
const store = useAuthStore();
const gstore = useGlobalStore();
const isLoggedIn = ref();
const { successToast, errorToast } = toastMsg();
const categories = ref([]);
const { home, home_loading, getHome } = useHome();
const loading = ref(true);  // Local loading state for component
const { t } = useI18n({ useScope: "global" });
const footer_text = ref("");
/*************** Methods **************** */
const check_auth = () => {
  isLoggedIn.value = store.isLoggedIn;
  if (isLoggedIn.value == false) {
    errorToast(t("home.Please_login_to_access_this_page"));
  } else if (isLoggedIn.value == true) {
    navigateTo("/categories/3");
  }
};



/* !** Mounted **! */
onBeforeMount(async () => {
  try {
    await getHome();  // Fetch home data from the composable
    loading.value = home.value.length === 0 ? true : false;
    if (home.value.length != 0 && home.value[1]?.categories) {
      categories.value = home.value[1].categories;
      footer_text.value = home.value.website_banner.footer_text;
    } else {
     return
    }
  } catch (error) {
    console.error("Error fetching home data:", error);
    loading.value = false;
  }
});

/* !** Watch **! */
watch(home, (newHomeValue) => {
  // If the new home data is available, set loading to false
  if (home.value && newHomeValue ) {
    loading.value = false;
    home.value = newHomeValue;
    categories.value = home.value[1].categories;
    footer_text.value = home.value.website_banner.footer_text;
    loading.value = false;
  }
});
</script>
<style scoped>
.contain_categories {
  max-height: 150px;
  overflow: auto;
}

</style>
