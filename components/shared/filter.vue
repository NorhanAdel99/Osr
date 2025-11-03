<template>
  <!-- @click="dropdownToggle" -->
  <div class="">
    <!-- Custom Overlay -->
    <div
      v-if="dropdownOpen"
      class="dropdown-overlay"
      @click="() => document.activeElement?.blur()"
    ></div>
    <div>
      <div
        class="dropdown-toggle lang"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        <div class="filter_box">
          <img
            src="@/assets/images/filter.svg"
            alt="filter"
            loading="lazy"
            class="filter_icon"
          />
        </div>
      </div>
      <div class="dropdown">
        <ul class="dropdown-menu dropdown_menu_lang dropdown_menu_filter">
          <li class="font-bold text-center mb-3">
            <h4 class="font-bolder">
              {{ $t("provider.filter") }}
            </h4>
          </li>
          <li>
            <div class="dropdown-item">
              <input
                type="radio"
                name="lang"
                id="top_rated"
                class="CheckInput"
                hidden
                :checked="type === 'top_rated'"
              />
              <label
                for="top_rated"
                @click="toggleType('top_rated', $event)"
                :class="[{ active: type == 'top_rated' }, 'containCheckShape']"
              >
                <div>
                  {{ $t("provider.top_rated") }}
                </div>
                <div class="contain_radio">
                  <span></span>
                </div>
              </label>
            </div>
          </li>
          <li>
            <div class="dropdown-item">
              <input
                type="radio"
                name="lang"
                id="latest"
                hidden
                :checked="type === 'latest'"
                class="CheckInput"
              />
              <label
                for="latest"
                @click="toggleType('latest', $event)"
                :class="[{ active: type === 'latest' }, 'containCheckShape']"
              >
                <div>{{ $t("provider.latest") }}</div>
                <div class="contain_radio">
                  <span></span>
                </div>
              </label>
            </div>
          </li>
          <li>
            <div class="dropdown-item">
              <input
                type="radio"
                name="lang"
                id="nearest"
                hidden
                :checked="type === 'nearest'"
                class="CheckInput"
              />
              <label
                for="nearest"
                @click="toggleType('nearest', $event)"
                :class="[{ active: type === 'latest' }, 'containCheckShape']"
              >
                <div>{{ $t("provider.nearest") }}</div>
                <div class="contain_radio">
                  <span></span>
                </div>
              </label>
            </div>
          </li>
          <li>
            <div class="dropdown-item">
              <input
                type="radio"
                name="lang"
                id="best_seller"
                hidden
                :checked="type === 'best_seller'"
                class="CheckInput"
              />
              <label
                for="best_seller"
                @click="toggleType('best_seller', $event)"
                :class="[
                  { active: type === 'best_seller' },
                  'containCheckShape',
                ]"
              >
                <div>{{ $t("provider.best_seller") }}</div>
                <div class="contain_radio">
                  <span></span>
                </div>
              </label>
            </div>
          </li>
          <li class="font-bold text-center">
            <div class="dropdown-item">
              <ui_btn
                mode="btn main_btn w-100"
                @click="confirm_change_Type()"
              >
                {{ $t("btn.certain") }}
              </ui_btn>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
<script setup>
const gstore = useGlobalStore();
const { type } = storeToRefs(gstore);
const dropdownOpen = ref(false);
let observer = null;

const toggleType = (newType, event) => {
  event.stopPropagation();
  type.value = newType;
};
const confirm_change_Type = () => {
  // event.stopPropagation();
  gstore.set_provider_search_type(type.value);
};

onMounted(() => {
  const dropdownMenu = document.querySelector(".dropdown-menu");

  if (!dropdownMenu) return;

  observer = new MutationObserver(() => {
    // This will update dropdownOpen when "show" class is added/removed
    dropdownOpen.value = dropdownMenu.classList.contains("show");
  });

  observer.observe(dropdownMenu, {
    attributes: true,
    attributeFilter: ["class"],
  });
});

onBeforeUnmount(() => {
  observer?.disconnect();
});
</script>
<style>
.dropdown-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.4);
  z-index: 900; /* Just below Bootstrap's dropdown (z-index 1050) */
}
</style>
