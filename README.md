# Reproduction

1. `pnpm install`
2. `pnpm build`
3. `pnpm preview`

Then you can see error like this in server console:

```shell
PS C:\Users\YKDZ\Desktop\my-app> pnpm preview

> @ preview C:\Users\YKDZ\Desktop\my-app
> cross-env NODE_ENV=production node dist/server/index.js

Server running at http://localhost:3000
file:///C:/Users/YKDZ/Desktop/my-app/node_modules/.pnpm/vue-i18n@11.1.11_vue@3.5.21_typescript@5.9.2_/node_modules/vue-i18n/dist/vue-i18n.mjs:2064
            if (((process.env.NODE_ENV !== 'production') || __VUE_PROD_DEVTOOLS__) && !false) {
                                                            ^

ReferenceError: __VUE_PROD_DEVTOOLS__ is not defined
    at Object.install (file:///C:/Users/YKDZ/Desktop/my-app/node_modules/.pnpm/vue-i18n@11.1.11_vue@3.5.21_typescript@5.9.2_/node_modules/vue-i18n/dist/vue-i18n.mjs:2064:61)
    at Object.use (C:\Users\YKDZ\Desktop\my-app\node_modules\.pnpm\@vue+runtime-core@3.5.21\node_modules\@vue\runtime-core\dist\runtime-core.cjs.prod.js:2995:18)
    at onCreateApp (file:///C:/Users/YKDZ/Desktop/my-app/dist/server/entries/pages_index.mjs:43:12)
    at file:///C:/Users/YKDZ/Desktop/my-app/node_modules/.pnpm/vike-vue@0.9.2_vike@0.4.238_fa18f387c1acb616273f321ab9e11cd4/node_modules/vike-vue/dist/getHeadSetting-CluLhiHU.js:18:14
    at Array.map (<anonymous>)
    at callCumulativeHooks (file:///C:/Users/YKDZ/Desktop/my-app/node_modules/.pnpm/vike-vue@0.9.2_vike@0.4.238_fa18f387c1acb616273f321ab9e11cd4/node_modules/vike-vue/dist/getHeadSetting-CluLhiHU.js:15:33)
    at createVueApp (file:///C:/Users/YKDZ/Desktop/my-app/node_modules/.pnpm/vike-vue@0.9.2_vike@0.4.238_fa18f387c1acb616273f321ab9e11cd4/node_modules/vike-vue/dist/getHeadSetting-CluLhiHU.js:74:9)
    at renderPageToHtml (file:///C:/Users/YKDZ/Desktop/my-app/node_modules/.pnpm/vike-vue@0.9.2_vike@0.4.238_fa18f387c1acb616273f321ab9e11cd4/node_modules/vike-vue/dist/integration/onRenderHtml.js:74:33)
    at Object.onRenderHtml [as hookFn] (file:///C:/Users/YKDZ/Desktop/my-app/node_modules/.pnpm/vike-vue@0.9.2_vike@0.4.238_fa18f387c1acb616273f321ab9e11cd4/node_modules/vike-vue/dist/integration/onRenderHtml.js:27:38)
    at file:///C:/Users/YKDZ/Desktop/my-app/node_modules/.pnpm/vike@0.4.238_vite@7.1.4_@types+node@20.19.11_tsx@4.20.5_/node_modules/vike/dist/esm/shared/hooks/execHook.js:37:65

Node.js v22.17.1
 ELIFECYCLE  Command failed with exit code 1.
```

# Fix

This error can be fixed by add `vue-i18n` to `noExternal` in [`vite.config.ts`](./vite.config.ts):
