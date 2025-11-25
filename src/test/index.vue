<template>
	<div class="Page">
		<div class="Test">
			<XmDev v-model="content" />
		</div>

		<div class="Value">{{ content }}</div>
	</div>
</template>

<script setup>
	import XmDev from '@/coms/XmDev.vue';
	import { ref } from 'vue';

	const content = ref('测试');
</script>

<style>
	@import './reset.css';
</style>
<style scoped>
	.Page {
		width: 100vw;
		height: 100vh;
		overflow: hidden;

		display: flex;
		flex-direction: column;
	}
	.Test {
		flex: 1;
	}
	.Value {
		flex: 1;
		border-top: 1px solid #000;
	}
</style>
