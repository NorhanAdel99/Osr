<template>
  <transition>
    <div>
      <ui_breadCrumb :main_page_route="$route.path">
        <template #main_page>
          {{ $t("pages.notifications") }}
        </template>
      </ui_breadCrumb>
      <ui_container>
        <ui_space>
          <div class="row justify-content-center">
            <div class="col-md-10">
              <div
                class="mb-2 font-bold notification_color_danger flex_end cursor-pointer f-18"
                @click="delete_notification(all, $event)"
                v-if="!loading && notifications.length != 0"
              >
                {{ $t("notifications.delete_all") }}
              </div>
              <div v-else-if="loading" class="mb-3 flex_end">
                <skeleton width="10rem" height="1.5rem"></skeleton>
              </div>

              <div class="main_card into_pages_padding">
                <div v-if="loading">
                  <skeleton
                    height="3rem"
                    width="100%"
                    class="mb-4"
                    v-for="i in 3"
                    :key="i"
                  />
                </div>
                <div v-else>
                  <div  v-for="notification in notifications"
                  :key="notification.id"  :class="['notification_card' , notifications.length == 0 || notifications.length == 1 ? 'mb-0' : 'mb-3'] ">
                    <NuxtLink v-if="notification.notification_type?.includes('order')" :to="`/orders/${notification.order_id}`" class="d-flex gap-2 align-items-center">
                      <div class="contain_bell">
                        <img
                          src="../assets/images/notification-bing.svg"
                          alt="notification_bing"
                          title="notification_bing"
                          loading="lazy"
                        />
                      </div>
                      <div>
                        <h6 class="mb-2">
                          {{ notification.message }}
                        </h6>
                        <p class="text-muted">
                          <font-awesome-icon :icon="['far', 'clock']" />
                          <span class="ms-1">
                            {{ notification.notification_arrive_time }}
                          </span>
                        </p>
                      </div>
                    </NuxtLink>
                    <div v-else class="d-flex gap-2 align-items-center">
                      <div class="contain_bell">
                        <img
                          src="../assets/images/notification-bing.svg"
                          alt="notification_bing"
                          title="notification_bing"
                          loading="lazy"
                        />
                      </div>
                      <div>
                        <h6 class="mb-2">
                          {{ notification.message }}
                        </h6>
                        <p class="text-muted">
                          <font-awesome-icon :icon="['far', 'clock']" />
                          <span class="ms-1">
                            {{ notification.notification_arrive_time }}
                          </span>
                        </p>
                      </div>
                    </div>
                    <div  
                      class="delete_notification"
                      @click="delete_notification(notification.id, $event)"
                    >
                      <font-awesome-icon :icon="['fas', 'trash-can']" />
                    </div>
                    </div>
                  <!-- <NuxtLink
                    to="/"
                    class="notification_card mb-4"
                    v-for="notification in notifications"
                    :key="notification.id"
                  >
                    <div class="d-flex gap-2 align-items-center">
                      <div class="contain_bell">
                        <img
                          src="../assets/images/notification-bing.svg"
                          alt="notification_bing"
                          title="notification_bing"
                          loading="lazy"
                        />
                      </div>
                      <div>
                        <h6 class="mb-2">
                          {{ notification.message }}
                        </h6>
                        <p class="text-muted">
                          <font-awesome-icon :icon="['far', 'clock']" />
                          <span class="ms-1">
                            {{ notification.notification_arrive_time }}
                          </span>
                        </p>
                      </div>
                    </div>
                    <div
                      class="delete_notification"
                      @click="delete_notification(notification.id, $event)"
                    >
                      <font-awesome-icon :icon="['fas', 'trash-can']" />
                    </div>
                  </NuxtLink> -->
                </div>
                <div
                  v-if="!loading && notifications.length == 0 && notifications"
                >
                  <shared_no_data>
                    {{ $t("notifications.no_notifications") }}
                  </shared_no_data>
                </div>
              </div>
            </div>
          </div>
        </ui_space>
      </ui_container>
    </div>
  </transition>
</template>
<script setup></script>
<style lang="scss">
.contain_bell {
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  width: 50px;
  height: 50px;
  position: relative;
  img {
    width: 25px;
    height: 25px;
  }
  &::after {
    content: "";
    width: 10px;
    height: 10px;
    background: #C70312;
    border-radius: 50%;
    position: absolute;
    top: 0;
    right: 0;
  }
}
.delete_notification {
  cursor: pointer;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #C70312;
  border-radius: 50%;
  color: white;
  flex-shrink: 0;
  svg {
    width: 15px !important;
    height: 15px !important;
  }
}
.notification_card {
  background: #fafafa;
  padding: 10px;
  border-radius: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.into_pages_padding{
  padding: 40px 100px !important;
  @media screen and (max-width: 425px) {
    padding:  20px !important;
    
  }
}
</style>
<script setup>
// !** data **!
const store = useAuthStore();
const { token } = storeToRefs(store);
const notifications = ref([]);
const axios = useApi();
const { successToast, errorToast } = toastMsg();
const loading = ref(true);
// !** methods **!
const get_notifications = () => {
  axios
    .get("/notifications", {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    })
    .then((res) => {
      if (res.data.key == "success") {
        notifications.value = res.data.data.notifications;
      } else {
        errorToast(res.data.msg);
        navigateTo("/");
      }
    })
    .finally(() => {
      loading.value = false;
    });
};
const delete_notification = (id, event) => {
  event.preventDefault();
  event.stopPropagation();
  axios
    .post(
      `/delete-notification`,
     
      {
        notification_id: id,
      },
      {
        headers: {
          Authorization: `Bearer ${token.value}`,
        },
      },
    )
    .then((res) => {
      if (res.data.key == "success") {
        successToast(res.data.msg);
        get_notifications();
      } else {
        errorToast(res.data.msg);
      }
    }).catch((err) => {
      errorToast(err);
    });
};
// !** onMounted **!
onMounted(() => {
  get_notifications();
});
</script>
