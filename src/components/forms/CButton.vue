<template>
  <button
    type="button"
    :disabled="disabled"
    class="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[10px] font-semibold text-white transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-50"
    :class="[
      variant === 'primary'
        ? 'bg-[#e83e42] hover:bg-[#ff535a]'
        : 'bg-[#2d2e3d] hover:bg-[#3a3c50]',
      size === 'md'
        ? 'min-h-11 px-5 text-base'
        : size === 'lg'
          ? 'min-h-12 px-7 text-lg'
          : 'min-h-[60px] px-10 text-xl'
    ]"
  >
    <slot name="prefix" />
    {{ text }}
    <slot name="suffix" />
  </button>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    text?: string
    variant?: 'primary' | 'secondary'
    size?: 'md' | 'lg' | 'xl'
    disabled?: boolean
  }>(),
  {
    text: 'Button',
    variant: 'primary',
    size: 'md',
    disabled: false
  }
)
</script>
