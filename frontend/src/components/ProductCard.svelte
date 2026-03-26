<script>
  import { API_BASE } from '../services/http.js';
  let { product, canManage, onAddToCart, onEdit, onDelete, onOpenDetails } = $props();

  const statusText = $derived(product.activo === false ? 'No activo' : 'Activo');
  const statusClass = $derived(product.activo === false ? 'status-off' : 'status-on');
  const imageUrl = $derived(
    product.imagen
      ? product.imagen.startsWith('http')
        ? product.imagen
        : `${API_BASE.replace('/api', '')}/uploads/${product.imagen}`
      : ''
  );
</script>

<article class="card">
  {#if imageUrl}
    <img src={imageUrl} alt={product.nombre} class="card-image" />
  {:else}
    <div class="card-image card-image-placeholder">❓ Pokémon desconocido</div>
  {/if}

  <div class="card-body">
    <h3>{product.nombre}</h3>
    <p class="price">{Number(product.precio).toFixed(2)} Pokémonedas</p>
    <p class={`status-pill ${statusClass}`}>{statusText}</p>
  </div>

  <div class="card-actions">
    <button onclick={() => onOpenDetails(product)}>Ver detalle</button>
    <button class="secondary" onclick={() => onAddToCart(product._id)}>🔴 Capturar</button>
    {#if canManage}
      <button class="ghost" onclick={() => onEdit(product)}>Editar</button>
      <button class="danger" onclick={() => onDelete(product._id)}>Borrar</button>
    {/if}
  </div>
</article>
