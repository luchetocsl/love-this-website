import { defineConfig, passthroughImageService } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import markdoc from "@astrojs/markdoc";

// https://astro.build/config
export default defineConfig({
	site: "https://lovethisweb.site",
	integrations: [mdx(), sitemap({}), react(), markdoc()],
	output: "hybrid",

	image: {
		service: passthroughImageService(),
	},
});
