import md from "unplugin-vue-markdown/vite";
import vue from "@vitejs/plugin-vue";
import vike from "vike/plugin";
import { defineConfig } from "vite";

export default defineConfig({
  ssr: {
    // Issues can be fixed by add vue-i18n to noExternal
    // noExternal: ["vue-i18n"],
  },

  plugins: [
    vike(),
    vue({
      include: [/\.vue$/, /\.md$/],
    }),
    md({}),
  ],
  build: {
    target: "es2022",
  },
});
