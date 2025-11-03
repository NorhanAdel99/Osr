import { useAuthStore } from "../stores/auth";

export default defineNuxtRouteMiddleware((to, from) => {
  if (process.server) return; 

  const authStore = useAuthStore();

  // If the user is logged in
  if (authStore.isLoggedIn === true) {
    // Avoid redirecting if the user is already on /main/settings/edit_profile
    if (
      to.path == "/settings/main" && to.path !== "/settings/main/change_phone/otp" 
    ) {
      return navigateTo("/settings/main/edit_profile");
    }
       if (to.path === "/complaints/create" && !from.path.startsWith("/orders")) {
      return navigateTo("/"); 
    }

    // Redirect to home if trying to access any /auth route
    if (to.path.includes("/auth")) {
      return navigateTo("/");
    }

    return;
  }

  // If the user is logged out
  if (authStore.isLoggedIn === false) {
    if (to.path.startsWith("/profile") || to.path.includes("/settings")  || to.path.includes("/favourite") || to.path.includes("/orders") || to.path.includes("/wallet") || to.path.includes("/profile")) {
      return navigateTo("/");
    }
  }
});
