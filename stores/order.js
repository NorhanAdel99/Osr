import { defineStore } from "pinia";

// Axios
const axios = useApi();

export const useOrderStore = defineStore("order", {
  state: () => ({
    orderProducts: [],
    orderProvider: null,
    orderDelegate: null,
    orderCurrency: null,
    summary: {},
    provider_id: null,
  }),
  actions: {
    setOrder(products, provider, delegate, currency) {
      this.orderProducts = products;
      this.orderProvider = provider;
      this.orderDelegate = delegate;
      this.orderCurrency = currency;
    },

    async cart_inquiry(formData , config , provider_id) {
      const res = await axios.post("cart-inquiry" , formData , config);
      let status = res.data.key
      let msg = res.data.msg
      let data = res.data.data
      if (status == 'success') {
        this.summary = data
        this.provider_id = provider_id
        return { status: "success", msg: msg, data: data };
      } else if (status == 'needActive') {
        return { status: "needActive", msg: msg, data: data };
      } else {
        return { status: "fail", msg: msg, data: data };
      }
    },
  },
  persist: {
    storage: persistedState.cookiesWithOptions({
      sameSite: "strict",
    }),
  },
});
