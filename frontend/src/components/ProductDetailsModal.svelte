<script>
  import { API_BASE } from '../services/http.js';

  let { product, onClose } = $props();
  const imageUrl = $derived(
    product?.imagen
      ? product.imagen.startsWith('http')
        ? product.imagen
        : `${API_BASE.replace('/api', '')}/uploads/${product.imagen}`
      : ''
  );
</script>

{#if product}
  <div class="modal-backdrop">
    <button class="modal-close-area" aria-label="Cerrar modal" onclick={onClose}></button>
    <div class="modal" role="dialog" aria-modal="true" aria-label={`Detalle de ${product.nombre}`}>
      <button class="close-btn" onclick={onClose}>×</button>
      <h2>{product.nombre}</h2>
      {#if imageUrl}
        <img src={imageUrl} alt={product.nombre} class="modal-image" />
      {/if}
      <p><strong>Precio:</strong> {Number(product.precio).toFixed(2)} Pokémonedas</p>
      <p><strong>Estado:</strong> {product.activo === false ? 'No activo' : 'Activo'}</p>
      <p class="mono"><strong>ID:</strong> {product._id}</p>
    </div>
  </div>
{/if}
