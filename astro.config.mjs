import { defineConfig, passthroughImageService } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import markdoc from "@astrojs/markdoc";

import keystatic from "@keystatic/astro";

import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
	site: "https://lovethisweb.site",
	integrations: [
		mdx(),
		sitemap({
			filter: (page) => !page.includes("keystatic"),
		}),
		react(),
		markdoc(),
		keystatic(),
	],
	output: "hybrid",
	adapter: cloudflare(),
	image: {
		service: passthroughImageService(),
	},
});
