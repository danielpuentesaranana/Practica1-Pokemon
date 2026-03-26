<script>
  let { initialUser = null, loading = false, onSave, onCancel } = $props();

  let form = $state({
    username: '',
    role: 'user',
    password: ''
  });

  const isEditing = $derived(Boolean(initialUser?._id));

  function submit() {
    onSave({
      username: form.username.trim(),
      role: form.role,
      password: form.password.trim()
    });
  }

  $effect(() => {
    form.username = initialUser?.username || '';
    form.role = initialUser?.role || 'user';
    form.password = '';
  });
</script>

<section class="panel">
  <h3>{isEditing ? 'Editar entrenador' : 'Nuevo entrenador'}</h3>
  <div class="form-grid">
    <label>
      Nombre de entrenador
      <input bind:value={form.username} placeholder="Ej. Ash Ketchum" />
    </label>
    <label>
      Rango
      <select bind:value={form.role}>
        <option value="user">Entrenador</option>
        <option value="admin">Maestro Pokémon</option>
      </select>
    </label>
    <label>
      Contraseña {isEditing ? '(opcional)' : ''}
      <input type="password" bind:value={form.password} placeholder="••••••••" />
    </label>
  </div>
  <div class="actions-end">
    <button class="ghost" onclick={onCancel}>Cancelar</button>
    <button disabled={loading} onclick={submit}>{loading ? 'Guardando...' : 'Guardar'}</button>
  </div>
</section>
