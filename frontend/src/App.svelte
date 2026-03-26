<script>
  import NavBar from './components/NavBar.svelte';
  import ToastList from './components/ToastList.svelte';
  import LoginPage from './pages/LoginPage.svelte';
  import ProductsPage from './pages/ProductsPage.svelte';
  import CartPage from './pages/CartPage.svelte';
  import ProfilePage from './pages/ProfilePage.svelte';
  import AdminUsersPage from './pages/AdminUsersPage.svelte';
  import { isAdmin, isAuthenticated } from './stores/session.svelte.js';
  import { uiState } from './stores/ui.svelte.js';

  function getPath() {
    if (typeof window === 'undefined') return '/login';
    return window.location.pathname || '/login';
  }

  let currentPath = $state(getPath());
  const publicPaths = ['/login'];
  const title = $derived(
    currentPath === '/productos'
      ? 'Pokédex'
      : currentPath === '/perfil'
        ? 'Entrenador'
        : currentPath === '/carrito'
          ? 'Mochila'
          : currentPath === '/admin/usuarios'
            ? 'Centro Pokémon'
            : 'Login'
  );

  function navigate(path, replace = false) {
    if (path === currentPath) return;
    if (typeof window !== 'undefined') {
      if (replace) window.history.replaceState({}, '', path);
      else window.history.pushState({}, '', path);
    }
    currentPath = path;
  }

  function isPrivatePath(path) {
    return !publicPaths.includes(path);
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('popstate', () => {
      currentPath = window.location.pathname || '/login';
    });
  }

  $effect(() => {
    if (!isAuthenticated() && isPrivatePath(currentPath)) navigate('/login', true);
    if (isAuthenticated() && currentPath === '/login') navigate('/productos', true);
    if (currentPath.startsWith('/admin') && !isAdmin()) navigate('/productos', true);
  });
</script>

<div class="app-shell">
  {#if isAuthenticated()}
    <NavBar {currentPath} onNavigate={navigate} />
  {/if}
  <div class="page-title">{title}</div>

  {#if currentPath === '/login'}
    <LoginPage onSuccess={() => navigate('/productos', true)} />
  {:else if currentPath === '/productos'}
    <ProductsPage />
  {:else if currentPath === '/carrito'}
    <CartPage />
  {:else if currentPath === '/perfil'}
    <ProfilePage onNavigate={navigate} />
  {:else if currentPath === '/admin/usuarios'}
    <AdminUsersPage />
  {:else}
    <main class="page narrow">
      <section class="panel">
        <h1>404</h1>
        <p>Pokémon no encontrado en esta ruta.</p>
        <button onclick={() => navigate('/productos', true)}>Volver a la Pokédex</button>
      </section>
    </main>
  {/if}

  <ToastList toasts={uiState.toasts} />
</div>
