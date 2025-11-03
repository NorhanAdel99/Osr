import { defineStore } from "pinia";

// Axios
const axios = useApi();

// success response
const { response } = responseApi();
// Utility to generate a random MAC address
function generateMacAddress() {
  return Array(6)
    .fill()
    .map(() =>
      Math.floor(Math.random() * 256)
        .toString(16)
        .padStart(2, "0")
    )
    .join(":");
}
export const useAuthStore = defineStore("auth", {
  state: () => ({
    authUser: null,
    token: null,
    isLoggedIn: false,
    newPhone: "",
    notificationToken: null,
    notStutus: false,
    device_id: null,
    isNavigatingToLogin: false,
    from_index: null,
    count: ""
  }),
  getters: {
    isCount: (state) => state.count,

    // logedout: (state) => state.logoutRes,
  },
  actions: {
    setIndex(index) {
      this.from_index = index;
    },

    async updateDeviceId(data) {
      this.device_id = data;
    },
    // Sign In
    async handellogin(formData) {
      const res = await axios.post("/mobile/login", formData);
      let status = res.data.key;
      let msg = res.data.msg;
      let data = res.data.data;
      if (status == "success") {
        this.authUser = data.user;
        this.token = data.token;
        localStorage.setItem("token", data.token);
        return { status: "success", msg: msg, data: data };
      } else if (status == "needActive") {
        this.authUser = data.user;
        this.token = data.token;
        return { status: "needActive", msg: msg, data: data };
      } else {
        return { status: "error", msg: msg };
      }
    },

    // Sign Up
    async handelRegister(formData) {
      const res = await axios.post("/register", formData);
      let status = res.data.key;
      let msg = res.data.msg;
      let data = res.data.data;

      if (status == "success") {
        this.authUser = data.user;
        this.token = data.token;
        return { status: "success", msg: msg };
      } else {
        return { status: "error", msg: msg };
      }
    },

    // Verification Code
    async handelVerification(formData, config) {
      const res = await axios.post("/account/activation", formData, config);
      let status = res.data.key;
      let msg = res.data.msg;
      let data = res.data.data;
      if (status == "success") {
        this.authUser = data.user;
        this.token = data.token;
        this.isLoggedIn = true;
        this.notStutus = data.is_notify;
        return { status: "success", msg: msg, data: data };
      } else if (status == "needCompleteInfo") {
        this.authUser = data;
        this.token = data.token;
        localStorage.setItem("token", data.token);
        return { status: "needCompleteInfo", msg: msg, data: data };
      } else {
        return { status: "error", msg: msg };
      }
    },

    //profile
    async Profile() {
      await axios
        .get("/profile/show", {
          headers: { Authorization: `Bearer ${this.token}` },
        })
        .then((res) => {
          if (res.data.key === "success") {
            this.authUser = res.data.data.user;
          } else {
            console.log(res.data.msg);
          }
        })
        .catch((err) => {
          console.log(err);
        });
    },
    // update Profile
    async profileHandler(formData) {
      const config = {
        headers: { Authorization: `Bearer ${this.token}` },
      };

      const resData = await axios.post("profile/update", formData, config);
      if (response(resData) == "success") {
        this.authUser = resData.data.data.user;
        return { status: "success", msg: resData.data.msg };
      } else {
        return { status: "error", msg: resData.data.msg };
      }
    },
    // Logout
    async handelLogout() {
      const config = {
        headers: { Authorization: `Bearer ${this.token}` },
      };
      const res = await axios.post("/logout", config, { device_id: "123456" });
      let status = res.data.key;
      let msg = res.data.msg;
      if (
        status == "success" ||
        status == "blocked" ||
        status == "unauthenticated"
      ) {
        this.isLoggedIn = false;
        this.token = null;
        this.authUser = null;
        this.notStutus = false;

        return { status: "success", msg: msg };
      } else {
        return { status: "error", msg: msg };
      }
    },

    // delete account
    async deleteAccountHandler() {
      // formData.append("device_id", this.device_id);
      const config = {
        headers: { Authorization: `Bearer ${this.token}` },
      };
      const res = await axios.delete("/profile/delete-profile", config);
      let status = res.data.key;
      let msg = res.data.msg;
      if (
        status == "success" ||
        status == "blocked" ||
        status == "unauthenticated"
      ) {
        this.token = null;
        this.isLoggedIn = false;
        this.authUser = null;
        navigateTo("/");
        return { status: "success", msg: msg };
      } else {
        return { status: "error", msg: msg };
      }
    },
    // Verification Code
    async handelVerificationPhone(formData, config) {
      const res = await axios.post(
        "/profile/current-phone-activation",
        formData,
        config
      );
      let status = res.data.key;
      let msg = res.data.msg;
      let data = res.data.data;
      if (status == "success") {
        return { status: "success", msg: msg, data: data };
      } else {
        return { status: "error", msg: msg };
      }
    },

    // Activation Phone Code
    async handelActivationPhone(formData, config) {
      const res = await axios.post(
        "/profile/changed-phone-activation",
        formData,
        config
      );
      let status = res.data.key;
      let msg = res.data.msg;
      let data = res.data.data;
      if (status == "success") {
        return { status: "success", msg: msg, data: data };
      } else {
        return { status: "error", msg: msg };
      }
    },
    // New Phone
    async updatePhone(formData) {
      const config = {
        headers: { Authorization: `Bearer ${this.token}` },
      };
      const resData = await axios.post(
        "/profile/change-phone",
        formData,
        config
      );
      if (response(resData) == "success") {
        this.authUser = resData.data.data.user;
        this.newPhone = resData.data.data.user.changed_phone;
        return { status: "success", msg: resData.data.msg };
      } else {
        return { status: "error", msg: resData.data.msg };
      }
    },
    async GetCount() {
      try {
        await axios
          .get("/unseen-notifications-count", {
            headers: {
              Authorization: `Bearer ${this.token}`,
            },
          })
          .then((res) => {
            this.count = res.data?.data?.num_not_seen_notifications || 0;
          });
      } catch (error) {
        console.error(error);
      }
    },

    // stored device id
    async storeDeviceId(deviceId) {
      this.device_id = deviceId;
    },

    setIsNavigatingToLogin(value) {
      this.isNavigatingToLogin = value;
    }
  },
  persist: {
    storage: persistedState.cookiesWithOptions({
      sameSite: "strict",
    }),
  },
  // persist: {
  //   enabled: true,
  //   storage: persistedState.cookiesWithOptions({
  //     sameSite: "strict",
  //     maxAge: 60 * 60 * 24 * 7, // 7 days
  //   }),
  // },
  
});
