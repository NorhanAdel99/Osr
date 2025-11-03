<template>
  <transition>
    <div class="contain_breabcrumb">
      <div class="container">
        <div class="flex_between flex-wrap gap-3">
          <nav aria-label="breadcrumb" class="nav_breadcrumb">
            <ol class="breadcrumb">
              <li class="breadcrumb-item">
                <NuxtLink to="/">
                  <img
                    src="@/assets/images/menu/Home.png"
                    alt="home_icon"
                    class="img_icon"
                  />
                </NuxtLink>
              </li>
              <li class="breadcrumb-item">
                <NuxtLink :to="main_page_route">
                  <slot name="main_page"></slot>
                </NuxtLink>
              </li>
              <li class="breadcrumb-item" v-if="sub_page_route != '/'">
                <NuxtLink :to="sub_page_route">
                  <slot name="sub_page"></slot>
                </NuxtLink>
              </li>
            </ol>
          </nav>
        
          <div v-if="filter_provider" class="flex_start gap-2">
            <div class="position-relative">
              <input
                type="search"
                class="serach_input sm"
                v-model="search"
                @input="set_serach"
                :placeholder="$t('search.search_with_provider_name')"
              />
              <div class="icon_serach">
                  <img src="@/assets/images/Magnifer.svg" alt="search" class="img_icon "/>
                </div>
            </div>
            <shared_filter />
          </div>
          <NuxtLink to="/complaints/create" v-if="report" class="report ">
            <font-awesome-icon :icon="['fas', 'flag']" />
            <span>
              {{ $t("global.report") }}
            </span>
          </NuxtLink>
        </div>
      </div>
    </div>
  </transition>
</template>
<script setup>
// !** Props **! //
const props = defineProps({
  main_page_route: {
    type: String,
    default: "/",
  },
  sub_page_route: {
    type: String,
    default: "/",
    required: false,
  },
  filter_provider: {
    type: Boolean,
    default: false,
  },
  report:{
    type: Boolean,
    default: false,
    required: false,
  }
});
// !** Data **! //
const search = ref("");
const gstore = useGlobalStore();

// !** Methods **! //
const set_serach = () => {
  gstore.set_serach(search.value);
}
</script>
<style scoped>
.contain_breabcrumb {
  padding: 20px 0;
  border-top: 1px solid #d7d6d6;
  border-bottom: 1px solid #d7d6d6;
  background: #f8f8f8;
}
nav.nav_breadcrumb {
  background-color: transparent;
}
.report{
 background: #BE1622;
    padding: 9px 30px;
    border-radius: 30px;
    color: #fff;
    font-weight: bold;
    cursor: pointer;
    font-size: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
}
</style>
