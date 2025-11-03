<template>
  <div>
    <NuxtLayout>
      <div class="body_content">
        <NuxtPage />
      </div>
    </NuxtLayout>
    <Toast />
    <div v-if="alerts.length" class="notification_alert p-3" ref="alert">
      <div v-for="(item, index) in alerts" :key="item" class="item_alert">
        <!-- <img src="@/assets/imgs/icons/notification-bell.svg" alt=""> -->
        <font-awesome-icon :icon="['fas', 'bell']" />
       
        <div
          class="flex flex-column"
          v-if="
            item.type === 'store_refuse_order' ||
            item.type === 'pay_with_wallet' ||
            item.type === 'admin_notify' ||
            item.type === 'delete_notify' ||
            item.type === 'block_notify'
          "
        >
          <span class="text-title" v-if="lang == 'ar'">{{
            item.title_ar
          }}</span>
          <span class="text-title" v-if="lang == 'en'">{{
            item.title_en
          }}</span>

          <span class="text_body" v-if="lang == 'ar'">{{
            item.message_ar
          }}</span>
          <span class="text_body" v-if="lang == 'en'">{{
            item.message_en
          }}</span>
        </div>
        <NuxtLink
          :to="`orders/${item.order_id}`"
          class="flex flex-column"
          v-else-if="
            item.type === 'order_in_prepare' ||
            item.type === 'ask_user_to_recieve_order' ||
            item.type === 'order_is_prepared' ||
            item.type === 'order_is_delivered' ||
            item.type === 'store_accept_deliver_order' ||
            item.type === 'store_accept_order' ||
            item.type === 'payment_expired' ||
            item.type === 'order_is_paid' ||
            item.type === 'order_intransit' ||
            item.type === 'order_inprogress' ||
            item.type === 'order_code' ||
            item.type === 'order_closed' ||
            item.type === 'delegate_accepted_order'
          "
        >
          <span class="text-title" v-if="lang == 'ar'">{{
            item.title_ar
          }}</span>
          <span class="text-title" v-if="lang == 'en'">{{
            item.title_en
          }}</span>

          <span class="text_body" v-if="lang == 'ar'">{{
            item.message_ar
          }}</span>
          <span class="text_body" v-if="lang == 'en'">{{
            item.message_en
          }}</span>
        </NuxtLink>
        <div style="cursor: pointer" @click="remove_item($event, index)">
          <font-awesome-icon :icon="['fas', 'times']" />
        </div>
      </div>
    </div>

    <audio ref="notification_bell" controls class="hidden">
      <!-- <source src="@/assets/media/notification-sound.mp3" type="audio/ogg" />
      <source src="@/assets/media/notification-sound.mp3" type="audio/mpeg" /> -->
    </audio>
  </div>
</template>
<script setup>
// ============================================================================== imports
// FCM
import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";
// ============================================================================= data
const auth = useAuthStore();
const notify_msg = ref({});
const alerts = ref([]);
const alert = ref();
const notification_bell = ref();
const lang = ref();
const token = ref();
const ordrering = ref(false);
const { infoToast } = toastMsg();
const store = useAuthStore();
const gstore = useGlobalStore();
const device_id = ref(null);
// =========================================================================== methods
// ===================================== remove item from alerts
const remove_item = (e, index) => {
  let notify_item = e.target.parentElement;
  notify_item.classList.add("fade_out_reverse");
  setTimeout(() => {
    notify_item.remove();
    alerts.value.splice(index, 1);
  }, 500);
};
// ===================================== generate mac address
const generateMac = () => {
  let ipAddress = "";

  for (var i = 0; i < 3; i++) {
    let number = Math.floor(Math.random() * 1000);
    ipAddress += number.toString();

    if (i < 2) {
      ipAddress += ".";
    }
  }

  ipAddress += ".0";
  console.log("new");
  // store mac address

  gstore.updateGMacAddress(ipAddress);
};
// ================================================================================ lifecycle hooks
onMounted(() => {
  // =============================================================== FCM notification
  const firebaseConfig = {
    apiKey: "AIzaSyCPl8lK0EeLpG-JqoKGpk8tGFy64F486Aw",
    authDomain: "asir-71111.firebaseapp.com",
    projectId: "asir-71111",
    storageBucket: "asir-71111.firebasestorage.app",
    messagingSenderId: "893302493919",
    appId: "1:893302493919:web:44ecab9c0fce972abd8f6a",
    measurementId: "G-3EXD0R472T",
  };
  initializeApp(firebaseConfig);
  const messaging = getMessaging();

  onMessage(messaging, (payload) => {
    console.log(payload);
    notify_msg.value = payload.data;
    alerts.value.unshift(notify_msg.value);
    console.log(alerts.value);
    // payload.data.sound = audio_tone.value;
    // if (document.readyState === "complete") {
    //   let audio = new Audio(payload.data.sound);
    //   audio.play();
    // }
    // if (payload.data.type == "approve_provider") {
    //   setTimeout(() => {
    //     window.location.reload();
    //   }, 5000);
    // }
    setTimeout(() => {
      alerts.value.splice(-1);
    }, 5000);
  });

  getToken(messaging, {
    PublicVapidKey:
      "BKpAlWO984UTZeR7ilNE9ltbb8ENQzABaqgRkWDoF71-1U3AjTPNeI0ooK6Vsvwbd01k7YWs-uKzMiBydzQzGmw",
  })
    .then((currentToken) => {
      if (currentToken) {
        // auth.updateDeviceId(currentToken);
        device_id.value = currentToken;
        localStorage.setItem("device_id", currentToken);
      } else {
        console.log(
          "No registration token available. Request permission to generate one."
        );
      }
    })
    .catch((err) => {
      if (device_id.value == null) {
        device_id.value = "";
      } else if (device_id.value == "") {
        device_id.value = null;
      }

      console.log("An error occurred while retrieving token. ", err);
    });
  lang.value = localStorage.getItem("lang");

  if (gstore.mac_address == "") {
    generateMac();
  }
});
</script>
