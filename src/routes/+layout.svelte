<script lang="ts">
    import '../app.css';
    import { base } from '$app/paths';
    import { fly } from 'svelte/transition';
    import { onMount } from 'svelte';

    // Buy Me A Coffee + Bitcoin Logic
    let isDropdownOpen = false;

    function toggleDropdown() {
        isDropdownOpen = !isDropdownOpen;
    }

    function closeDropdown() {
        isDropdownOpen = false;
    }

    function clickOutside(node: HTMLElement) {
        const handleClick = (event: MouseEvent) => {
            if (node && !node.contains(event.target as Node)) {
                node.dispatchEvent(new CustomEvent('click_outside'));
            }
        };
        document.addEventListener('click', handleClick, true);
        return {
            destroy() {
                document.removeEventListener('click', handleClick, true);
            }
        };
    }

    // Dark Mode Logic
    let isDarkMode = false;

    function toggleTheme() {
        isDarkMode = !isDarkMode;
        const theme = isDarkMode ? 'dark' : 'light';
        document.body.setAttribute('data-bs-theme', theme);
    }

    onMount(() => {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            toggleTheme();
        }
    });
</script>

<header class="fixed-top p-2 p-md-3 w-100" style="pointer-events: none; z-index: 1040;">
    <nav class="container glass rounded-pill px-3 px-md-4 py-2 d-flex justify-content-between align-items-center shadow-sm"
         style="pointer-events: auto; max-width: 1280px;">
        
        <!-- Left side -->
        <div class="d-flex align-items-center gap-3 gap-md-4">
            <a href="{base}/" class="d-flex align-items-center gap-2 logo-group text-decoration-none">
                <img src="{base}/AxelLab-Logo.ico" alt="AxelBase Logo" class="navbar-brand-logo" />
                <span class="brand-text d-none d-sm-block">AxelBase</span>
            </a>

            <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
                <button
                    class="btn btn-support d-flex align-items-center gap-2"
                    on:click={toggleDropdown}
                    aria-label="Support the project"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20 8H4V5h16v3zm-2 10v2H6v-2H4v-6h16v6h-2zM2 21V19h20v2H2zM20 10H4v4h16v-4zM16 2H8v4h8V2z"/>
                    </svg>
                    <span class="d-none d-lg-inline fw-medium">Coffee</span>
                </button>

                {#if isDropdownOpen}
                    <div 
                        class="support-dropdown glass mt-2" 
                        transition:fly={{ y: -10, duration: 220 }}
                    >
                        <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" 
                           on:click={closeDropdown} class="support-item">
                            <span class="amount">$3</span> Coffee
                        </a>
                        <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" 
                           on:click={closeDropdown} class="support-item">
                            <span class="amount">$5</span> Two Coffees
                        </a>
                        <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" 
                           on:click={closeDropdown} class="support-item">
                            <span class="amount">$10</span> Big Coffee
                        </a>
                        <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" 
                           on:click={closeDropdown} class="support-item custom">
                            Custom Amount
                        </a>
                        <a href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee"
                           target="_blank" rel="noopener" 
                           on:click={closeDropdown} class="support-item custom bitcoin">
                            Bitcoin / Crypto
                        </a>
                    </div>
                {/if}
            </div>
        </div>

        <!-- Right side -->
        <div class="d-flex align-items-center gap-3 gap-md-4">
            <ul class="nav d-none d-lg-flex align-items-center gap-1 m-0">
                <li class="nav-item"><a class="nav-link-custom" href="{base}/">Home</a></li>
                <li class="nav-item"><a class="nav-link-custom" href="{base}/#about">About</a></li>
                <li class="nav-item"><a class="nav-link-custom" href="{base}/#how-to">How to use</a></li>
                <li class="nav-item"><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
                <li class="nav-item ms-2"><a class="btn btn-primary btn-sm px-3 py-2" href="{base}/blog">Blog</a></li>
            </ul>

            <button class="btn btn-theme-toggle" on:click={toggleTheme} aria-label="Toggle theme">
                {#if isDarkMode}
                    <i class="bi bi-sun-fill"></i>
                {:else}
                    <i class="bi bi-moon-stars-fill"></i>
                {/if}
            </button>

            <button class="navbar-toggler d-lg-none border-0 bg-transparent p-0" type="button"
                    data-bs-toggle="collapse" data-bs-target="#mobileNav" aria-label="Toggle navigation">
                <i class="bi bi-grid-3x3-gap-fill fs-3" style="color: var(--pearl-gold);"></i>
            </button>
        </div>
    </nav>

    <!-- Mobile menu -->
    <div class="collapse navbar-collapse d-lg-none mt-2 container glass rounded-4 p-3" id="mobileNav">
        <ul class="navbar-nav text-center gap-2">
            <li class="nav-item"><a class="nav-link" href="{base}/">Home</a></li>
            <li class="nav-item"><a class="nav-link" href="{base}/#about">About</a></li>
            <li class="nav-item"><a class="nav-link" href="{base}/#how-to">How to use</a></li>
            <li class="nav-item"><a class="nav-link" href="{base}/#faq">FAQ</a></li>
            <li class="nav-item"><a class="nav-link" href="{base}/blog">Blog</a></li>
        </ul>
    </div>
</header>

<main>
    <slot />
</main>

<footer class="position-relative glass border-top py-4 mt-auto" style="z-index: 1030;">
    <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center small">
        <span class="text-muted">© {new Date().getFullYear()} AxelBase Salted Hash Generator</span>
        <div class="d-flex gap-4 mt-3 mt-md-0">
            <a href="{base}/privacy" class="footer-link">Privacy</a>
            <span class="text-muted">•</span>
            <a href="{base}/terms" class="footer-link">Terms</a>
        </div>
    </div>
</footer>

<style>
    /* ── Support Button & Dropdown ── */
    .btn-support {
        background: rgba(112, 83, 53, 0.15);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(112, 83, 53, 0.25);
        color: var(--pearl-gold);
        font-weight: 600;
        border-radius: 50px;
        padding: 0.45rem 1rem 0.45rem 0.9rem;
        transition: all 0.25s ease;
    }

    .btn-support:hover {
        background: rgba(112, 83, 53, 0.25);
        transform: translateY(-1px);
        box-shadow: 0 6px 16px rgba(112, 83, 53, 0.18);
    }

    .support-dropdown {
        position: absolute;
        top: 100%;
        left: 50%;
        transform: translateX(-50%);
        width: 220px;
        padding: 8px 0;
        border-radius: 16px;
        z-index: 1050;
        min-width: 210px;
    }

    .support-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 10px 18px;
        color: var(--color-text-main);
        font-weight: 500;
        font-size: 0.95rem;
        transition: all 0.2s ease;
    }

    .support-item:hover {
        background: rgba(112, 83, 53, 0.12);
        color: var(--pearl-gold);
        padding-left: 24px;
    }

    .support-item .amount {
        font-weight: 700;
        color: var(--pearl-gold);
        min-width: 38px;
    }

    .support-item.custom {
        justify-content: center !important;
        font-weight: 600;
        border-top: 1px solid rgba(112,83,53,0.15);
        margin-top: 4px;
        padding-top: 12px !important;
    }

    .bitcoin {
        color: #f7931a !important;
    }

    .bitcoin:hover {
        background: rgba(247, 147, 26, 0.08) !important;
        color: #f7931a !important;
    }

    /* Existing styles you want to keep/adjust */
    .navbar-brand-logo { height: 34px; width: auto; transition: transform 0.35s ease; }
    .logo-group:hover .navbar-brand-logo { transform: rotate(12deg) scale(1.08); }

    .brand-text {
        font-weight: 800;
        letter-spacing: -0.6px;
        color: var(--pearl-gold);
        font-size: 1.35rem;
    }

    .nav-link-custom {
        padding: 0.5rem 0.9rem;
        color: var(--color-text-main);
        font-weight: 600;
        transition: all 0.25s ease;
    }

    .nav-link-custom:hover {
        color: var(--pearl-gold);
    }

    .btn-theme-toggle {
        width: 42px;
        height: 42px;
        border-radius: 50%;
        background: rgba(255,255,255,0.25);
        border: 1px solid var(--glass-border);
        color: var(--color-text-main);
        transition: all 0.3s ease;
    }

    .btn-theme-toggle:hover {
        transform: scale(1.12) rotate(10deg);
        background: rgba(255,255,255,0.45);
    }

    @media (max-width: 991px) {
        .brand-text { font-size: 1.2rem; }
        .navbar-brand-logo { height: 30px; }
    }
</style>