import { makeHandler } from "@keystatic/astro/api";
import keystaticConfig from "../../../../keystatic.config";
import { APIContext } from "astro";

export const all = ({ ...params }: APIContext) => {
	if (import.meta.env.MODE === "production") {
		return params.redirect("/", 307);
	}

	return makeHandler({
		config: keystaticConfig,
	})(params);
};

export const prerender = false;
