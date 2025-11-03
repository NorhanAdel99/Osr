<template>
    <div class="">
      <div>
        <div class="dropdown-toggle lang" type="button" data-bs-toggle="dropdown" aria-expanded="false">
          <span v-if="$i18n.locale == 'en'" class="mx-1 ">
            <span>english</span>
            <img src="@/assets/images/Vector.svg" alt="vector" loading="lazy" class="arrow_icon" />
  
          </span>
          <span v-if="$i18n.locale == 'ar'" class="mx-1">
            <span>العربية</span>
            <img src="@/assets/images/Vector.svg" alt="vector" loading="lazy" class="arrow_icon" />
  
          </span>
        </div>
        <div class="dropdown">
          <ul class="dropdown-menu dropdown_menu_lang">
            <li class="font-bold text-center">{{ $t('global.select_lang') }}</li>
            <li>
              <div class="dropdown-item">
                <input type="radio" name="lang" id="Arabic" class="CheckInput" hidden :checked="active === 'ar'" />
                <label for="Arabic" @click="toggleLang('ar' , $event)" :class="[{ active: active === 'ar' }, 'containCheckShape']">
                  <div>العربية </div>
                  <div class="contain_radio">
                    <span></span>
                  </div>
                </label>
              </div>
            </li>
            <li>
              <div class="dropdown-item">
                <input type="radio" name="lang" id="English" hidden :checked="active === 'en'" class="CheckInput" />
                <label for="English" @click="toggleLang('en' , $event)"
                  :class="[{ active: active === 'en' }, 'containCheckShape']">
                  <div>English</div>
                  <div class="contain_radio">
                    <span></span>
                  </div>
                </label>
              </div>
            </li>
            <li class="font-bold text-center">
              <div class="dropdown-item">
                <ui_btn mode="btn main_btn w-100" @click="confirm_change_lang($event)" >
                  {{ $t('btn.certain') }}
                </ui_btn>
              </div>
            </li>
  
          </ul>
        </div>
      </div>
    </div>
  </template>
  <script setup>
  // !** imports **! //
  import { useI18n } from "vue-i18n";
  
  // !** data **! //
  const active = ref(false);
  const lang = ref("");
  const { locale, t } = useI18n({ useScope: "global" });
  
  // !** Methods **! //
  function getLocal() {
    const localLang = localStorage.getItem("lang");
    if (localLang) {
      locale.value = localLang;
      document.querySelector("html").setAttribute("lang", localLang);
    }
  }
  // toggleLang
  function toggleLang(language, event) {
    event.stopPropagation(); // Prevent dropdown from closing
    lang.value = language;
    // alert(lang.value);
  }
  const confirm_change_lang = (event) => {
    // event.stopPropagation(); 
    localStorage.setItem("lang", lang.value);
    // alert(lang.value);
  
    active.value = localStorage.getItem("lang")  
  setTimeout(() => {
      window.location.reload();
  } , 50)
  }
  onMounted(() => {
    validate();
    getLocal();
    active.value = localStorage.getItem("lang") 
    if (active.value === null) {
      active.value = "ar"; // Default language
      localStorage.setItem("lang", "ar");
    }
  });
  </script>
  
  <style lang="scss" scoped>
  .dropdown-toggle.lang {
    &::after {
      display: none;
    }
  
  }
  
  .dropdown_menu_lang {
    min-width: 12rem;
  
    .dropdown-item:hover {
      background-color: transparent !important;
    }
  }
  
  .containCheckShape {
    border: 1px solid #c7c5c5;
    border-radius: 15px;
    padding: 2px 10px;
    display: block;
    display: flex;
    justify-content: space-between;
    align-items: center;
    transition: all 0.3s ease;
  
    &:hover {
      border-color: #f9b233;
  
    }
  }
  
  .contain_radio {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    border: 1px solid #f9b233;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
  
    display: none;
  
    span {
      width: 13px;
      height: 13px;
      background: #f9b233;
      border-radius: 50%;
    }
  }
  
  // .containCheckShape.active{
  //   border-color: #f9b233;
  // }
  .CheckInput:checked+.containCheckShape {
    border-color: #f9b233;
  
    .contain_radio {
      display: flex;
    }
  }
  
  .main_btn {
    height: 30px;
  }
  </style>