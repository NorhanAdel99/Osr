<template>
  <main>
    <div class="contain_tabs mb-4">
      <div
        v-if="type == 'menu' && tabs_data.length != 0"
        :class="[type == 'menu' && menu_id == 'all' ? 'active' : '', 'tab md' ,
          (product_category_id == 'all' && type == 'menu' && menu_id == 'all') ? 'disabled' : '',

         ]"
        @click="set_id('all')"
      >
        {{ $t("global.all") }}
      </div>
      <div
        :class="[
          (tab.id == product_category_id && type == 'products') ||
          (tab.id == menu_id && type == 'menu' && product_category_id !== 'all')
            ? 'active'
            : '',

          'tab',
          type == 'menu' ? 'md' : '',
          (product_category_id == 'all' && type == 'menu' ) ? 'disabled' : ''

        

        ]"
        v-for="tab in tabs_data"
        :key="tab"
        @click="set_id(tab.id)"
      >
        {{ tab.name }}
      </div>

    </div>
  </main>
</template>

<script setup>
// !** props **! //
const props = defineProps({
  mode: {
    type: String,
    default: "",
  },
  tabs_data: {
    type: Array,
    default: () => [],
  },
  type: {
    type: String,
    default: "products",
  },
});
const gstore = useGlobalStore();
const { product_category_id } = storeToRefs(gstore);
const { menu_id } = storeToRefs(gstore);
// !** data **! //

// !** methods **! //
const set_id = (id) => {
  if (props.type == "products") {
    gstore.set_product_category_id(id);
    if (id == "all") {
      gstore.set_menu_id("all");
    }
  } else if (props.type == "menu") {
    if (product_category_id.value == "all") {
      return;
    } else {
      gstore.set_menu_id(id);
    }
  }
};
</script>

