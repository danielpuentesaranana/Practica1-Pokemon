<script>
  let { initialProduct = null, loading = false, onSave, onCancel } = $props();

  let form = $state({
    nombre: '',
    precio: '',
    activo: true,
    imagen: null
  });

  const isEditing = $derived(Boolean(initialProduct?._id));

  function handleImage(event) {
    const file = event.currentTarget.files?.[0];
    form.imagen = file || null;
  }

  function submit() {
    const precioNum = Number(form.precio);
    onSave({
      nombre: form.nombre.trim(),
      precio: Number.isFinite(precioNum) ? precioNum : -1,
      activo: form.activo,
      imagen: form.imagen
    });
  }

  $effect(() => {
    form.nombre = initialProduct?.nombre || '';
    form.precio = initialProduct?.precio ?? '';
    form.activo = initialProduct?.activo ?? true;
    form.imagen = null;
  });
</script>

<section class="panel">
  <h3>{isEditing ? 'Editar Pokémon' : 'Nuevo Pokémon'}</h3>
  <div class="form-grid">
    <label>
      Nombre
      <input bind:value={form.nombre} placeholder="Ej. Pikachu" />
    </label>
    <label>
      Precio (Pokémonedas)
      <input type="number" min="0" step="0.01" bind:value={form.precio} />
    </label>
    <label class="checkbox">
      <input type="checkbox" bind:checked={form.activo} />
      Activo
    </label>
    <label>
      Imagen (solo al crear)
      <input type="file" accept="image/*" onchange={handleImage} />
    </label>
  </div>
  <div class="actions-end">
    <button class="ghost" onclick={onCancel}>Cancelar</button>
    <button disabled={loading} onclick={submit}>{loading ? 'Guardando...' : 'Guardar'}</button>
  </div>
</section>
