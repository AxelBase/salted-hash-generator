<!-- src/routes/blog/posts/post4/+page.svelte -->
<script>
	import { base } from '$app/paths';
</script>

<svelte:head>
	<title>Why Custom Salts Matter | AxelBase Blog</title>
	<meta name="description" content="Discover why unique custom salts are essential for preventing rainbow table attacks and ensuring every salted hash remains distinct and secure." />
	<meta name="robots" content="index, follow" />
	<meta property="og:title" content="Why Custom Salts Matter | AxelBase Blog" />
	<meta property="og:description" content="Discover why unique custom salts are essential for preventing rainbow table attacks and ensuring every salted hash remains distinct and secure." />
	<meta property="og:url" content="{base}/blog/posts/post4" />
	<meta property="og:type" content="article" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container fade-in post-layout"   style="padding-top: 100px">
	<div class="breadcrumbs">
		<a href="{base}/blog">Blog</a>
		<span>/</span>
		<p>Why Custom Salts Matter</p>
	</div>

	<article class="prose">
		<h1>Why Custom Salts Matter</h1>
		<p class="post-meta">Published: December 11, 2025</p>

		<p>Custom salts play a critical role in modern cryptographic practices by ensuring that even identical inputs produce completely different hashes. When the same value is hashed without a salt, the result is always identical, making it vulnerable to precomputed attacks. Adding a unique custom salt to each input eliminates this weakness and significantly raises the security barrier.</p>

		<p>The primary threat that salts address is the rainbow table attack. These tables contain millions of pre-calculated hashes for common values. If an attacker obtains a database of unsalted hashes, they can simply look up the original values in seconds. A custom salt forces the attacker to recompute the entire table for that specific salt, which is computationally impractical when salts are long and unique.</p>

		<h2>The Power of Uniqueness</h2>
		<p>Every custom salt creates a new hash space. Two users with the same input value will have entirely different hashes if their salts differ even slightly. This uniqueness protects against bulk attacks where attackers try to crack multiple entries at once using the same precomputed data. The AxelBase generator allows full control over the salt, helping users understand how even small variations dramatically change the output.</p>

		<p>In real systems, salts are typically generated randomly for each entry and stored alongside the hash. This approach ensures maximum protection without requiring the salt to be secret. The strength comes from the difficulty of recomputing hashes for each unique salt value.</p>

		<h3>Benefits of Strong Custom Salts</h3>
		<ul>
			<li>Prevents use of precomputed rainbow tables entirely</li>
			<li>Makes brute-force attacks per-entry rather than global</li>
			<li>Protects common or weak inputs from instant reversal</li>
			<li>Adds no meaningful performance cost to hashing</li>
		</ul>

		<h3>Practical Implications</h3>
		<p>Organizations handling sensitive data rely on unique salts to maintain security even if hashes are exposed. The custom salt feature demonstrates this principle clearly: changing just one character in the salt produces a completely different result, illustrating why attackers cannot reuse their work across different salts.</p>

		<h2>FAQ</h2>
		<details>
			<summary>Do salts need to be random?</summary>
			<p>Random salts are ideal, but any sufficiently unique and long salt provides strong protection.</p>
		</details>
		<details>
			<summary>Can attackers guess custom salts?</summary>
			<p>Guessing a long custom salt is as difficult as guessing the original input itself.</p>
		</details>
		<details>
			<summary>Is a short salt better than no salt?</summary>
			<p>Yes, but longer unique salts provide exponentially greater protection.</p>
		</details>

		<p class="italic-note">Custom salts transform good hashing into robust, attack-resistant security.</p>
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