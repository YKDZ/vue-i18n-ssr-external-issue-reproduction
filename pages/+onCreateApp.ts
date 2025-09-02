import { PageContextServer } from "vike/types";
import { createI18n } from "vue-i18n";

export const onCreateApp = async (ctx: PageContextServer) => {
  ctx.app?.use(createI18n({}));
};
