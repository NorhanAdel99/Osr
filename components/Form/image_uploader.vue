<template>
  <div v-if="identifier">
    <label :for="identifierId" class="form-control flex_between mb-5">
      <input
        type="file"
        @change="handleFileChange"
        hidden
        :id="identifierId"
        :key="key"
        :name="name"
        accept="image/*"
        :multiple="IsMultible"
      />
      <span class="m-end-5 place mb-0">
        <slot></slot>
      </span>
      <font-awesome-icon :icon="['fas', 'upload']" />
    </label>
    <div v-if="uploadedImages.length > 0" class="flex_start gap-2 flex-wrap">
      <div
        class="uploaded-block position-relative"
        v-for="(image, index) in uploadedImages"
        :key="index"
      >
        <img
          v-if="acceptedFiles == 'image/*'"
          :src="image.url"
          alt="Uploaded Image"
          class="img_uploaded"
        />
        <div v-else-if="acceptedFiles == 'application/*'">
          <p>{{ image.file.name }}</p>
          pdf text
        </div>
        <button class="remove-btn" @click="removeImage(index)" type="button">
          <font-awesome-icon :icon="['fas', 'trash']" class="text-danger" />
        </button>
      </div>
    </div>
    <!-- <img v-if="imageUrl || newImages" :src="imageUrl" alt="Image Preview" /> -->
  </div>
  <div class="d-flex align-items-center justify-content-center gap-1" v-else>
    <label :for="id" class="base-image-input">
      <div v-for="(image, index) in uploadedImages" :key="index" class="select">
        <img
          v-if="acceptedFiles == 'image/*'"
          :src="image.url"
          alt="Uploaded Image"
        />
      </div>

      <span v-if="!uploadedImages.length" class="select">
        <img src="@/assets/images/profile_g.jpg" alt="" class="" />
      </span>
      <div v-if="!uploadedImages.length" class="editIcon">
        <img src="@/assets/images/camera.svg" alt="" class="" />
      </div>
      <input
        type="file"
        @change="handleFileChange"
        hidden
        :id="id"
        :name="name"
        accept="image/*"
      />
    </label>
  </div>
</template>
<script setup>
import { ref, defineProps, defineEmits, watch } from "vue";

const props = defineProps({
  acceptedFiles: { type: String, default: "image/*" },
  IsMultible: { type: Boolean, default: false },
  modelValue: { type: [Array, String, Object], required: true },
  identifier: { type: Boolean, default: false },
  identifierId: { type: String, default: "" },
  id: { type: String, required: true },
  name: { type: String, required: true },
  newImages: { type: Array, default: () => [] },
});

const emits = defineEmits([
  "update:modelValue",
  "uploaded-images-updated",
  "removeImage",
]);

const uploadedImages = ref([]); // Always an array
const imageUrl = ref("");

const validateImageSize = (files) => {
  const maxSizeInBytes = 20 * 1024 * 1024; // 20MB
  return Array.from(files).every((file) => file.size <= maxSizeInBytes);
};

const handleFileChange = (event) => {
  const selectedFiles = event.target.files;
  if (!selectedFiles || selectedFiles.length === 0) return;

  if (!validateImageSize(selectedFiles)) {
    console.warn("Image size exceeds the maximum limit");
    return;
  }

  if (props.IsMultible) {
    // Multiple upload
    const newFiles = Array.from(selectedFiles).map((file) => ({
      url: URL.createObjectURL(file),
      file,
    }));
    uploadedImages.value.push(...newFiles);
  } else {
    // Single upload
    const file = selectedFiles[0];
    uploadedImages.value = file
      ? [{ url: URL.createObjectURL(file), file }]
      : [];
  }

  // Always emit array of files
  emits(
    "uploaded-images-updated",
    uploadedImages.value.map((img) => img.file)
  );
  emits("update:modelValue", uploadedImages.value);
};

const removeImage = (index) => {
  uploadedImages.value.splice(index, 1);
  emits(
    "uploaded-images-updated",
    uploadedImages.value.map((img) => img.file)
  );
  emits("update:modelValue", uploadedImages.value);
};

// Watch props to set initial images
watch(
  () => props.modelValue,
  (newVal) => {
    if (Array.isArray(newVal)) {
      uploadedImages.value = newVal;
    } else if (newVal) {
      uploadedImages.value = [newVal];
    } else {
      uploadedImages.value = [];
    }
  },
  { immediate: true }
);

watch(
  () => props.newImages,
  (newVal) => {
    if (Array.isArray(newVal) && newVal.length > 0) {
      uploadedImages.value = newVal.map((url) => ({ url, file: null }));
    }
  },
  { immediate: true }
);
</script>

<!-- <script setup>
import { ref, onMounted, defineProps, defineEmits } from "vue";

const props = defineProps({
  acceptedFiles: {
    type: String,
    default: "image/*",
  },
  IsMultible: {
    type: Boolean,
    default: false,
  },

  newImages: {
    type: Array,
    default: () => [],
  },

  modelValue: {
    type: String,
    required: true,
  },
  additionalValue: {
    type: String,
    default: "",
  },
  identifier: {
    type: Boolean,
    default: false,
  },
  identifierId: {
    type: String,
    default: "",
  },
  id: {
    type: String,
    required: true,
    default: null,
  },
  index: {
    type: Number,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  multiple: {
    type: Boolean,
    required: true,
  },
  edit: {
    type: Boolean,
    default: false,
  },
  upload: {
    type: Boolean,
    default: false,
  },
  imageUrl: {
    type: String,
    default: "",
  },
  key: {
    type: String,
    default: "",
  },
  newImages: {
    type: String,
    default: "",
  },
  imagesList: {
    type: Array,
    default: () => [],
  },
});

const emits = defineEmits([
  "update:modelValue",
  "updateMyImgs",
  "removeImage",
  "updateMyImgs2",
]);

const imageUrl = ref(props.modelValue);

const handleFileChange = (e) => {
  const file = event.target.files;
  if (file && validateImageFile(file)) {
    const reader = new FileReader();
    reader.onload = (event) => {
      imageUrl.value = event.target.result;
      emits("updateMyImgs", imageUrl.value);
      emits("update:modelValue", imageUrl.value);
    };
    reader.readAsDataURL(file);
  } else {
    console.error("Invalid file type");
    imageUrl.value = require("@/assets/imgs/profile.svg");
  }
};


const validateImageFile = (file) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/gif",
    "image/jpg",
    "image/webp",
    "image/avif",
    "image/svg+xml",
  ];
  return allowedTypes.includes(file.type);
};

watch(
  () => props.modelValue,
  (newVal) => {
    imageUrl.value = newVal;
  },
  { immediate: true }
);

const removeImage = () => {
  imageUrl.value = null;
  emits("update:modelValue", null);
  emits("removeImage");
};
</script> -->

<style lang="scss">
.base-image-input {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  -o-object-fit: cover;
  object-fit: cover;
  border: 2px solid #f9b233;
  position: relative;
  display: flex;
  margin-bottom: 15px;
  align-items: center;
  justify-content: center;
  &.identifier {
    background: #f6f6f6;
    border: 1px solid #f6f6f6;
  }
  img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }
}

.editIcon {
  width: 25px;
  height: 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  right: 0;
  bottom: 0;
  background-color: #f9b233;
  cursor: pointer;
  box-shadow: rgba(0, 0, 0, 0.2) 0px 12px 28px 0px,
    rgba(0, 0, 0, 0.358) 0px 2px 15px 0px,
    rgba(255, 255, 255, 0.05) 0px 0px 0px 1px inset;
  border-radius: 3px;

  img {
    width: 70%;
    height: 70%;
  }
}

.choose_btn {
  padding: 2px 25px;
  font-size: 10px !important;
  font-weight: bold;
  color: white;
  background-color: #0b0156;
  border-radius: 5px;
}

.camera {
  width: 35px;
  height: 35px;
  object-fit: contain;
}
.select {
  width: 100%;
  height: 100%;
}
.remove-btn {
  position: absolute;
  top: -8px;
  right: -8px;
  background: transparent;
}
</style>
