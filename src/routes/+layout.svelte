<script lang="ts">
    import '../app.css';
    import { base } from '$app/paths';
    import { slide } from 'svelte/transition';
    import { onMount } from 'svelte';

    // --- Buy Me A Coffee Logic ---
    const paypalUsername = 'AxelLab427'; // Replace later
    const donationAmounts = [1, 3, 5, 10];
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

    // --- Dark Mode Logic ---
    let isDarkMode = false;

    function toggleTheme() {
        isDarkMode = !isDarkMode;
        const theme = isDarkMode ? 'dark' : 'light';
        document.body.setAttribute('data-bs-theme', theme);
    }

    onMount(() => {
        // Optional: Check system preference on load
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            toggleTheme(); // Set to dark if system prefers it
        }
    });
</script>

<header class="fixed-top p-3 w-100" style="pointer-events: none; z-index: 1040;">
    <nav class="container glass rounded-pill px-4 py-2 d-flex justify-content-between align-items-center shadow-sm" 
         style="pointer-events: auto; max-width: 1200px;">
        
        <div class="d-flex align-items-center gap-3">
            <a href="{base}/" class="d-flex align-items-center gap-2 logo-group text-decoration-none">
                <img src="{base}/AxelLab-Logo.ico" alt="AxelBase Logo" class="navbar-brand-logo" />
                <span class="brand-text d-none d-sm-block">AxelBase</span>
            </a>

            <div class="position-relative ms-2" use:clickOutside on:click_outside={closeDropdown}>
                <button 
                    class="btn btn-coffee d-flex align-items-center gap-2" 
                    on:click={toggleDropdown}
                    aria-label="Support this project"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="coffee-icon">
                        <path d="M12.35,22.2L12,22A10,10,0,0,1,2,12V10A2,2,0,0,1,4,8H7.2A5.13,5.13,0,0,1,12,3A5.13,5.13,0,0,1,16.8,8H20A2,2,0,0,1,22,10V12A10,10,0,0,1,12.35,22.2M4,10V12A8,8,0,0,0,12,20A8,8,0,0,0,20,12V10H16.8A5.11,5.11,0,0,1,12.5,5.12A5.15,5.15,0,0,1,7.2,10H4Z"/>
                    </svg>
                    <span class="d-none d-md-inline">Buy me a coffee</span>
                </button>

                {#if isDropdownOpen}
                    <div class="dropdown-menu-custom glass" transition:slide={{ duration: 300 }}>
                        <div class="d-flex flex-column gap-1">
                            {#each donationAmounts as amount}
                                <a 
                                    href="https://paypal.me/{paypalUsername}/{amount}" 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    on:click={closeDropdown}
                                    class="donation-link"
                                >
                                    ${amount}
                                </a>
                            {/each}
                        </div>
                    </div>
                {/if}
            </div>
        </div>

        <div class="d-flex align-items-center gap-3">
            <ul class="nav d-none d-lg-flex align-items-center gap-1 m-0">
                <li class="nav-item"><a class="nav-link-custom" href="{base}/">Home</a></li>
                <li class="nav-item"><a class="nav-link-custom" href="{base}/#about">About</a></li>
                <li class="nav-item"><a class="nav-link-custom" href="{base}/#how-to">How to use</a></li>
                <li class="nav-item"><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
                <li class="nav-item ms-2"><a class="btn btn-primary btn-sm px-3" href="{base}/blog">Blog</a></li>
            </ul>

            <button 
                class="btn btn-theme-toggle" 
                on:click={toggleTheme} 
                aria-label="Toggle dark mode"
            >
                {#if isDarkMode}
                    <i class="bi bi-sun-fill text-warning"></i>
                {:else}
                    <i class="bi bi-moon-stars-fill text-secondary"></i>
                {/if}
            </button>

            <button 
                class="navbar-toggler d-lg-none border-0 bg-transparent p-0" 
                type="button" 
                data-bs-toggle="collapse" 
                data-bs-target="#mobileNav"
                aria-label="Toggle mobile menu"
            >
                <i class="bi bi-grid-fill fs-2" style="color: var(--pearl-gold);"></i>
            </button>
        </div>
    </nav>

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

<footer class="position-relative glass border-top py-3 mt-auto" style="z-index: 1030;">
    <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center small">
        <span class="text-muted">&copy; {new Date().getFullYear()} AxelBase Salted Hash Generator</span>
        <div class="d-flex gap-3 mt-2 mt-md-0">
            <a href="{base}/privacy" class="footer-link">Privacy</a>
            <span class="text-muted">•</span>
            <a href="{base}/terms" class="footer-link">Terms</a>
        </div>
    </div>
</footer>

<style>
    /* Logo Animation */
    .navbar-brand-logo { height: 32px; width: auto; transition: transform 0.3s ease; }
    .logo-group:hover .navbar-brand-logo { transform: rotate(15deg) scale(1.1); }
    
    .brand-text {
        font-weight: 800;
        letter-spacing: -0.5px;
        color: var(--pearl-gold);
    }

    /* Link Hover Effects */
    .nav-link-custom {
        position: relative;
        padding: 0.5rem 0.8rem;
        color: var(--color-text-main);
        font-weight: 600;
        transition: color 0.3s;
    }
    .nav-link-custom:hover { color: var(--pearl-gold); }
    .nav-link-custom::after {
        content: ''; position: absolute; width: 0; height: 3px; bottom: 0; left: 50%;
        background-color: var(--pearl-gold); transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        transform: translateX(-50%); border-radius: 2px;
    }
    .nav-link-custom:hover::after { width: 70%; }

    /* BMAC Button */
    .btn-coffee {
        background: linear-gradient(135deg, #FFDD00 0%, #FBB03B 100%);
        color: #fff; text-shadow: 0 1px 1px rgba(0,0,0,0.1);
        font-weight: 700; border: none; border-radius: 50px;
        padding: 0.4rem 1.2rem;
        box-shadow: 0 4px 15px rgba(251, 176, 59, 0.3);
    }
    .btn-coffee:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 20px rgba(251, 176, 59, 0.5);
    }
    .coffee-icon { width: 18px; height: 18px; animation: steam 3s infinite ease-out; }

    /* Dropdown */
    .dropdown-menu-custom {
        position: absolute; top: 120%; left: 0; min-width: 120px;
        padding: 0.5rem; border-radius: 16px; z-index: 1050;
    }
    .donation-link {
        display: block; padding: 8px; text-align: center; border-radius: 10px;
        font-weight: bold; color: var(--pearl-gold);
        background: rgba(255,255,255,0.4);
        margin-bottom: 2px;
        transition: all 0.2s;
    }
    .donation-link:hover {
        background: #fff; color: var(--pearl-gold-light); transform: scale(1.05);
    }

    /* Theme Toggle */
    .btn-theme-toggle {
        width: 40px; height: 40px; border-radius: 50%;
        background: rgba(255,255,255,0.5);
        border: 1px solid var(--glass-border);
        display: flex; align-items: center; justify-content: center;
        transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
    }
    .btn-theme-toggle:hover { transform: rotate(15deg) scale(1.1); background: rgba(255,255,255,0.8); }

    /* Footer */
    .footer-link { color: var(--color-text-muted); font-weight: 600; }
    .footer-link:hover { color: var(--pearl-gold); }

    @keyframes steam { 
        0% { opacity: 0; transform: translateY(2px); } 
        50% { opacity: 0.8; } 
        100% { opacity: 0; transform: translateY(-5px); } 
    }
</style>