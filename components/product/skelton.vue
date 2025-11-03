<template>
  <div class="product_card p-3">
    <skeleton height="300px" width="100%"></skeleton>
    <skeleton class="contain_fav skelton" height="2rem" width="2rem" />
    <div class="pt-3">
      <skeleton class="mb-4" width="10rem" height="1rem"></skeleton>
      <skeleton class="mb-4" width="7rem" height="1rem"></skeleton>
      <skeleton width="10rem" height="1rem"></skeleton>
    </div>
  </div>
</template>
<style scoped>
.contain_fav.skelton {
  background: #d7d9db;
}
</style>