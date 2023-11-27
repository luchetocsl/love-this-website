// keystatic.config.ts
import { config, fields, collection } from "@keystatic/core";

export default config({
	storage: {
		kind: "local",
		// repo: {
		// 	owner: "luchetocsl",
		// 	name: "love-this-website",
		// 	// gitignore aqui cuando pueda
		// },
	},
	collections: {
		posts: collection({
			label: "Posts",
			slugField: "title",
			path: "src/content/blog/*",
			entryLayout: "content",
			format: { contentField: "content" },
			schema: {
				title: fields.slug({ name: { label: "Title" } }),
				content: fields.document({
					label: "Content",
					formatting: true,
					dividers: true,
					links: true,
					images: {
						directory: "src/content/blog/_images",
						publicPath: "/src/content/blog/_images/",
						schema: {
							title: fields.text({
								label: "Caption",
								description:
									"The text to display under the image in a caption.",
							}),
						},
					},
				}),
				description: fields.text({
					label: "Description",
					description: "The website description",
				}),
				pubDate: fields.date({
					label: "Publish Date",
					description: "The date the post was published",
				}),
				heroImage: fields.image({
					label: "Hero Image",
					description: "The hero image of the post",
					directory: "public/img/",
					publicPath: "/img/",
				}),
				url: fields.url({
					label: "URL",
					description: "The URL of the page",
				}),

				tags: fields.array(fields.text({ label: "Tag" }), {
					label: "Tag",
					itemLabel: (props) => props.value,
				}),
				number: fields.integer({
					label: "number",
					description: "he number of the post",
					validation: {
						min: 0,
					},
				}),
			},
		}),
	},
});
