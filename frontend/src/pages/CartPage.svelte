<script>
  import { cartService } from '../services/cartService.js';
  import { getToken } from '../stores/session.svelte.js';
  import { notify } from '../stores/ui.svelte.js';

  let items = $state([]);
  let loading = $state(false);
  const total = $derived(
    items.reduce((acc, item) => acc + Number(item.productId?.precio || 0) * Number(item.quantity || 0), 0)
  );

  async function loadCart() {
    loading = true;
    try {
      items = await cartService.get(getToken());
    } catch (error) {
      notify(error.message, 'error');
    } finally {
      loading = false;
    }
  }

  async function removeItem(productId) {
    try {
      items = await cartService.remove(productId, getToken());
      notify('Pokémon liberado de la mochila', 'success');
    } catch (error) {
      notify(error.message, 'error');
    }
  }

  $effect(() => {
    loadCart();
  });
</script>

<main class="page narrow">
  <section class="panel">
    <h1>🎒 Mochila</h1>
    <p class="muted">Gestiona los Pokémon que has capturado.</p>
  </section>

  {#if loading}
    <p class="panel">Cargando mochila...</p>
  {:else if items.length === 0}
    <p class="panel">Tu mochila está vacía. ¡Ve a capturar Pokémon!</p>
  {:else}
    <section class="panel">
      {#each items as item (item.productId?._id || item._id)}
        <article class="row">
          <div>
            <h3>{item.productId?.nombre || 'Pokémon desconocido'}</h3>
            <p class="muted">Cantidad: {item.quantity}</p>
          </div>
          <div class="row-actions">
            <strong>{(Number(item.productId?.precio || 0) * Number(item.quantity || 0)).toFixed(2)} Pokémonedas</strong>
            {#if item.productId?._id}
              <button class="danger" onclick={() => removeItem(item.productId._id)}>Liberar</button>
            {/if}
          </div>
        </article>
      {/each}
      <hr />
      <p class="cart-total">Total: {total.toFixed(2)} Pokémonedas</p>
    </section>
  {/if}
</main>
