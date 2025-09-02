import type { Config } from "vike/types";
import vikeVue from "vike-vue/config";
import Layout from "../layouts/LayoutDefault.vue";
import vikeServer from "vike-server/config";

export default {
  Layout,

  title: "My Vike App",
  description: "Demo showcasing Vike",

  // @ts-expect-error - Not matter :)
  extends: [vikeVue, vikeServer],

  server: {
    entry: "server/index.ts",
  },

  filesystemRoutingRoot: "/",
} satisfies Config;
