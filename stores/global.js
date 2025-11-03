// store/global.js
import { defineStore } from "pinia";
const { response } = responseApi();
const axios = useApi();

export const useGlobalStore = defineStore("global", {
  id: 'global',
  state: () => ({
    nationalities: [],
    product_categories: [],
    product_category_id: 1,
    category_id : null,
    type:'top_rated',
    search: '',
    menu_id: 'all',
    order_type: "open",
    order_status: "normal",
    page_name: "",
    mac_address:'',
    store_id: null,
    total: 0,
    lat: null,
    lng: null,
    provider_id: null,
    orderId: null
  }),
  actions: {
    updateGMacAddress (val) {
      this.mac_address = val
    },
    async get_product_categories() {
      const res = await axios.get('product-categories');
      if (res.data.key === 'success') {
        this.product_categories = res.data.data.productCategories;
      } else {
        console.log(res.data.msg);
      }
    },
  async get_nationalities() {
      const res = await axios.get('nationalities');
      if (res.data.key === 'success') {
        this.nationalities = res.data.data;
      } else {
        console.log(res.data.msg);
      }
    },
     set_store_id (id) {
      this.store_id = id
    },
     set_product_category_id (id) {
      this.product_category_id = id
    },
    set_total (total) {
      this.total = total
    },
    set_category_id (id) {
      this.category_id = id
    },
    set_provider_search_type (type) {
      this.type = type
    },
    set_serach (search) {
      this.search = search
    },
    set_menu_id (id) {
      this.menu_id = id
    },
    set_order_type (type) {
      this.order_type = type
    },
    set_order_status (status) {
      this.order_status = status
    },
    set_page_name (name) {
      this.page_name = name
    },
    set_address (lat , lng) {
      this.lat  = lat
      this.lng = lng
    },
    set_provider_id (id) {
      this.provider_id = id
    },
    set_orderId (id) {
      this.orderId = id
    }
  },

  persist: {
    storage: persistedState.cookiesWithOptions({
      sameSite: "strict",
    }),
  },
});
