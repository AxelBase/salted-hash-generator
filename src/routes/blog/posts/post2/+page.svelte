<!-- src/routes/blog/posts/post2/+page.svelte -->
<script>
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>Understanding SHA-256 | AxelBase Blog</title>
	<meta name="description" content="Explore SHA-256, the secure cryptographic hash function used in the AxelBase Salted Hash Generator, its design principles, and why it remains a trusted standard." />
	<meta name="robots" content="index, follow" />
	<meta property="og:title" content="Understanding SHA-256 | AxelBase Blog" />
	<meta property="og:description" content="Explore SHA-256, the secure cryptographic hash function used in the AxelBase Salted Hash Generator, its design principles, and why it remains a trusted standard." />
	<meta property="og:url" content="{base}/blog/posts/post2" />
	<meta property="og:type" content="article" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout"   style="padding-top: 100px">
	<div class="breadcrumbs">
		<a href="{base}/blog">Blog</a>
		<span>/</span>
		<p>Understanding SHA-256</p>
	</div>

	<article class="prose">
		<h1>Understanding SHA-256</h1>
		<p class="post-meta">Published: December 11, 2025</p>

		<p>SHA-256, part of the SHA-2 family developed by the National Security Agency, is one of the most widely used cryptographic hash functions today. It takes an input of any size and produces a fixed 256-bit (64-character hexadecimal) hash value. This function is the core of the AxelBase Salted Hash Generator, ensuring consistent and secure output for all salted inputs.</p>

		<p>The strength of SHA-256 lies in its one-way nature and collision resistance. It is computationally infeasible to reverse the hash to recover the original input or find two different inputs that produce the same hash. These properties make it ideal for data integrity verification, digital signatures, and password hashing when combined with salting.</p>

		<h2>Core Properties of SHA-256</h2>
		<p>SHA-256 operates through a series of mathematical operations including bitwise functions, modular additions, and logical operations across 64 rounds. It processes input in 512-bit blocks, padding the message as needed. The algorithm maintains eight 32-bit working variables that are constantly updated throughout the process.</p>

		<p>Avalanche effect is a key feature: even a single bit change in the input dramatically alters the output hash. This sensitivity ensures that salted inputs, even when differing by just the salt, result in completely unrelated hashes.</p>

		<h3>Why SHA-256 Remains Secure</h3>
		<ul>
			<li>High collision resistance with 2^128 theoretical complexity</li>
			<li>Preimage resistance prevents finding an input from a given hash</li>
			<li>Extensively studied and trusted by cryptographic standards</li>
			<li>No practical attacks discovered despite years of scrutiny</li>
		</ul>

		<h3>Implementation in Browsers</h3>
		<p>Modern browsers implement SHA-256 natively through the Web Crypto API, allowing secure client-side hashing without external dependencies. This enables tools like the AxelBase generator to perform all computations locally, ensuring user data never leaves the browser.</p>

		<h2>FAQ</h2>
		<details>
			<summary>Is SHA-256 still considered secure?</summary>
			<p>Yes, as of 2025, SHA-256 remains cryptographically secure for nearly all applications including password hashing when properly salted.</p>
		</details>
		<details>
			<summary>How does SHA-256 differ from SHA-1?</summary>
			<p>SHA-1 has known vulnerabilities and collisions; SHA-256 uses a larger digest and stronger design.</p>
		</details>
		<details>
			<summary>Can quantum computers break SHA-256?</summary>
			<p>Quantum computers reduce preimage attack complexity but still require infeasible resources for practical breaks.</p>
		</details>

		<p class="italic-note">SHA-256 continues to be a cornerstone of modern cryptographic security.</p>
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