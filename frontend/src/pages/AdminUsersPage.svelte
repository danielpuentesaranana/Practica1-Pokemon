<script>
  import UserForm from '../components/UserForm.svelte';
  import { userService } from '../services/userService.js';
  import { getToken } from '../stores/session.svelte.js';
  import { notify } from '../stores/ui.svelte.js';

  let users = $state([]);
  let loading = $state(false);
  let loadingSave = $state(false);
  let showForm = $state(false);
  let editingUser = $state(null);

  async function loadUsers() {
    loading = true;
    try {
      users = await userService.getAll(getToken());
    } catch (error) {
      notify(error.message, 'error');
    } finally {
      loading = false;
    }
  }

  async function saveUser(payload) {
    if (!payload.username) {
      notify('El nombre de entrenador es obligatorio', 'error');
      return;
    }
    loadingSave = true;
    try {
      if (editingUser?._id) {
        const data = { username: payload.username, role: payload.role };
        if (payload.password) data.password = payload.password;
        await userService.update(editingUser._id, data, getToken());
        notify('Entrenador actualizado', 'success');
      } else {
        if (!payload.password) {
          notify('La contraseña es obligatoria al registrar', 'error');
          return;
        }
        await userService.create(payload, getToken());
        notify('Entrenador registrado', 'success');
      }
      showForm = false;
      editingUser = null;
      await loadUsers();
    } catch (error) {
      notify(error.message, 'error');
    } finally {
      loadingSave = false;
    }
  }

  async function removeUser(id) {
    if (!confirm('¿Seguro que quieres eliminar a este entrenador?')) return;
    try {
      await userService.remove(id, getToken());
      notify('Entrenador eliminado', 'success');
      await loadUsers();
    } catch (error) {
      notify(error.message, 'error');
    }
  }

  $effect(() => {
    loadUsers();
  });
</script>

<main class="page narrow">
  <section class="panel toolbar">
    <div class="toolbar-left">
      <h1>🏥 Centro Pokémon - Entrenadores</h1>
      <span class="muted">{users.length} entrenadores</span>
    </div>
    <button onclick={() => {
      editingUser = null;
      showForm = true;
    }}>Nuevo entrenador</button>
  </section>

  {#if showForm}
    <UserForm
      initialUser={editingUser}
      loading={loadingSave}
      onSave={saveUser}
      onCancel={() => {
        showForm = false;
        editingUser = null;
      }}
    />
  {/if}

  {#if loading}
    <p class="panel">Cargando entrenadores...</p>
  {:else}
    <section class="panel">
      {#if users.length === 0}
        <p>No hay entrenadores registrados.</p>
      {/if}
      {#each users as user (user._id)}
        <article class="row">
          <div>
            <h3>{user.username}</h3>
            <p class="muted">Rango: {user.role === 'admin' ? 'Maestro Pokémon' : 'Entrenador'}</p>
          </div>
          <div class="row-actions">
            <button class="ghost" onclick={() => {
              editingUser = user;
              showForm = true;
            }}>Editar</button>
            <button class="danger" onclick={() => removeUser(user._id)}>Borrar</button>
          </div>
        </article>
      {/each}
    </section>
  {/if}
</main>
