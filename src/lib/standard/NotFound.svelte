<script lang="ts">
  import { page } from '$app/state';
  import { homeCopy, site } from '#lib/data/content.ts';
  import { localeFromPath } from '#lib/locale.ts';
  import { pick, siteHref } from '#lib/standard/i18n.ts';

  let { status, head = true }: { status?: number; head?: boolean } = $props();

  const locale = $derived(page.data.locale ?? localeFromPath(page.url.pathname));
  const code = $derived(status ?? page.status);
  const is404 = $derived(code === 404);
  const heading = $derived(pick(is404 ? site.pageNotFoundTitle : site.pageErrorTitle, locale));
  const body = $derived(pick(is404 ? site.pageNotFoundBody : site.pageErrorBody, locale));
  const home = $derived(siteHref(locale));
</script>

<svelte:head>
  {#if head}
    <title>{heading} · {homeCopy.brand.name}</title>
    <meta name="robots" content="noindex, nofollow" />
  {/if}
</svelte:head>

<section class="section">
  <div class="container">
    <p class="eyebrow">{is404 ? '404' : code}</p>
    <h1>{heading}</h1>
    <p class="lead">{body}</p>
    <a class="btn" href={home}>{pick(homeCopy.title, locale)}</a>
  </div>
</section>

<style>
  h1 {
    margin: 0 0 0.85rem;
    font-size: clamp(2.4rem, 6vw, 3.8rem);
  }

  .lead {
    margin: 0 0 1.75rem;
    max-width: 34rem;
    font-size: 1.15rem;
    color: var(--ink-soft);
  }
</style>
