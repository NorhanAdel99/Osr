<template>
  <transition>
    <div>
      <ui_breadCrumb :main_page_route="$route.path">
        <template #main_page>
          {{ $t("pages.orders") }}
        </template>
      </ui_breadCrumb>
      <ui_container>
        <ui_space>
          <div class="row justify-content-center">
            <div class="col-md-10">
              <div class="flex_between mb-4 gap-4 flex-wrap">
                <div class="contain_tabs">
                  <div
                    :class="[order_type == 'open' ? 'active tab sm' : 'tab sm']"
                    @click="set_order_type('open')"
                  >
                    {{ $t("orders.new") }}
                  </div>
                  <div
                    :class="[
                      order_type == 'inprogress' ? 'active tab sm' : 'tab sm',
                    ]"
                    @click="set_order_type('inprogress')"
                  >
                    {{ $t("orders.current") }}
                  </div>
                  <div
                    :class="[
                      order_type == 'finished' ? 'active tab sm' : 'tab sm',
                    ]"
                    @click="set_order_type('finished')"
                  >
                    {{ $t("orders.finished") }}
                  </div>
                  <div
                    :class="[
                      order_type == 'closed' ? 'active tab sm' : 'tab sm',
                    ]"
                    @click="set_order_type('closed')"
                  >
                    {{ $t("orders.cancelded") }}
                  </div>
                </div>
                <div class="mx-xs-auto">
                  <orders_filter />
                </div>
              </div>

              <orders_all :loading="loading" :orders="orders"></orders_all>
            </div>
          </div>
        </ui_space>
      </ui_container>
    </div>
  </transition>
</template>
<script setup>
// !** data **!
const gstore = useGlobalStore();
const orders = ref([])
const loading = ref(true)
const store = useAuthStore();
const { token } = storeToRefs(store);
const { order_status } = storeToRefs(gstore);
const { order_type } = storeToRefs(gstore);
const axios = useApi();
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
}
}
// !** Methods **!
// !** Set order type **!
const set_order_type = (type) => {
  gstore.set_order_type(type);

  order_type.value = type;
};
// !** Get orders **!
const get_orders = () => {
    loading.value = true
    axios.get(`/user-orders?status=${order_type.value}&type=${order_status.value}`, config)
    .then((res) => {
        if (res.data.key == "success") {
            orders.value = res.data.data.orders
            loading.value = false
        }else{
            console.log(res.data.msg)
        }
    })
    .finally(() => {
        loading.value = false
    })
}
// !** mounted **!
onMounted(() => {
    get_orders();
})
watch(order_status, () => {
    get_orders();
})
watch(order_type, (newType) => {
    get_orders();
   
})
</script>
