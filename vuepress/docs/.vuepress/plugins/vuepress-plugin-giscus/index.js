import sharedUtils from "@vuepress/shared-utils";

module.exports = (options) => ({
    name: "vuepress-plugin-giscus",
    enhanceAppFiles: sharedUtils.path.resolve(__dirname, "enhanceAppFile.js"),
    globalUIComponents: ["GiscusComment"],
    define() {
        return {
            GISCUS_CONFIG: options || {},
        };
    },
});
