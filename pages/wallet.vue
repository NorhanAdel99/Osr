<template>
  <transition>
    <div>
      <ui_breadCrumb
       :main_page_route="$route.path"
      >
        <template #main_page>
          {{ $t("pages.wallet") }}
        </template>
      </ui_breadCrumb>
      <ui_container>
        <ui_space>
          <div class="row justify-content-center">
            <div class="col-md-10">
              <ui_main_card>
                <div v-if="loading" class="flex_center flex-column m-auto">
                  <skeleton
                    height="10rem"
                    width="15rem"
                    class="mb-3"
                  ></skeleton>

                  <skeleton height="1rem" width="15rem" class="mb-3"></skeleton>
                  <skeleton height="1rem" width="10rem" class="mb-3"></skeleton>
                  <skeleton height="1rem" width="15rem" class="mb-3"></skeleton>
                </div>
                <div v-else class="desc text-center">
                  <img
                    src="../assets/images/amico.png"
                    alt="contact"
                    loading="lazy"
                    class="data_desc_img wallet mb-3"
                  />
                  <p class="font-bolder mb-3 f-15">
                    {{ $t("wallet.current_wallet_balance") }}
                  </p>
                  <h3 class="mb-3 font-bolder">{{ current_wallet }}</h3>
                  <p class="mb-3 text-muted">
                    {{ $t("wallet.currency") }}
                  </p>
                </div>
              </ui_main_card>
              <div class="flex_center gap-2 mt-6">
                <ui_btn mode="btn main_btn xlg" @click="balance_modal = true">
                  {{ $t("wallet.Withdraw_balance") }}
                </ui_btn>
                <ui_btn
                  mode="btn  btn-dark main_btn xlg"
                  @click="wallet_modal = true"
                >
                  {{ $t("wallet.charge_wallet") }}
                </ui_btn>
              </div>
            </div>
          </div>
        </ui_space>
      </ui_container>
    </div>
  </transition>
  <Dialog
    class="custom_modal_class"
    v-model:visible="balance_modal"
    modal
    :style="{ width: '30rem' }"
    :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
  >
    <h6 class="font-bolder text-center mb-3">
      {{ $t("wallet.Enter_the_account_information") }}
    </h6>
    <form @submit.prevent="withdrawـbalance">
      <form_input
        id="bank_name"
        v-model="bank_name"
        name="bank_name"
        type="text"
      >
        {{ $t("wallet.bank_name") }}
      </form_input>
      <form_input v-model="account_number" name="account_number" type="number">
        {{ $t("wallet.account_number") }}
      </form_input>
      <form_input
        id="iban_number"
        v-model="iban_number"
        name="iban_number"
        type="text"
      >
        {{ $t("wallet.iban_number") }}
      </form_input>

      <form_input id="message" v-model="message" name="message">
        {{ $t("wallet.account_holder_name") }}
      </form_input>
    </form>
    <div class="d-flex justify-content-center gap-2">
      <ui_btn mode="btn main_btn w-100" @click="current_wallet = false">
        {{ $t("btn.send") }}
      </ui_btn>
    </div>
  </Dialog>
  <Dialog
    class="custom_modal_class"
    v-model:visible="wallet_modal"
    modal
    :style="{ width: '30rem' }"
    :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
  >
    <h6 class="font-bolder text-center mb-3">
      {{ $t("wallet.Enter_the_amount") }}
    </h6>
    <form @submit.prevent="charge_wallet" id="form">
      <form_input v-model="amount" name="amount" type="number">
        {{ $t("wallet.amount") }}
      </form_input>
    </form>
    <div class="d-flex justify-content-center gap-2">
      <ui_btn
        mode="btn main_btn w-100"
        @click="wallet_modal = false"
        form="form"
      >
        {{ $t("btn.send") }}
      </ui_btn>
    </div>
  </Dialog>
</template>
<script setup>
/*************** DATA **************** */
const current_wallet = ref();
const balance_modal = ref(false);
const wallet_modal = ref(false);
const axios = useApi();
const loading = ref(true);
const store = useAuthStore();
const token = storeToRefs(store).token;
const amount = ref();

const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
const { successToast, errorToast } = toastMsg();

/*************** Methods **************** */
const get_wallet = () => {
  axios.get("/wallet", config).then((res) => {
    if (res.data.key == "success") {
      current_wallet.value = res.data.data.wallet;
      loading.value = false;
    } else {
      console.log(res.data.msg);
    }
  });
};
const charge_wallet = () => {
  loading.value = true;
  axios.post("/charge-wallet", { amount: amount.value }, config).then((res) => {
    if (res.data.key == "success") {
      successToast(res.data.msg);
      get_wallet();
      loading.value = false;
      amount.value = "";
    } else {
      errorToast(res.data.msg);
    }
    loading.value = false;
  });
};
// withdraw -- api not created yet
const withdrawـbalance = () => {
  const fd = new FormData();
  fd.append("bank_name", bank_name.value);
  fd.append("account_number", account_number.value);
  fd.append("iban_number", iban_number.value);
  fd.append("account_holder_name", message.value);
  axios.post("/", fd, config).then((res) => {
    if (res.data.key == "success") {
      successToast(res.data.msg);
      get_wallet();
      balance_modal.value = false;
    } else {
      errorToast(res.data.msg);
    }
  });
};
onMounted(() => {
  get_wallet();
});
</script>
