<template>
  <div  v-if="textarea"  :class="['form-group' , { 'start': start }]">
    <textarea
      :class="mode"
      :id="id"
      :placeholder="placeholder"
      :readonly="readonly"
      rows="4"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
    ></textarea>
    <label
      :for="id"
      class="form-label floating-label"
      :class="{ active: modelValue }"
    >
      <span class="m-end-5">
        <slot></slot>
      </span>
    </label>
  </div>
  <div  :class="['form-group' , { 'start': start }]" v-else> 
    
    <input
      :type="type"
      :class="mode"
      :placeholder="placeholder"
      :readonly="readonly"
      :id="id"
      ref="theInput"
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
      :disabled="disabled"

    />
    <label
      :for="id"
      class="form-label floating-label"
      :class="{ active: modelValue }"
    >
      <span class="m-end-5">
        <slot></slot>
      </span>
    </label>
    <div v-if="icon">
      <div class="input_icon end">
        <slot name="icon"></slot>
      </div>
    </div>
  </div>
</template>
<script>

export default {
  emits: ["update:modelValue"],
  props: {
    modelValue: {
      type: String,
      required: true,
      default: null,
    },
    type: {
      type: String,
      required: false,
      default: null,
    },
    mode: {
      type: Array,
      required: false,
      default: "form-control",
    },
    id: {
      type: String,
      required: true,
      default: null,
    },
    textarea: {
      type: Boolean,
      required: false,
      default: false,
    },
    readonly: {
      type: Boolean,
      required: false,
      default: false,
    },
    placeholder: {
      required: false,
      default: null,
    },
    name: {
      type: String,
      required: false,
      default: null,
    },
    rules: {
      type: String,
      required: false,
      default: null,
    },
    disabled: {
      type: Boolean,
      required: false,
      default: false,
    },
    label: {
      type: Boolean,
      required: false,
      default: false,
    },
    icon: {
      type: Boolean,
      required: false,
      default: false,
    },
    start:{
      type: Boolean,
      required: false,
      default: false,
    }
  },
};
</script>
