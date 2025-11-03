<template>
  <div class="no_data s_space">
    <img src="@/assets/images/file.png" alt="nodata" class="no_data_img" />
    <h6>
      <slot></slot>
    </h6>
  </div>
</template>
<style scoped lang="scss">
@use "../../assets/css/helpers/mixins" as *;
.no_data {
  @include center;
  flex-direction: column;
  gap: 30px;
  .no_data_img {
    width: 100px;
    height: 100px;
  }
}
</style>
