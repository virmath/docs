import { defineConfig } from "vitepress";

export default defineConfig({
  markdown: {
    math: true,
    image: {
      lazyLoading: true,
    },
  },
  head: [["link", { rel: "icon", href: "/favicon.ico" }]],
  locales: {
    root: {
      label: "中文",
      lang: "zh",
      title: "虚数精灵",
      themeConfig: {
        logo: "/favicon.ico",
        nav: [
          { text: "主页", link: "/index" },
          { text: "公告", link: "/docs/announcements" },
          { text: "文档", link: "/docs/introduction" },
        ],

        outline: "deep",

        sidebar: [
          {
            text: "概览",
            items: [
              { text: "简介", link: "/docs/introduction" },
              { text: "系统要求", link: "/docs/system-requirements" },
              { text: "全部下载", link: "/docs/downloads" },
              { text: "更新日志", link: "/docs/changelog" },
            ],
          },
          {
            text: "使用指南",
            items: [
              { text: "快速入门", link: "/docs/quick-start" },
              { text: "输入模拟", link: "/docs/input-simulation" },
              { text: "核心功能", link: "/docs/core-features" },
              { text: "命令行工具（CLI）", link: "/docs/cli" },
            ],
          },
          {
            text: "参考",
            items: [
              { text: "选项，连接器和数据的类型", link: "/docs/rules/data-types" },
              { text: "键盘按键选择器可选值", link: "/docs/rules/keyboard-key-selector-values" },
              { text: "鼠标按钮选择器可选值", link: "/docs/rules/mouse-button-selector-values" },
              {
                text: "节点执行规则",
                link: "/docs/rules/node-execution-rules",
              },
              { text: "连接规则", link: "/docs/rules/connection-rules" },
              { text: "Python 程序", link: "/docs/rules/python-programs" },
              { text: "Lua 程序", link: "/docs/rules/lua-programs" },
              { text: "节点参考", link: "/docs/node-reference" },
            ],
          },
          {
            text: "其他",
            items: [
              { text: "常见问题 (FAQ)", link: "/docs/faq" },
              { text: "用户协议", link: "/docs/terms-of-service" },
              { text: "隐私政策", link: "/docs/privacy-policy" },
            ],
          },
        ],

        socialLinks: [
          // { icon: 'github', link: 'https://github.com/virmath/docs' }
        ],

        footer: {
          message:
            '<a href="https://beian.miit.gov.cn">桂ICP备20002246号-2</a><br /><a href="https://beian.mps.gov.cn/#/query/webSearch?code=45080202000392" rel="noreferrer" target="_blank">桂公网安备45080202000392号</a>',
        },
      },
    },
    en: {
      label: "English",
      lang: "en",
      title: "Virmath Elf",
      themeConfig: {
        logo: "/favicon.ico",
        nav: [
          { text: "Home", link: "/en/index" },
          { text: "Announcement", link: "/en/docs/announcements" },
          { text: "Documents", link: "/en/docs/introduction" },
        ],

        sidebar: [
          {
            text: "Overview",
            items: [
              { text: "Introduction", link: "/en/docs/introduction" },
              {
                text: "System Requirements",
                link: "/en/docs/system-requirements",
              },
              { text: "Downloads", link: "/en/docs/downloads" },
              { text: "Changelog", link: "/en/docs/changelog" },
            ],
          },
          {
            text: "User Guide",
            items: [
              { text: "Quick Start", link: "/en/docs/quick-start" },
              { text: "Input Simulation", link: "/en/docs/input-simulation" },
              { text: "Core Features", link: "/en/docs/core-features" },
              { text: "Command Line Interface (CLI)", link: "/en/docs/cli" },
            ],
          },
          {
            text: "Reference",
            items: [
              { text: "Node Reference", link: "/en/docs/node-reference" },
            ],
          },
          {
            text: "Other",
            items: [
              { text: "FAQ", link: "/en/docs/faq" },
              { text: "Terms of Service", link: "/en/docs/terms-of-service" },
              { text: "Privacy Policy", link: "/en/docs/privacy-policy" },
            ],
          },
        ],

        socialLinks: [
          // { icon: 'github', link: 'https://github.com/virmath/docs' }
        ],

        footer: {
          message:
            '<a href="https://beian.miit.gov.cn">桂ICP备20002246号-2</a><br /><a href="https://beian.mps.gov.cn/#/query/webSearch?code=45080202000392" rel="noreferrer" target="_blank">桂公网安备45080202000392号</a>',
        },
      },
    },
  },
});
