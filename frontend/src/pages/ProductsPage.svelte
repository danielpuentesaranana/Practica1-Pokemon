<script>
  import ProductCard from '../components/ProductCard.svelte';
  import ProductForm from '../components/ProductForm.svelte';
  import ProductDetailsModal from '../components/ProductDetailsModal.svelte';
  import { productService } from '../services/productService.js';
  import { cartService } from '../services/cartService.js';
  import { getToken, isAdmin } from '../stores/session.svelte.js';
  import { notify } from '../stores/ui.svelte.js';

  let products = $state([]);
  let search = $state('');
  let localFilter = $state('');
  let loading = $state(false);
  let loadingSave = $state(false);
  let selectedProduct = $state(null);
  let showForm = $state(false);
  let editingProduct = $state(null);

  const filteredProducts = $derived(
    products.filter((p) => p.nombre.toLowerCase().includes(localFilter.toLowerCase().trim()))
  );
  const productCount = $derived(filteredProducts.length);

  async function loadProducts() {
    loading = true;
    try {
      products = await productService.getAll(search.trim());
    } catch (error) {
      notify(error.message, 'error');
    } finally {
      loading = false;
    }
  }

  async function saveProduct(payload) {
    if (!payload.nombre || payload.precio < 0) {
      notify('Datos inválidos para el Pokémon', 'error');
      return;
    }
    loadingSave = true;
    try {
      if (editingProduct?._id) {
        await productService.update(
          editingProduct._id,
          { nombre: payload.nombre, precio: payload.precio, activo: payload.activo },
          getToken()
        );
        notify('Pokémon actualizado', 'success');
      } else {
        await productService.create(payload, getToken());
        notify('Pokémon registrado en la Pokédex', 'success');
      }
      showForm = false;
      editingProduct = null;
      await loadProducts();
    } catch (error) {
      notify(error.message, 'error');
    } finally {
      loadingSave = false;
    }
  }

  async function removeProduct(id) {
    if (!confirm('¿Seguro que quieres liberar este Pokémon?')) return;
    try {
      await productService.remove(id, getToken());
      notify('Pokémon liberado', 'success');
      await loadProducts();
    } catch (error) {
      notify(error.message, 'error');
    }
  }

  async function addToCart(productId) {
    try {
      await cartService.add(productId, getToken());
      notify('¡Pokémon capturado y añadido a la mochila!', 'success');
    } catch (error) {
      notify(error.message, 'error');
    }
  }

  function startCreate() {
    editingProduct = null;
    showForm = true;
  }

  function startEdit(product) {
    editingProduct = product;
    showForm = true;
  }

  $effect(() => {
    loadProducts();
  });
</script>

<main class="page">
  <section class="toolbar panel">
    <div class="toolbar-left">
      <h1>Pokédex</h1>
      <span class="muted">{productCount} Pokémon encontrados</span>
    </div>
    <div class="toolbar-right">
      <input bind:value={search} placeholder="Buscar Pokémon por nombre..." />
      <button class="secondary" onclick={loadProducts}>Buscar</button>
      <input bind:value={localFilter} placeholder="Filtro rápido local..." />
      {#if isAdmin()}
        <button onclick={startCreate}>Nuevo Pokémon</button>
      {/if}
    </div>
  </section>

  {#if showForm && isAdmin()}
    <ProductForm
      initialProduct={editingProduct}
      loading={loadingSave}
      onSave={saveProduct}
      onCancel={() => {
        showForm = false;
        editingProduct = null;
      }}
    />
  {/if}

  {#if loading}
    <p class="panel">Cargando Pokémon...</p>
  {:else if filteredProducts.length === 0}
    <p class="panel">No se encontraron Pokémon.</p>
  {:else}
    <section class="grid">
      {#each filteredProducts as product (product._id)}
        <ProductCard
          {product}
          canManage={isAdmin()}
          onAddToCart={addToCart}
          onEdit={startEdit}
          onDelete={removeProduct}
          onOpenDetails={(p) => (selectedProduct = p)}
        />
      {/each}
    </section>
  {/if}

  <ProductDetailsModal product={selectedProduct} onClose={() => (selectedProduct = null)} />
</main>
