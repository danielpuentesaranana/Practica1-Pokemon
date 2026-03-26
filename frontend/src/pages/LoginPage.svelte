<script>
  import { authService } from '../services/authService.js';
  import { setToken } from '../stores/session.svelte.js';
  import { notify } from '../stores/ui.svelte.js';

  let { onSuccess } = $props();

  let mode = $state('login');
  let form = $state({ username: '', password: '' });
  let loading = $state(false);

  async function submit() {
    if (!form.username.trim() || !form.password.trim()) {
      notify('Completa usuario y contraseña', 'error');
      return;
    }
    loading = true;
    try {
      if (mode === 'register') {
        await authService.register(form);
        notify('Entrenador registrado. Ahora inicia sesión', 'success');
        mode = 'login';
      } else {
        const data = await authService.login(form);
        setToken(data.token);
        notify('¡Bienvenido, entrenador!', 'success');
        onSuccess();
      }
    } catch (error) {
      notify(error.message, 'error');
    } finally {
      loading = false;
    }
  }
</script>

<main class="auth-wrap">
  <section class="auth-card">
    <p class="eyebrow">⚡ PokéTienda</p>
    <h1>{mode === 'login' ? 'Iniciar sesión' : 'Crear cuenta'}</h1>
    <p class="muted">Accede para explorar la Pokédex y capturar Pokémon.</p>
    <label>
      Entrenador
      <input bind:value={form.username} placeholder="Ash" />
    </label>
    <label>
      Contraseña
      <input type="password" bind:value={form.password} placeholder="••••••••" />
    </label>
    <button onclick={submit} disabled={loading}>
      {loading ? 'Procesando...' : mode === 'login' ? 'Entrar' : 'Registrarme'}
    </button>
    <button class="ghost" onclick={() => (mode = mode === 'login' ? 'register' : 'login')}>
      {mode === 'login' ? 'No tengo cuenta' : 'Ya tengo cuenta'}
    </button>
  </section>
</main>
