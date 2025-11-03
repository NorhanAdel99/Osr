<template>
    <transition>
        <ui-auth-container auth>
            <div class="flex_center">
                <img src="@/assets/images/logo.svg" class="login_logo mx-auto mb-4" alt="enter phone number"
                    loading="lazy">
            </div>
            <ui_auth_title class="mb-4">
                <template #title>
                    {{ $t('auth.login') }}
                </template>
                <template #sub_title>
                    {{ $t('global.enter_data') }}
                </template>
            </ui_auth_title>
            <form @submit.prevent="login" ref="loginForm" class="">

                <form_input  v-model="phone" name="phone" type="number">
                    {{ $t("auth.phone_label") }}
                </form_input>
                <ui_btn mode="btn main_btn w-100 mb-4" type="submit">
                    {{ $t('auth.login') }}
                </ui_btn>
                <div class="font-bold f-15 mb-4 text-center ">
                    <span class="gray">
                        {{ $t('auth.You_dont_have_an_account') }}
                    </span>
                    <NuxtLink to="/auth/register" class="main_color">
                        {{ $t('auth.new_login') }}
                    </NuxtLink>
                </div>
                <ui_btn link type="button" to="/" mode="btn main_btn main_transparent w-100 mb-50">
                    الدخول كزائر
                </ui_btn>
                <home_instalBtn   main />

            </form>
        </ui-auth-container>
    </transition>
</template>
<script setup>
definePageMeta({
    layout: 'false',
})
/*************** DATA **************** */
const loginForm = ref(null);
const phone = ref();
const { successToast, errorToast } = toastMsg();

/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */
// login method
const login = async () => {
    const fd = new FormData(loginForm.value);
    fd.append('phone', phone.value);
    // fd.append('device_id', 123456);
    fd.append('device_type', 'web');
    fd.append("device_id", localStorage.getItem("device_id"));
    fd.append('type', 'user');
    const res = await useAuthStore().handellogin(fd);
    if (res.status == "success") {
        successToast(res.msg);
        useRouter().push({ path: "/auth/otp" });

    } else {
        errorToast(res.msg);
    }
}

/*************** Mounted **************** */
</script>
