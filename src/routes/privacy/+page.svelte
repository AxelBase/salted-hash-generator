<script>
    import { base } from '$app/paths';
</script>

<svelte:head>
    <title>Privacy Policy | AxelBase –
Salted Hash Generator</title>
    <meta name="description" content="Read
our Privacy Policy for the AxelBase Salted Hash Generator – a fully client-side
tool that collects no data and processes everything in your browser." />
    <meta name="robots" content="index,
follow" />
    <meta property="og:title" content="Privacy
Policy | AxelBase – Salted Hash Generator" />
    <meta property="og:description" content="Read
our Privacy Policy for the AxelBase Salted Hash Generator – a fully client-side
tool that collects no data and processes everything in your browser." />
    <meta property="og:url" content="{base}/privacy"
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
        <p>Privacy Policy</p>
    </div>

    <article class="prose">
        <h1>Privacy Policy</h1>
        <p class="post-meta">Effective
Date: December 11, 2025</p>

        <h2>1. Introduction</h2>
        <p>Welcome to the <strong>AxelBase
Salted Hash Generator</strong>, a completely client-side web utility
provided by AxelBase ("we," "us," or "our"). This
Privacy Policy explains our approach to privacy when you use our tool, which
allows you to generate SHA-256 salted hashes using any value and custom salt of
your choice. We are deeply committed to user privacy and have designed the tool
to operate <strong>entirely within your browser</strong>. <em>No
personal data is ever collected, stored, or transmitted</em> to us or any
third party. This policy provides full transparency about our practices.</p>

        <h2>2. Information We Do
Not Collect</h2>
        <p>The Salted Hash
Generator processes everything locally on your device. We do not gather:</p>
        <ul>
            <li><strong>Personal
Information</strong>: Names, email addresses, IP addresses, or any
identifiers.</li>
            <li><strong>Usage
Data</strong>: Browser details, device information, location, or session
activity.</li>
            <li><strong>Input
Data</strong>: The values and salts you enter are never sent anywhere;
they remain in your browser's memory only during use.</li>
            <li><strong>Analytics
or Tracking</strong>: No cookies, pixels, Google Analytics, or similar
tools are used.</li>
        </ul>
        <p>All hashing is
performed using the browser's native Web Crypto API, ensuring <strong>zero
data leaves your device</strong>.</p>

        <h2>3. How the Tool
Operates</h2>
        <p>When you use the
generator:</p>
        <ul>
            <li><strong>Local
Processing</strong>: Entered values and salts are concatenated and hashed
instantly in your browser.</li>
            <li><strong>No
Transmission</strong>: Nothing is uploaded or shared with external
servers.</li>
            <li><strong>Clipboard
Copy</strong>: The copy-to-clipboard feature uses only browser-native
functions.</li>
        </ul>
        <p>Any temporary data
exists solely in browser memory and is cleared when you close or refresh the
page.</p>

        <h2>4. Third-Party
Services</h2>
        <p>We do not integrate any
third-party analytics, advertising, or tracking services. Bootstrap CSS and JS
are loaded via CDN for styling and responsiveness, but these resources do not
track users or collect data.</p>

        <h2>5. Cookies and
Tracking</h2>
        <p>This site is <strong>completely
stateless</strong> and <em>does not use cookies, local storage, or
any tracking technologies</em>. Your experience is anonymous by design.</p>

        <h2>6. Data Security</h2>
        <p>Since no data is
collected or transmitted, there is no risk of data breaches on our end. We
recommend using up-to-date browsers and secure connections for optimal personal
security.</p>

        <h2>7. Children's Privacy</h2>
        <p>The tool is not
directed at children under 13. We do not knowingly collect any information from
children.</p>

        <h2>8. International
Compliance</h2>
        <p>As no data is processed
or stored, the tool inherently complies with global privacy regulations
including <strong>GDPR</strong>, <strong>CCPA</strong>,
and similar frameworks.</p>

        <h2>9. Changes to This
Policy</h2>
        <p>We may occasionally
update this Privacy Policy. Changes will be reflected here with a new effective
date.</p>

        <h2>10. Contact</h2>
        <p>For questions about
this policy, please open an issue on our GitHub repository.</p>

        <p class="italic-note">Your
privacy is our priority – <strong>no data collection means complete peace
of mind</strong> when generating salted hashes.</p>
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