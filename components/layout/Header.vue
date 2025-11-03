<template>
  <transition>
    <header>
      <div class="upper_header">
        <ui_container>
          <div class="flex_between py-2 gap-2 flex-wrap">
            <shared_socials />

            <div class="flex_start gap-2">
              <lang />
              <NuxtLink
                class="text-dark"
                to="/auth/login"
                v-if="isLoggedIn == false"
              >
                <span>{{ $t("auth.login") }}</span>
                <span>/</span>
                <span>{{ $t("auth.new_login") }}</span>
              </NuxtLink>
              <profileDropdown v-else></profileDropdown>
            </div>
          </div>
        </ui_container>
      </div>
      <div class="header_content">
        <div class="container">
          <div class="flex_between py-4">
            <NuxtLink to="/" class="d-block">
              <img
                src="@/assets/images/logo.svg"
                alt="logo"
                loading="lazy"
                class="logo"
              />
            </NuxtLink>
            <ul class="header_nav ms-30" :class="{ active: navLinksActive }">
              <li>
                <NuxtLink to="/">
                  <img
                    src="@/assets/images/menu/Home.png"
                    alt="home_icon"
                    class="img_icon"
                  />
                  {{ $t("home.home") }}
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/offers">
                  <img
                    src="@/assets/images/menu/Notebook.png"
                    alt="home_icon"
                    class="img_icon"
                  />
                  {{ $t("home.offers") }}
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/cart">
                  <img
                    src="@/assets/images/menu/Cart.png"
                    alt="home_icon"
                    class="img_icon"
                  />
                  {{ $t("pages.cart") }}
                </NuxtLink>
              </li>
              <li >
                <NuxtLink @click="check_auth($event)" to="/favourite">
                  <img
                    src="@/assets/images/menu/Heart.png"
                    alt="home_icon"
                    class="img_icon"
                  />
                  {{ $t("home.favourite") }}
                </NuxtLink>
              </li>
              <li>
                <NuxtLink to="/contact_us">
                  <img
                    src="../../assets/images/menu/letter.png"
                    alt="home_icon"
                    class="img_icon"
                  />
                  {{ $t("home.contact_us") }}
                </NuxtLink>
              </li>
            </ul>
            <div class="d-flex align-items-center grow-1">
              <NuxtLink
                to="/search"
                class="position-relative flex_between gap-2 z-10 search_input ms-30"
              >
                <div class="ms-1">
                  {{ $t("pages.search") }}
                </div>
                <div class="input_icon">
                  <img src="@/assets/images/Magnifer.svg" alt="search" class="img_icon "/>
                </div>
              </NuxtLink>
              <NuxtLink to="/notifications" class="notification ms-30">
                <img
                  src="@/assets/images/notification.svg"
                  loading="lazy"
                  alt="notification"
                  class="notification_icon"
                />
                <div class="notification_count" v-if="Count > 0">
                  <span>{{ Count }}</span>
                </div>
              </NuxtLink>

              <div
                class="main_menu burger-icon wh-color .ms-30"
                @click="handleClick"
                :class="{ active: navBtnActive }"
              >
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div
                class="nav-overlay"
                @click="handleOverlayClick"
                :class="{ show: navOverlayShow }"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  </transition>
</template>
<script setup>
const store = useAuthStore();
const { isLoggedIn } = storeToRefs(store);
const navBtnActive = ref(false);
const navLinksActive = ref(false);
const navOverlayShow = ref(false);
const isActive = ref(false);
const route = useRoute();
const { errorToast  } = toastMsg();
const { t } = useI18n({ useScope: "global" });
const handleClick = () => {
  navBtnActive.value = true;
  navLinksActive.value = true;
  navOverlayShow.value = true;
};

const handleOverlayClick = () => {
  navBtnActive.value = false;
  navLinksActive.value = false;
  navOverlayShow.value = false;
};
// !** computed **!
const Count = computed(() => {
  if (process.client) {
    return store.isCount;
  }
});
// !** Methods **!
const check_auth = (event) => {
  if (isLoggedIn.value == false) {
    errorToast(t("home.Please_login_to_access_this_page"));
    setTimeout(() => {
      navigateTo("/auth/login");
    }, 3000)
  event.preventDefault();

  }else{
   return
  }
}
// !** Watch **!
watch(
  () => route.path,
  (newPath, oldPath) => {
    store.GetCount();
  }
);
// !** Mounted **!
onMounted(() => {
  store.GetCount();
});
</script>
