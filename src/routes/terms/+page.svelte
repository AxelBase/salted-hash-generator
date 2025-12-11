<script>
    import { base } from '$app/paths';
</script>

<svelte:head>
    <title>Terms and Conditions | AxelBase –
Salted Hash Generator</title>
    <meta name="description" content="Review
the Terms and Conditions for using the AxelBase Salted Hash Generator, a free
client-side utility." />
    <meta name="robots" content="index,
follow" />
    <meta property="og:title" content="Terms
and Conditions | AxelBase – Salted Hash Generator" />
    <meta property="og:description" content="Review
the Terms and Conditions for using the AxelBase Salted Hash Generator, a free
client-side utility." />
    <meta property="og:url" content="{base}/terms"
/>
    <meta property="og:type" content="article"
/>
    <meta name="twitter:card" content="summary_large_image"
/>
</svelte:head>

<div class="container fade-in post-layout"  style="padding-top: 100px">
    <div class="breadcrumbs">
        <a href="{base}/">Home</a>
        <span>/</span>
        <p>Terms and Conditions</p>
    </div>

    <article class="prose">
        <h1>Terms and Conditions</h1>
        <p class="post-meta">Effective
Date: December 11, 2025</p>

        <h2>1. Acceptance of Terms</h2>
        <p>By accessing or using
the <strong>AxelBase Salted Hash Generator</strong> ("the
Tool"), a free client-side web utility provided by AxelBase
("we," "us," or "our"), you agree to be bound by
these Terms and Conditions. If you do not agree, please do not use the Tool. We
reserve the right to update these terms at any time; continued use constitutes
acceptance of changes.</p>

        <h2>2. Description of
Service</h2>
        <p>The Tool is a
browser-based utility that generates SHA-256 salted hashes using user-provided
values and custom salts. All processing occurs <strong>entirely on your
device</strong> via the Web Crypto API. No data is transmitted to us or
any third party. The Tool is provided <em>as-is</em> for general
informational and educational purposes.</p>

        <h2>3. License and Usage</h2>
        <p>We grant you a limited,
non-exclusive, non-transferable license to use the Tool for personal or
professional purposes. You may:</p>
        <ul>
            <li>Generate
salted hashes freely.</li>
            <li>Copy
results to your clipboard.</li>
            <li>Use
outputs in your own projects.</li>
        </ul>
        <p>Prohibited actions
include attempting to reverse-engineer, modify, distribute, or create
derivative works based on the Tool's source code without permission.</p>

        <h2>4. User
Responsibilities</h2>
        <p>You are solely
responsible for:</p>
        <ul>
            <li>The
values and salts you input.</li>
            <li>How you
use generated hashes.</li>
            <li>Ensuring
compliance with applicable laws when handling sensitive data.</li>
        </ul>
        <p>We recommend using
strong, unique salts and never relying solely on SHA-256 for high-security
password storage in production systems.</p>

        <h2>5. No Warranties</h2>
        <p>The Tool is provided <strong>"as
is" and "as available"</strong> without warranties of any
kind, express or implied, including accuracy, reliability, or fitness for a
particular purpose. We do not guarantee uninterrupted access or error-free
operation.</p>

        <h2>6. Limitation of
Liability</h2>
        <p>To the fullest extent
permitted by law, AxelBase shall not be liable for any direct, indirect,
incidental, or consequential damages arising from use of the Tool, even if
advised of the possibility of such damages.</p>

        <h2>7. Intellectual
Property</h2>
        <p>The Tool and its
original content are owned by AxelBase and protected by copyright and other
intellectual property laws. You may not reproduce or redistribute the Tool
without permission.</p>

        <h2>8. Termination</h2>
        <p>We may restrict access
to the Tool at any time without notice.</p>

        <h2>9. Governing Law</h2>
        <p>These terms are
governed by the laws of the jurisdiction in which AxelBase operates, without
regard to conflict of law principles.</p>

        <h2>10. Contact</h2>
        <p>Questions about these
Terms should be directed to our GitHub repository issues page.</p>

        <p class="italic-note">Thank
you for using the AxelBase Salted Hash Generator responsibly.</p>
    </article>
</div>

<style>
    /* START OF REUSABLE STYLING BLOCK */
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
        font-size: 2.5rem;
        margin-bottom: 0.5rem;
    }
    .prose h2 {
        margin-top: 2.5rem;
        border-bottom: 1px solid var(--glass-border); /* Used CSS Variable */
        padding-bottom: 0.5rem;
    }
    .prose p {
        color: var(--color-text-main); /* Used CSS Variable */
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
        margin-bottom: 0.5rem;
    }
    .prose .italic-note {
        font-style: italic;
        color: var(--color-text-muted); /* Used CSS Variable */
        text-align: center;
        margin-top: 3rem;
    }
    /* END OF REUSABLE STYLING BLOCK */
</style>