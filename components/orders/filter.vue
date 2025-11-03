<template>
  <!-- @click="dropdownToggle" -->
  <div class="">
    <div v-if="isDropdownOpen" class="overlay" @click="closeDropdown"></div>

    <div>
      <div
        class="dropdown-toggle lang"
        type="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
        @click="toggleDropdown"
      >
        <div class="f-15 main_color font-bold">
          {{ $t("orders.order_type") }}
          <font-awesome-icon :icon="['fas', 'chevron-down']" />
        </div>
      </div>
      <div class="dropdown">
        <ul
          :class="[
            'dropdown-menu dropdown_menu_lang-dropdown lg animate__animated',
            isDropdownOpen ? 'animate__backInDown' : 'animate__backOutUp',
            { show: isDropdownOpen },
          ]"
          v-if="isDropdownOpen"
        >
          <li class="font-bold text-center mb-2">
            {{ $t("orders.order_type") }}
          </li>
          <li>
            <div class="dropdown-item mb-2">
              <input
                type="radio"
                name="lang"
                id="normal"
                class="CheckInput"
                hidden
                :checked="order_status === 'normal'"
              />
              <label
                for="normal"
                @click="toggleType('normal', $event)"
                :class="[
                  { active: order_status == 'normal' },
                  'containCheckShape',
                ]"
              >
                <div>
                  {{ $t("orders.normal") }}
                </div>
                <div class="contain_radio">
                  <span></span>
                </div>
              </label>
            </div>
          </li>
          <li>
            <div class="dropdown-item mb-2">
              <input
                type="radio"
                name="scheduled"
                id="scheduled"
                hidden
                :checked="order_status === 'scheduled'"
                class="CheckInput"
              />
              <label
                for="scheduled"
                @click="toggleType('scheduled', $event)"
                :class="[
                  { active: order_status === 'scheduled' },
                  'containCheckShape',
                ]"
              >
                <div>{{ $t("orders.scheduled") }}</div>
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
                @click="confirm_change_Type($event)"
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
const { order_status } = storeToRefs(gstore);
const isDropdownOpen = ref(false);
// toggleLang
const toggleType = (newType, event) => {
  event.stopPropagation(); // Prevent dropdown from closing
  order_status.value = newType;
};
const confirm_change_Type = (event) => {
  event.stopPropagation();
  gstore.set_order_status(order_status.value);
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
