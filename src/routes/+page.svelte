<script>
    import { base } from '$app/paths';
    import { generateSaltedHash, copyToClipboard } from '$lib/hashUtils';
    import { fade, fly, slide } from 'svelte/transition';

    let value = '';
    let salt = '';
    let hash = '';
    let error = '';
    let copied = false;

    async function handleGenerate() {
        error = '';
        hash = '';
        if (!value.trim() || !salt.trim()) {
            error = 'Both value and salt are required.';
            return;
        }
        try {
            hash = await generateSaltedHash(value, salt);
        } catch (err) {
            error = err.message || 'Failed to generate hash.';
        }
    }

    async function handleCopy() {
        if (!hash) return;
        try {
            await copyToClipboard(hash);
            copied = true;
            setTimeout(() => { copied = false; }, 2000);
        } catch (err) {
            error = 'Failed to copy to clipboard.';
        }
    }
</script>

<svelte:head>
    <title>AxelBase – Salted Hash Generator</title>
</svelte:head>

<div class="container py-5 mt-5">

    <section id="home" class="row justify-content-center mb-5">
        <div class="col-lg-8 col-md-10">
            
            <div class="text-center mb-4" in:fade={{ duration: 800, delay: 200 }}>
                <h1 class="display-4 mb-2">Salted Hash Generator</h1>
                <p class="lead" style="color: var(--color-text-muted);">Secure, local, client-side encryption.</p>
            </div>

            <div class="glass-card p-4 p-md-5" in:fly={{ y: 50, duration: 800 }}>
                {#if error}
                    <div class="alert alert-danger rounded-4 border-0 shadow-sm" role="alert" transition:slide>
                        {error}
                        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                    </div>
                {/if}

                <form on:submit|preventDefault={handleGenerate}>
                    <div class="mb-4">
                        <label for="valueInput" class="form-label fw-bold ms-1">Input Value</label>
                        <input 
                            type="text" 
                            class="form-control form-control-lg" 
                            id="valueInput" 
                            bind:value={value} 
                            placeholder="e.g. mySuperPassword" 
                        />
                    </div>

                    <div class="mb-4">
                        <label for="saltInput" class="form-label fw-bold ms-1">Custom Salt</label>
                        <input 
                            type="text" 
                            class="form-control form-control-lg" 
                            id="saltInput" 
                            bind:value={salt} 
                            placeholder="e.g. uniqueSaltString123" 
                        />
                    </div>

                    <div class="d-grid">
                        <button type="submit" class="btn btn-primary btn-lg py-3">
                            <i class="bi bi-shield-lock-fill me-2"></i> Generate Hash
                        </button>
                    </div>
                </form>

                {#if hash}
                    <div class="mt-5 pt-4 border-top border-secondary-subtle" transition:slide>
                        <h5 class="text-center mb-3">Generated SHA-256 Hash</h5>
                        <div class="position-relative">
                            <pre class="p-4 rounded-4 shadow-inner" style="background: var(--input-bg); color: var(--pearl-gold);">{hash}</pre>
                            <button class="btn btn-sm btn-outline-success position-absolute top-0 end-0 m-3" on:click={handleCopy}>
                                {#if copied}
                                    <i class="bi bi-check-circle-fill"></i> Copied
                                {:else}
                                    <i class="bi bi-clipboard"></i> Copy
                                {/if}
                            </button>
                        </div>
                    </div>
                {/if}
            </div>
        </div>
    </section>

<section id="about" class="row justify-content-center mb-5 scroll-margin">
	<div class="col-lg-10">
		<div class="glass-card p-5">
			<h2 class="mb-4">About the AxelBase Salted Hash Generator</h2>
			<p class="lead mb-4" style="color: var(--color-text-muted);">
				The AxelBase Salted Hash Generator is a lightweight, privacy-first web utility built specifically for developers, security professionals, and anyone needing to create secure SHA-256 salted hashes without compromising sensitive data.
			</p>
			<p style="color: var(--color-text-muted);">
				Designed from the ground up as a fully stateless, client-side application, it processes everything directly in your browser using the native Web Crypto API. This means the value you enter and the custom salt you provide are never transmitted to any server, logged, or exposed to third parties. The tool adheres strictly to its original Software Requirements Specification, limiting functionality to three core requirements: generating the salted hash, copying the result to the clipboard with clear feedback, and providing simple navigation across the site.
			</p>
			<p style="color: var(--color-text-muted);">
				SHA-256 was chosen as the hashing algorithm because it remains a robust, widely trusted cryptographic standard. When combined with a unique custom salt, it effectively protects against rainbow table attacks and ensures that identical inputs produce entirely different outputs. While modern password storage typically employs slower algorithms like bcrypt or Argon2 for added brute-force resistance, salted SHA-256 excels in scenarios requiring fast, deterministic hashing such as data integrity verification, content identifiers, and educational demonstrations—all primary use cases for this utility.
			</p>
			<p style="color: var(--color-text-muted);">
				Deployed as a static site, the generator loads instantly, works offline after the initial visit, and requires no accounts, cookies, or external dependencies beyond Bootstrap for responsive styling. The accompanying blog dives deeper into technical concepts like salting mechanics, SHA-256 internals, and best practices, helping users move from basic usage to a solid understanding of cryptographic principles. Privacy and simplicity are at the heart of the design—your data stays on your device, and the interface remains intuitive and focused.
			</p>
			<p style="color: var(--color-text-muted);">
				Whether you're testing implementations, learning about hashing, or needing a reliable way to produce salted hashes without risk, this tool delivers consistent, secure results every time.
			</p>
		</div>
	</div>
</section>
<section id="how-to" class="mb-5 scroll-margin">
	<div class="text-center mb-5">
		<h2>How to Use the Salted Hash Generator</h2>
		<p class="lead text-muted">Generate secure salted hashes in three simple steps—all within your browser.</p>
	</div>
	<div class="row g-5 justify-content-center">
		<div class="col-md-4">
			<div class="glass-card p-4 text-center h-100">
				<div class="step-badge mb-3">1</div>
				<h4>Enter Your Value</h4>
				<p class="small text-muted">
					Type or paste the text you want to hash into the "Input Value" field. This can be a password, API key, message, or any string. The field accepts unlimited length (within browser limits), and no data is sent anywhere—everything stays local.
				</p>
			</div>
		</div>
		<div class="col-md-4">
			<div class="glass-card p-4 text-center h-100">
				<div class="step-badge mb-3">2</div>
				<h4>Add a Custom Salt</h4>
				<p class="small text-muted">
					Enter a unique salt string in the "Custom Salt" field. The salt is concatenated directly to your value (value + salt) before hashing. Use random characters, usernames, or any unique identifier. Longer, unique salts provide stronger protection against precomputed attacks.
				</p>
			</div>
		</div>
		<div class="col-md-4">
			<div class="glass-card p-4 text-center h-100">
				<div class="step-badge mb-3">3</div>
				<h4>Generate and Copy</h4>
				<p class="small text-muted">
					Click "Generate Hash" to instantly compute the SHA-256 hash of the combined string. The 64-character hexadecimal result appears below. Use the "Copy to Clipboard" button to copy it with a brief confirmation. The same inputs will always produce the same hash for reliable verification.
				</p>
			</div>
		</div>
	</div>
	<div class="text-center mt-5">
		<p class="text-muted">
			Experiment freely—change the salt to see how dramatically the hash changes. The tool includes validation (both fields required) and works offline after loading.
		</p>
	</div>
</section>
<section id="faq" class="row justify-content-center mb-5 scroll-margin">
	<div class="col-lg-10">
		<h2 class="text-center mb-5">Frequently Asked Questions</h2>
		<div class="accordion" id="faqAccordion">
			<div class="accordion-item">
				<h2 class="accordion-header">
					<button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
						Is my data truly private and secure?
					</button>
				</h2>
				<div id="faq1" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
					<div class="accordion-body">
						Yes. All processing occurs entirely in your browser using the Web Crypto API. Your input value and salt never leave your device, are never transmitted, and are not stored. There is no backend, no logging, and no third-party tracking.
					</div>
				</div>
			</div>

			<div class="accordion-item">
				<h2 class="accordion-header">
					<button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
						Can I recover the original text from the hash?
					</button>
				</h2>
				<div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
					<div class="accordion-body">
						No. SHA-256 is a one-way cryptographic function. It is designed to be irreversible—there is no practical way to retrieve the original input from the hash output.
					</div>
				</div>
			</div>

			<div class="accordion-item">
				<h2 class="accordion-header">
					<button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">
						Why is a custom salt important?
					</button>
				</h2>
				<div id="faq3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
					<div class="accordion-body">
						A unique salt prevents rainbow table attacks by ensuring precomputed hash databases are useless. Even identical inputs with different salts produce completely different hashes, greatly enhancing security.
					</div>
				</div>
			</div>

			<div class="accordion-item">
				<h2 class="accordion-header">
					<button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq4">
						Is salted SHA-256 safe for storing real passwords?
					</button>
				</h2>
				<div id="faq4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
					<div class="accordion-body">
						For learning and testing, yes. In production systems, prefer purpose-built password-hashing functions like bcrypt, Argon2, or PBKDF2, which are intentionally slow to resist brute-force attacks.
					</div>
				</div>
			</div>

			<div class="accordion-item">
				<h2 class="accordion-header">
					<button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq5">
						Does the order of value and salt matter?
					</button>
				</h2>
				<div id="faq5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
					<div class="accordion-body">
						Yes. This tool always uses value + salt order. Verification must use the exact same concatenation sequence to match the original hash.
					</div>
				</div>
			</div>

			<div class="accordion-item">
				<h2 class="accordion-header">
					<button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq6">
						Can I use this tool offline?
					</button>
				</h2>
				<div id="faq6" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
					<div class="accordion-body">
						Absolutely. After the page loads once, all functionality works offline. This makes it suitable for secure, air-gapped, or disconnected environments.
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

</div>

<style>
    .scroll-margin {
        scroll-margin-top: 140px;
    }

    .step-badge {
        width: 50px; height: 50px;
        background: var(--pearl-gold);
        color: white;
        border-radius: 50%;
        display: flex; align-items: center; justify-content: center;
        font-size: 1.5rem; font-weight: bold;
        margin: 0 auto;
        box-shadow: 0 5px 15px rgba(112, 83, 53, 0.4);
    }
</style>