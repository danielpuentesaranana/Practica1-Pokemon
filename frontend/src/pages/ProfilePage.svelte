<script>
  import { currentUser, logout } from '../stores/session.svelte.js';
  import { notify } from '../stores/ui.svelte.js';

  let { onNavigate } = $props();

  function closeSession() {
    logout();
    notify('Sesión cerrada. ¡Hasta pronto, entrenador!', 'info');
    onNavigate('/login');
  }
</script>

<main class="page narrow">
  <section class="panel profile-panel">
    <h1>🏆 Entrenador Pokémon</h1>
    <p><strong>Nombre:</strong> {currentUser()?.username}</p>
    <p><strong>Rango:</strong> {currentUser()?.role === 'admin' ? 'Maestro Pokémon' : 'Entrenador'}</p>
    <p class="muted">Tu rango define qué acciones puedes realizar en la PokéTienda.</p>
    <button class="danger" onclick={closeSession}>Cerrar sesión</button>
  </section>
</main>
