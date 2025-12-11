<script>
    import { base } from '$app/paths';
</script>

<svelte:head>
    <title>404 Not Found | AxelBase – Salted
Hash Generator</title>
    <meta name="description" content="The
page you requested could not be found on the AxelBase Salted Hash
Generator." />
    <meta name="robots" content="noindex"
/>
    <meta property="og:title" content="404
Not Found | AxelBase – Salted Hash Generator" />
    <meta property="og:description" content="The
page you requested could not be found on the AxelBase Salted Hash
Generator." />
    <meta property="og:url" content="{base}/404"
/>
    <meta property="og:type" content="website"
/>
    <meta name="twitter:card" content="summary_large_image"
/>
</svelte:head>

<div class="container fade-in post-layout
text-center">
    <div class="breadcrumbs">
        <a href="{base}/">Home</a>
        <span>/</span>
        <p>404 Not Found</p>
    </div>

    <article class="prose">
        <h1>404 — Page Not Found</h1>

        <p class="post-meta">Last
Updated: December 11, 2025</p>

        <p>We’re sorry — the page
you’re looking for doesn’t exist or has been moved. It’s possible the URL was
mistyped or the content has been relocated.</p>

        <p>Don’t worry; the Salted
Hash Generator is still fully available. You can return to the main tool or
explore the sections below.</p>

        <h2>Helpful Links</h2>
        <ul class="text-start
d-inline-block">
            <li><a href="{base}/">Home
– Generate Salted Hashes</a></li>
            <li><a href="{base}/blog">Blog
– Insights on Hashing</a></li>
            <li><a href="{base}/privacy">Privacy
Policy</a></li>
            <li><a href="{base}/terms">Terms
and Conditions</a></li>
        </ul>

        <h2>Still Need Help?</h2>
        <p>If you followed a link
that brought you here and believe this is an error, feel free to open an issue
on the project’s GitHub repository or try refreshing the page. The core
functionality of the tool remains unaffected and ready for use.</p>

        <p class="italic-note"><strong>Privacy-first,
client-side hashing.</strong> Your data never leaves your browser.</p>
    </article>
</div>

<style>
    .post-layout {
        max-width: 800px;
        padding-top: 4rem;
        padding-bottom: 6rem;
    }
    .breadcrumbs {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        margin-bottom: 2rem;
        font-size: 0.9rem;
        color: var(--color-text-muted); /* Used CSS Variable */
    }
    .breadcrumbs a {
        color: var(--pearl-gold); /* Used CSS Variable */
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
        color: var(--color-text-muted); /* Used CSS Variable */
        font-size: 0.9rem;
        margin-bottom: 2rem;
        border-bottom: 1px solid var(--glass-border); /* Used CSS Variable */
        padding-bottom: 1rem;
    }
    .prose h1, .prose h2 {
        color: var(--pearl-gold); /* Used CSS Variable */
    }
    .prose h1 {
        font-size: 3.5rem;
        margin-bottom: 0.5rem;
    }
    .prose h2 {
        margin-top: 2.5rem;
        border-bottom: 1px solid var(--glass-border); /* Used CSS Variable */
        padding-bottom: 0.5rem;
    }
    .prose p {
        color: var(--color-text-main); /* Used CSS Variable */
        font-size: 1.1rem;
    }
    .prose ul {
        list-style-type: '→ ';
        padding-left: 1.5rem;
        color: var(--color-text-main); /* Used CSS Variable */
    }
    .prose ul li::marker {
        color: var(--pearl-gold); /* Used CSS Variable */
    }
    .prose ul li {
        padding-left: 0.5rem;
        margin-bottom: 0.75rem;
        font-size: 1.1rem;
    }
    .prose ul li a {
        color: var(--pearl-gold); /* Used CSS Variable */
        text-decoration: underline;
    }
    .prose ul li a:hover {
        color: var(--pearl-gold-light); /* Used CSS Variable */
    }
    .prose .italic-note {
        font-style: italic;
        color: var(--color-text-muted); /* Used CSS Variable */
        text-align: center;
        margin-top: 4rem;
        font-size: 1.2rem;
    }
</style>