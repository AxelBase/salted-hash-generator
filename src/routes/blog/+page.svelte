<script>
    import { base } from '$app/paths';

	const posts = [
		{ href: '/blog/posts/post1', title: 'What is a Salted Hash?', description: 'An introduction to salted hashing and how adding a custom salt improves security over plain hashing.' },
		{ href: '/blog/posts/post2', title: 'Understanding SHA-256', description: 'A deep dive into the SHA-256 cryptographic hash function used in this generator.' },
		{ href: '/blog/posts/post3', title: 'How Salting Works in Practice', description: 'Explains the concatenation process: value + salt → SHA-256 hash, with real examples.' },
		{ href: '/blog/posts/post4', title: 'Why Custom Salts Matter', description: 'The role of unique salts in preventing rainbow table attacks and ensuring hash uniqueness.' },
		{ href: '/blog/posts/post5', title: 'Client-Side Hashing Benefits', description: 'Why performing salted hashing entirely in the browser enhances privacy and security.' },
		{ href: '/blog/posts/post6', title: 'Common Salting Mistakes', description: 'Avoiding pitfalls like short salts, reused salts, and predictable salt generation.' },
		{ href: '/blog/posts/post7', title: 'Best Practices for Salted Hashes', description: 'Guidelines for salt length, randomness, and when to use salted SHA-256 effectively.' }
	];
</script>

<svelte:head>
    <title>Blog | AxelBase – Salted Hash
Generator Insights</title>
    <meta name="description" content="Explore
technical insights, explanations, and best practices for salted SHA-256 hashing
with the AxelBase utility." />
</svelte:head>

<div class="container fade-in blog-index" style="padding-top: 150px">
    <header class="blog-header">
        <h1><i class="bi
bi-journal-text"></i> Blog: Salted Hash Insights</h1>
        <p class="subtitle">
            Deep dives into
salted hashing, SHA-256 mechanics, security benefits, and practical usage of
the AxelBase Salted Hash Generator.
        </p>
    </header>

    <div class="posts-grid">
        {#each posts as post}
            <a href="{base}{post.href}"
class="card post-card glass-card text-decoration-none">
                <div
class="card-body d-flex flex-column">
                    <h2 class="post-title">{post.title}</h2>
                    <p class="post-description">{post.description}</p>
                    <span class="read-more mt-auto">Read Article
&rarr;</span>
                </div>
            </a>
        {/each}
    </div>
</div>

<style>
    .blog-index {
        padding-top: 2rem;
        padding-bottom: 4rem;
    }

    .blog-header {
        text-align: center;
        margin-bottom: 3rem;
        border-bottom: 1px solid var(--glass-border); /* Used CSS Variable */
        padding-bottom: 2rem;
    }

    .blog-header h1 {
        font-size: 2.8rem;
        margin-bottom: 1rem;
        color: var(--pearl-gold); /* Used CSS Variable */
    }

    .subtitle {
        font-size: 1.1rem;
        color: var(--color-text-muted); /* Used CSS Variable */
        max-width: 700px;
        margin: 0 auto;
        line-height: 1.7;
    }

    .posts-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill,
minmax(300px, 1fr));
        gap: 1.5rem;
    }

    .post-card {
        /* Removed fixed background/border and added glass-card class in HTML */
        transition: transform 0.2s, box-shadow 0.2s;
        /* The custom glass-card style in app.css handles the main styling */
    }

    /* .post-card:hover styles are handled by the .glass-card:hover in app.css, but we'll keep custom hover for color change */
    
    .post-title {
        font-size: 1.25rem;
        color: var(--pearl-gold); /* Used CSS Variable */
        margin-bottom: 0.75rem;
    }

    .post-description {
        color: var(--color-text-main); /* Used CSS Variable */
        flex-grow: 1;
        margin-bottom: 1rem;
    }

    .read-more {
        color: var(--pearl-gold); /* Used CSS Variable */
        font-weight: 600;
        transition: transform 0.2s;
    }

    .post-card:hover .read-more {
        transform: translateX(5px);
        color: var(--pearl-gold-light); /* Used CSS Variable */
    }
</style>