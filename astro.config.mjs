import { defineConfig, passthroughImageService } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import markdoc from "@astrojs/markdoc";

// https://astro.build/config
export default defineConfig({
	// Served from GitHub Pages under /love-this-website/
	site: "https://luchetocsl.github.io",
	base: "/love-this-website/",
	integrations: [mdx(), sitemap({}), react(), markdoc()],

	image: {
		service: passthroughImageService(),
	},
});
