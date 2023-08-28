import { getCollection } from "astro:content";

export async function getPostsByTag(tag) {
	// Fetch all posts from the blog collection
	const allPosts = await getCollection("blog");

	// Filter posts by the given tag
	const taggedPosts = allPosts.filter((post) => post.data.tags.includes(tag));

	// Return the filtered posts
	return taggedPosts;
}

export async function getAllTags() {
	// Fetch all posts from the blog collection
	const allPosts = await getCollection("blog");

	// Extract all tags from posts
	let allTags = [];
	allPosts.forEach((post) => {
		if (post.data.tags) {
			allTags = [...allTags, ...post.data.tags];
		}
	});

	// Return unique tags
	return [...new Set(allTags)];
}
