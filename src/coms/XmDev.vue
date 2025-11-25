<template>
	<div class="xm-dev__root xm-dev" :class="{ light: !dark, dark: dark }">
		<div>{{ locale.hello }}</div>
		<div>{{ curr }}</div>
	</div>
</template>

<script setup>
	// 导入 -------------------------------------------------------------------------------------------
	import { computed } from 'vue';

	// 收 & 传 -------------------------------------------------------------------------------------------
	const props = defineProps({
		modelValue: { type: String, default: '' },
		lang: { type: String, default: 'cn', validator: ValidateLang },
		dark: { type: Boolean, default: false },
	});
	const emits = defineEmits(['update:modelValue']);

	// 国际化 -------------------------------------------------------------------------------------------
	import { GetLocale, ValidateLang } from '@/locale/index.js';
	const locale = GetLocale(props.lang);

	// 双向绑定 -------------------------------------------------------------------------------------------
	const curr = computed({ get: () => props.modelValue, set: v => emits('update:modelValue', v) });
</script>

<style>
	@import '@/style/theme.css';
</style>
<style scoped>
	/* .xm-dev { } */
</style>
