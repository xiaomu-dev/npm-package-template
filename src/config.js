// vite配置
export const viteCfg = {
	libName: 'XmDev',
	libFileName: format => `xm-dev.${format}.js`,
	libFormats: ['es', 'umd'],
	buildMinify: false,

	devHost: true,
	devOpen: true,
	devPort: 666,
};

// 项目配置
export const xmCfg = {};
