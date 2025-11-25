/**
 * 自动导入当前目录下的所有语言文件
 * 自动构建语言映射, 根据传入的lang返回对应配置
 */

// 自动导入
const languageModules = import.meta.glob('./[a-z]*.js', { eager: true });

// 构建语言映射对象
const langMap = {};
for (const [filePath, module] of Object.entries(languageModules)) {
	const langName = filePath.split('/').pop().split('.')[0];
	langMap[langName] = module.default;
}

// 语言列表
export const LangList = Object.keys(langMap);

// 验证语言
export const ValidateLang = lang => {
	return LangList.includes(lang.toLowerCase());
};

// 获取语言配置
export const GetLocale = lang => {
	const lowerLang = lang.toLowerCase();
	return langMap[lowerLang] || langMap.cn;
};
