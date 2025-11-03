<template>
  <transition>
    <div class="row justify-content-center">
      <div class="col-lg-6">
        <ui_auth_title class="mb-4">
          <template #title>
            {{ $t("auth.otp") }}
          </template>
          <template #sub_title v-if="active_new_phone">
            {{ $t("auth.enter_otp_data")
            }}<span class="main_color"> {{ new_phone }}</span>
          </template>
          <template #sub_title v-else>
            {{ $t("auth.enter_otp_data") }}
            <span class="main_color">{{ phone }}</span>
          </template>
        </ui_auth_title>
        <img
          src="@/assets/images/password-cuate.svg"
          alt="otp"
          loading="lazy"
          class="otp_img"
        />
        <form @submit.prevent="activation" ref="loginForm" class="">
          <div class="flex_center mb-3">
            <v-otp-input
              dir="ltr"
              class="otp-inputs"
              ref="otpInput"
              input-classes="otp-input"
              separator="   "
              :num-inputs="4"
              :should-auto-focus="true"
              input-type="letter-numeric"
              :conditionalClass="['one', 'two', 'three', 'four']"
              @on-complete="handleOnComplete"
            />
          </div>

          <div class="flex_between mb-3 gap-2 px-3">
            <!-- <button type="button" class="resendCodeBtn" :disabled="disabledBtn" @click="resendCode">
                            <span :class="{ 'spin-animation': isSpinning }">
                                <font-awesome-icon :icon="['fas', 'repeat']" />
                            </span>
                            {{ $t("auth.resend") }}
                        </button> -->
            <button
              type="button"
              :class="['resendCodeBtn gray', !timerRunning ? 'purple' : '']"
              :disabled="disabledBtn"
              @click="resendCode"
            >
              <span :class="{ 'spin-animation': isSpinning }">
                <font-awesome-icon :icon="['fas', 'repeat']" />
              </span>
              {{ $t("auth.resend") }}
            </button>
            <div class="text-center" v-if="timerRunning && timer >= 10">
              {{ timer }} : 00
            </div>
            <div v-if="timerRunning && timer < 10">0{{ timer }} : 00</div>
            <div class="text-center" v-if="!timerRunning">00 : 00</div>
          </div>
          <ui_btn mode="btn main_btn  mb-4 w-75" type="submit">
            {{ $t("btn.next") }}
          </ui_btn>
        </form>
      </div>
    </div>
  </transition>
</template>
<script setup>
import VOtpInput from "vue3-otp-input";

/*************** DATA **************** */
const timer = ref(60);
const timerRunning = ref(false);
const disabledBtn = ref(false);
const axios = useApi();
const activ_code = ref("");
const isSpinning = ref(false);
const otpInput = ref(null);
const store = useAuthStore();
const { token } = storeToRefs(store);
const active_new_phone = ref(false);
const phone = ref("");
const new_phone = storeToRefs(store).newPhone;
const { successToast, errorToast } = toastMsg();
let config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
const { t } = useI18n({ useScope: "global" });

/*************** Methods **************** */
const handleOnComplete = async (value) => {
  activ_code.value = value;
};
const spinner = () => {
  isSpinning.value = true;
  // Stop spinning after 5 seconds
  setTimeout(() => {
    isSpinning.value = false;
  }, 5000);
};
const startCounter = () => {
  timerRunning.value = true;
  disabledBtn.value = true;
  const interval = setInterval(() => {
    timer.value--;
    if (timer.value === 0) {
      errorToast(t("auth.code_ended"));
      clearInterval(interval);
      timerRunning.value = false;
      disabledBtn.value = false;
    }
  }, 1000);
};

const resendCode = () => {
  if (active_new_phone.value == true) {
    const url = `/profile/resend-changed-phone-code`;
  } else {
    const url = `/profile/resend-current-phone-code`;
  }
  disabledBtn.value = false;
  spinner();
  axios
    .post("/profile/resend-current-phone-code", {}, config)
    .then((res) => {
      if (res.data.key == "success") {
        successToast(res.data.msg);
        timer.value = 60;
        startCounter();
      } else {
        errorToast(res.data.msg);
      }
    })
    .catch((err) => {
      errorToast(err);
    });
};

const activation = async () => {
  const fd = new FormData();
  fd.append("code", activ_code.value);
  if (active_new_phone.value != true) {
    const res = await store.handelVerificationPhone(fd, config);
    if (res.status == "success") {
      successToast(res.msg);
      useRouter().push({ path: "/settings/main/change_phone" });
    } else {
      errorToast(res.msg);
    }
  } else {
    const res = await store.handelActivationPhone(fd, config);
    if (res.status == "success") {
      successToast(res.msg);
      useRouter().push({ path: "/" });
    } else {
      errorToast(res.msg);
    }
  }
};
const send_current_phone_code = async () => {
  await axios
    .post("/profile/send-current-phone-code", {}, config)
    .then((res) => {
      if (res.data.key == "success") {
        successToast(res.data.msg);
      } else {
        errorToast(res.data.msg);
      }
    });
};
/*************** Mounted **************** */
onMounted(() => {
  startCounter();
  send_current_phone_code();
  phone.value = store.authUser.phone;
  if (useAuthStore().from_index != null) {
    active_new_phone.value = true;
  } else {
    active_new_phone.value = false;
  }
});
onUnmounted(() => {
  useAuthStore().setIndex(null);
  active_new_phone.value = false;
});
</script>
