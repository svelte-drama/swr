<svelte:head>
  <title>@svelte-drama/swr</title>
</svelte:head>

<div class="hero">
  <h1>@svelte-drama/swr</h1>
  <p>Promise based data caching built just for Svelte</p>
  <ul>
    <li>
      <a href="/docs/getting-started">
        Get Started
      </a>
    </li>
    <li>
      <a href="https://github.com/svelte-drama/swr">
        View on GitHub
      </a>
    </li>
  </ul>
</div>

<style>
.hero {
  text-align: center;

  a {
    border-radius: 2em;
    font-family: ui-rounded, 'Hiragino Maru Gothic ProN', Quicksand, Comfortaa, Manjari, 'Arial Rounded MT', 'Arial Rounded MT Bold', Calibri, source-sans-pro, sans-serif;;
    padding: .5em 1em;
    text-decoration: none;
  }
  li:first-child a {
    background: var(--ds-gray-1000);
    color: var(--ds-gray-100);
  }
  li:last-child a {
    background: hsla(0, 0%, 98%, 1);
    border: 1px solid var(--ds-gray-500);
  }
}
ul {
  display: flex;
  justify-content: center;
  list-style: none;
  gap: 1em;
  padding: 0;
}
</style>