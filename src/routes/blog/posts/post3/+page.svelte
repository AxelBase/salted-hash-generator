<!-- src/routes/blog/posts/post3/+page.svelte -->
<script>
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>How Salting Works in Practice | AxelBase Blog</title>
	<meta name="description" content="A practical explanation of how salting is implemented in the AxelBase tool: concatenating value and custom salt before SHA-256 hashing, with real examples." />
	<meta name="robots" content="index, follow" />
	<meta property="og:title" content="How Salting Works in Practice | AxelBase Blog" />
	<meta property="og:description" content="A practical explanation of how salting is implemented in the AxelBase tool: concatenating value and custom salt before SHA-256 hashing, with real examples." />
	<meta property="og:url" content="{base}/blog/posts/post3" />
	<meta property="og:type" content="article" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout"   style="padding-top: 100px">
	<div class="breadcrumbs">
		<a href="{base}/blog">Blog</a>
		<span>/</span>
		<p>How Salting Works in Practice</p>
	</div>

	<article class="prose">
		<h1>How Salting Works in Practice</h1>
		<p class="post-meta">Published: December 11, 2025</p>

		<p>In practice, salting is a simple yet effective process: a unique string is combined with the original input before hashing. The AxelBase Salted Hash Generator demonstrates this clearly by allowing users to provide both a value and a custom salt, then concatenating them in the order value followed by salt before applying SHA-256.</p>

		<p>The concatenation step is crucial. The tool takes the exact string entered as the value, appends the exact string entered as the salt without any separators, and feeds the combined result into the cryptographic function. This direct approach ensures predictability during verification while maintaining security through uniqueness.</p>

		<h2>Step-by-Step Process</h2>
		<p>When you enter "hello" as the value and "world" as the salt, the generator creates the string "helloworld". This combined string is then processed by SHA-256, resulting in a consistent 64-character hexadecimal hash. The same inputs will always produce the same output, allowing reliable verification.</p>

		<p>This deterministic behavior is essential. In real systems, the stored salt is reused exactly during login attempts to recreate the identical hash for comparison. The custom salt feature in this utility lets users experiment with different salts to observe how even small changes dramatically alter the final hash.</p>

		<h3>Practical Examples</h3>
		<ul>
			<li>Input "password" with salt "user123" produces a unique hash</li>
			<li>The same "password" with salt "user456" produces a completely different hash</li>
			<li>Changing capitalization or adding spaces changes everything</li>
			<li>Longer salts increase uniqueness without slowing computation</li>
		</ul>

		<h3>Why This Approach Works</h3>
		<p>The simplicity of direct concatenation combined with a strong hash function provides robust protection. Attackers cannot use precomputed tables because each salt creates a new hash space. The client-side implementation ensures the original value never leaves your browser.</p>

		<h2>FAQ</h2>
		<details>
			<summary>Does the order of value and salt matter?</summary>
			<p>Yes, this tool uses value + salt consistently. Changing order would produce different hashes.</p>
		</details>
		<details>
			<summary>Can I use the same salt for multiple values?</summary>
			<p>Technically yes, but best practice uses unique salts per entry for maximum security.</p>
		</details>
		<details>
			<summary>Are separators needed between value and salt?</summary>
			<p>No, direct concatenation is standard and sufficient when salts are unique.</p>
		</details>

		<p class="italic-note">Practical salting transforms theoretical security into real-world protection.</p>
	</article>
</div>

<style>
    /* REUSABLE STYLING BLOCK FOR BLOG POSTS 
        *** You can copy this entire <style> block into posts 2-7 ***
    */
    .post-layout {
        max-width: 800px;
        padding-top: 2rem;
        padding-bottom: 4rem;
    }
    .breadcrumbs {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 1.5rem;
        font-size: 0.9rem;
        color: var(--color-text-muted);
    }
    .breadcrumbs a {
        color: var(--pearl-gold);
    }
    .breadcrumbs a:hover {
        text-decoration: underline;
    }
    .breadcrumbs p {
        margin: 0;
    }
    .prose {
        line-height: 1.8;
    }
    .prose .post-meta {
        color: var(--color-text-muted);
        font-size: 0.9rem;
        margin-bottom: 2rem;
        border-bottom: 1px solid var(--glass-border);
        padding-bottom: 1rem;
    }
    .prose h1, .prose h2, .prose h3 {
        color: var(--pearl-gold);
    }
    .prose h1 {
        font-size: 2.5rem;
        margin-bottom: 0.5rem;
    }
    .prose h2 {
        margin-top: 2.5rem;
        border-bottom: 1px solid var(--glass-border);
        padding-bottom: 0.5rem;
    }
    .prose p {
        color: var(--color-text-main);
    }
    .prose ul {
        list-style-type: '→ ';
        padding-left: 1.5rem;
        color: var(--color-text-main);
    }
    .prose ul li::marker {
        color: var(--pearl-gold);
    }
    .prose ul li {
        padding-left: 0.5rem;
        margin-bottom: 0.5rem;
    }
    /* Details/FAQ Styling (Theme-aware) */
    .prose details {
        background: var(--input-bg); /* Use a slightly offset background for contrast */
        border: 1px solid var(--glass-border);
        border-radius: 6px;
        padding: 1rem;
        margin-bottom: 1rem;
        transition: background-color 0.2s ease;
    }
    .prose details[open] {
        background-color: var(--primary-bg); /* Use primary background when open */
    }
    .prose summary {
        cursor: pointer;
        font-weight: 600;
        color: var(--pearl-gold);
        list-style: none;
    }
    .prose summary::-webkit-details-marker {
        display: none;
    }
    .prose summary::before {
        content: '+';
        margin-right: 0.75rem;
        color: var(--pearl-gold);
        font-weight: bold;
        display: inline-block;
        transition: transform 0.2s ease;
    }
    .prose details[open] summary::before {
        transform: rotate(45deg);
    }
    .prose details p {
        margin-top: 1rem;
        padding-left: 1.5rem;
        border-left: 2px solid var(--pearl-gold);
        color: var(--color-text-main);
    }
    .prose .italic-note {
        font-style: italic;
        color: var(--color-text-muted);
        text-align: center;
        margin-top: 3rem;
    }
</style>