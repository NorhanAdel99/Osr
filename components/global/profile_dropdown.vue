<template>
  <div class="dropdown profile_dropdown">
    <div v-if="isDropdownOpen" class="overlay" @click="closeDropdown"></div>
    <div
      v-if="authUser"
      data-bs-toggle="dropdown"
      aria-expanded="false"
      @click="toggleDropdown"
    >
      <div class="desktop pointer flex_start gap-1">
        <img
          :src="authUser.avatar"
          alt="profile"
          loading="lazy"
          class="dropdown_profile"
        />
        <span>{{ authUser.name }}</span>
        <img
          src="@/assets/images/Vector.svg"
          alt="vector"
          loading="lazy"
          class="arrow_icon"
        />
      </div>
      <div class="mobile"></div>
    </div>

    <ul
      class="dropdown-menu custom-dropdown"
      :class="[
        'animate__animated',
        isDropdownOpen ? 'animate__backInDown' : 'animate__backOutUp',
        { show: isDropdownOpen },
      ]"
      v-if="isDropdownOpen"
    >
      <li>
        <NuxtLink class="dropdown-item flex_between" to="/profile">
          <div>
            <img
              src="../../assets/images/User.png"
              alt="profile"
              class="img_icon"
            />
            <span>{{ $t("home.information") }}</span>
          </div>
          <img
            src="@/assets/images/arrow_left.png"
            alt="profile"
            class="img_icon m-0"
          />
        </NuxtLink>
      </li>

      <li>
        <NuxtLink class="dropdown-item flex_between" to="/settings/main">
          <div>
            <img
              src="@/assets/images/menu/Settings.png"
              alt="profile"
              class="img_icon"
            />
            <span>{{ $t("home.settings") }}</span>
          </div>
          <img
            src="@/assets/images/arrow_left.png"
            alt="profile"
            class="img_icon m-0"
          />
        </NuxtLink>
      </li>
      <li>
        <NuxtLink class="dropdown-item flex_between" to="/wallet">
          <div>
            <img
              src="@/assets/images/menu/Settings.png"
              alt="profile"
              class="img_icon"
            />
            <span>{{ $t("home.wallet") }}</span>
          </div>
          <img
            src="@/assets/images/arrow_left.png"
            alt="profile"
            class="img_icon m-0"
          />
        </NuxtLink>
      </li>
      <li>
        <NuxtLink class="dropdown-item flex_between" to="/orders">
          <div>
            <img
              src="@/assets/images/menu/Settings.png"
              alt="profile"
              class="img_icon"
            />
            <span>{{ $t("pages.orders") }}</span>
          </div>
          <img
            src="@/assets/images/arrow_left.png"
            alt="profile"
            class="img_icon m-0"
          />
        </NuxtLink>
      </li>
      <li>
        <NuxtLink class="dropdown-item flex_between" to="/saved_addresses">
          <div>
            <img
              src="@/assets/images/menu/Document.png"
              alt="profile"
              class="img_icon"
            />
            <span>{{ $t("pages.saved_addresses") }}</span>
          </div>
          <img
            src="@/assets/images/arrow_left.png"
            alt="profile"
            class="img_icon m-0"
          />
        </NuxtLink>
      </li>
      <li>
        <NuxtLink class="dropdown-item flex_between" to="/complaints">
          <div>
            <img
              src="@/assets/images/menu/Document.png"
              alt="profile"
              class="img_icon"
            />
            <span>{{ $t("home.complaints") }}</span>
          </div>
          <img
            src="@/assets/images/arrow_left.png"
            alt="profile"
            class="img_icon m-0"
          />
        </NuxtLink>
      </li>
      <li>
        <NuxtLink class="dropdown-item flex_between" to="/about_us">
          <div>
            <img
              src="@/assets/images/menu/Document.png"
              alt="profile"
              class="img_icon"
            />
            <span>{{ $t("pages.about_app") }}</span>
          </div>
          <img
            src="@/assets/images/arrow_left.png"
            alt="profile"
            class="img_icon m-0"
          />
        </NuxtLink>
      </li>
      <li>
        <NuxtLink class="dropdown-item flex_between" to="/terms_and_conditions">
          <div>
            <img
              src="@/assets/images/menu/Document.png"
              alt="profile"
              class="img_icon"
            />
            <span>{{ $t("home.terms_and_conditions") }}</span>
          </div>
          <img
            src="@/assets/images/arrow_left.png"
            alt="profile"
            class="img_icon m-0"
          />
        </NuxtLink>
      </li>
      <li>
        <div
          class="dropdown-item text-danger flex_between cursor-pointer"
          @click="logout"
        >
          <div>
            <img
              src="@/assets/images/Logout.png"
              alt="profile"
              class="img_icon"
            />
            <span>{{ $t("home.logout") }}</span>
          </div>
          <img
            src="@/assets/images/arrow_left.png"
            alt="profile"
            class="img_icon m-0"
          />
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
const store = useAuthStore();
const { authUser } = storeToRefs(store);
const { successToast, errorToast } = toastMsg();
const { t } = useI18n({ useScope: "global" });
const isDropdownOpen = ref(false);
const logout = async () => {
  const res = await store.handelLogout();
  if (res.status == "success") {
    useRouter().push({ path: "/auth/login" });
    successToast(t("auth.logout_success"));
  } else {
    errorToast(res.msg);
  }
  localStorage.clear();
};
const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
};

const closeDropdown = () => {
  isDropdownOpen.value = false;
};

const route = useRoute();

watch(
  () => route.fullPath,
  (newPath, oldPath) => {
    isDropdownOpen.value = false;
  }
);
</script>

<style>
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.8); /* black transparent */
  z-index: 998; /* just below dropdown */
  cursor: pointer;
  transition: all 0.3s ease-in-out;
}
.dropdown-menu.custom-dropdown {
  padding: 45px 20px;
  right: 0;
  width: 19rem !important;
  @media (max-width: 768px) {
    width: 15rem !important;
    padding: 10px 0;
  }
  @media (max-width: 425px) {
    width: 13rem !important;
    padding: 10px 0;
  }
}
</style>
