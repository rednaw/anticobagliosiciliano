<script lang="ts">
  import { page } from '$app/state';
  import Header from '#lib/standard/Header.svelte';
  import Footer from '#lib/standard/Footer.svelte';
  import NotFound from '#lib/standard/NotFound.svelte';
  import { site } from '#lib/data/content.ts';
  import { localeFromPath } from '#lib/locale.ts';
  import { pick } from '#lib/standard/i18n.ts';

  const locale = $derived(page.data.locale ?? localeFromPath(page.url.pathname));

  $effect(() => {
    document.documentElement.lang = locale;
  });
</script>

<a class="skip" href="#contenuto">{pick(site.skipToContent, locale)}</a>
<Header />
<main id="contenuto">
  <NotFound />
</main>
<Footer />
