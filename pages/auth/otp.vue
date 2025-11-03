<template>
  <transition>
    <ui-auth-container auth>
      <div class="flex_center">
        <img
          src="@/assets/images/logo.svg"
          class="login_logo mx-auto mb-4"
          alt="enter phone number"
          loading="lazy"
        />
      </div>
      <ui_auth_title class="mb-4">
        <template #title>
          {{ $t("auth.otp") }}
        </template>
        <template #sub_title>
          {{ $t("auth.enter_otp_data") }}
          <span class="main_color">{{ phone }}</span>
        </template>
      </ui_auth_title>
      <img
        src="../../assets/images/password-cuate.svg"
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
            @on-change="handleOnChange"
          />
        </div>

        <div class="flex_between mb-3 gap-2 px-3 w-100">
          <button
            type="button"
            :class="['resendCodeBtn', !timerRunning ? 'purple' : '']"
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
        <ui_btn mode="btn main_btn w-100 mb-4" type="submit">
          {{ $t("btn.certain") }}
        </ui_btn>
      </form>
    </ui-auth-container>
  </transition>
</template>
<script setup>
import VOtpInput from "vue3-otp-input";
definePageMeta({
  layout: "false",
});
/*************** DATA **************** */
const timer = ref(60);
const timerRunning = ref(false);
const disabledBtn = ref(false);
const phone = ref("");
const axios = useApi();
const activ_code = ref("");
const isSpinning = ref(false);
const otpInput = ref(null);
const store = useAuthStore();
const gstore = useGlobalStore();
const { mac_address } = storeToRefs(gstore);

const { token } = storeToRefs(store);
const { successToast, errorToast } = toastMsg();
let config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
const { t } = useI18n({ useScope: "global" });
/*************** Props **************** *
/*************** Methods **************** */

// Called whenever the OTP input changes
const handleOnChange = (value) => {
  activ_code.value = value; // Update activ_code with the latest value
};

// Called when the OTP input is complete
const handleOnComplete = (value) => {
  // Ensure the input has the required length
  if (value.length === 4) {
    activ_code.value = value; // Set the activation code only if complete
  } else {
    activ_code.value = ""; // Reset if incomplete
  }
};
// const spinner = () => {
//   isSpinning.value = true;
//   // Stop spinning after 5 seconds
//   setTimeout(() => {
//     isSpinning.value = false;
//   }, 5000);
// };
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

// watch(timer = (newValue) => {
//     if (timer.value === 0) {
//         setTimeout(() => {
//             startCounter();
//            }, 1000);
//     }
// })
const resendCode = () => {
  disabledBtn.value = false;
    isSpinning.value = true;

  axios
    .post("/code/resend", {}, config)
    .then((res) => {
      if (res.data.key == "success") {
        successToast(res.data.msg);
        timer.value = 60;
        startCounter();
              isSpinning.value = false;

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
  fd.append("mac_address", mac_address.value);
  const res = await store.handelVerification(fd, config);
  if (res.status == "success") {
    // successToast(res.msg);
    successToast(t("auth.login_success"));
    useRouter().push({ path: "/" });
  } else {
    errorToast(res.msg);
  }
};

/*************** Mounted **************** */
onMounted(() => {
  startCounter();
  phone.value = store.authUser.phone;
});
</script>
