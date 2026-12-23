import { defaultPlugins, defineFibel, type FibelPlugin } from "@k2b/fibel";
import {
  assistantPlugin,
  imprintPlugin,
  mcpPlugin,
  providerFromEnv,
} from "@k2b/fibel/plugins";

const assistantPlugins = process.env.FIBEL_AI_MODEL?.trim()
  ? [
      assistantPlugin({
        provider: providerFromEnv(),
        launcherLabel: "Ask Pulse Docs",
        systemPrompt:
          "Help administrators install, configure, and troubleshoot Pulse Ingestors. Base answers on the documentation and keep commands precise.",
      }),
    ]
  : [];

const wordmarkFont: FibelPlugin = {
  name: "wordmark-font",
  setup: (context) => {
    context.headTags.push(
      () => `<link rel="preload" href="/assets/fonts/outfit-500.woff2" as="font" type="font/woff2" crossorigin>
    <style>@font-face{font-family:Outfit;font-weight:500;font-display:swap;src:url(/assets/fonts/outfit-500.woff2) format("woff2")}.fibel-brand{font-family:Outfit,sans-serif;letter-spacing:0}.fibel-brand .fibel-logo{width:1.25em;height:1.25em}</style>`,
    );
  },
};

export default defineFibel({
  title: "Pulse Ingestors",
  description: "Install, configure, and operate Pulse telemetry ingestors for infrastructure monitoring.",
  siteUrl: process.env.FIBEL_SITE_URL,
  locales: [{ code: "en", label: "English" }],
  defaultLocale: "en",
  header: { title: "pulse ingestors", logo: "/assets/logo.svg" },
  theme: { accent: { light: "#4338ca", dark: "#a5b4fc" } },
  headerLinks: [
    { label: "Home", value: "/" },
    { label: "Install", value: "/getting-started" },
    { label: "Modules", value: "/modules" },
  ],
  seo: {
    favicon: "/assets/favicon.svg",
    disallow: [],
  },
  routing: {
    basePath: "",
    internalPath: "/_fibel",
    assetsPath: "/assets",
  },
  plugins: [
    // The default layout of Fibel 0.12.0 ships without its column styles.
    ...defaultPlugins({ layout: { reader: true } }),
    wordmarkFont,
    ...assistantPlugins,
    mcpPlugin(),
    imprintPlugin({ url: "https://impressum.valentin-kolb.com" }),
  ],
});
