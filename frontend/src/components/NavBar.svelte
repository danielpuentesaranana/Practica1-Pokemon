<script>
  import { currentUser, isAdmin, isAuthenticated, logout } from '../stores/session.svelte.js';

  let { currentPath, onNavigate } = $props();

  function go(path) {
    onNavigate(path);
  }

  function handleLogout() {
    logout();
    onNavigate('/login');
  }
</script>

<header class="topbar">
  <button class="brand brand-btn" onclick={() => go('/productos')}>⚡ PokéTienda</button>

  {#if isAuthenticated()}
    <nav class="nav-links">
      <button class:active={currentPath === '/productos'} onclick={() => go('/productos')}>Pokédex</button>
      <button class:active={currentPath === '/carrito'} onclick={() => go('/carrito')}>Mochila</button>
      <button class:active={currentPath === '/perfil'} onclick={() => go('/perfil')}>Entrenador</button>
      {#if isAdmin()}
        <button class:active={currentPath === '/admin/usuarios'} onclick={() => go('/admin/usuarios')}>Admin</button>
      {/if}
    </nav>
    <div class="session-box">
      <span>🎮 {currentUser()?.username}</span>
      <button class="ghost" onclick={handleLogout}>Cerrar sesión</button>
    </div>
  {/if}
</header>
