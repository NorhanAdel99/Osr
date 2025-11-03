<template>
    <transition>
        <div class="row justify-content-center">
            <div class="col-lg-6">
                <ui_auth_title class="mb-4">
                    <template #title>
                        {{ $t('auth.new_phone') }}
                    </template>
                    <template #sub_title>
                        {{ $t('auth.please_enter_new_phone') }}
                    </template>
                </ui_auth_title>
                <form @submit.prevent="change_phone" ref="changePhoneForm" >
                    <form_input v-model="phone" name="phone" type="number">
                        {{ $t("auth.phone_label") }}
                    </form_input>
                    <ui_btn mode="btn main_btn mb-4 w-75" type="submit">
                        {{ $t('btn.next') }}
                    </ui_btn>

                </form>
            </div>
        </div>

    </transition>
</template>
<script setup>
/*************** DATA **************** */
const changePhoneForm = ref(null);
const phone = ref();
const { successToast, errorToast } = toastMsg();
const store = useAuthStore();
const { token } = storeToRefs(store);
const config = {
    headers: {
        Authorization: `Bearer ${useAuthStore().token}`
    }
}
/*************** Computed **************** */

/*************** Props **************** */

/*************** Methods **************** */
// login method
const change_phone = async () => {
    const fd = new FormData(changePhoneForm.value);
    fd.append('phone', phone.value);
    const res = await useAuthStore().updatePhone(fd);

    if (res.status == "success") {
        useAuthStore().setIndex('index')
        successToast(res.msg);
        useRouter().push({ path: "/settings/main/change_phone/otp" });

    } else {
        errorToast(res.msg);
    }
}


</script>
