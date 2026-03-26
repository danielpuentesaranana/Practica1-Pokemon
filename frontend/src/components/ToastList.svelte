<script>
  import { removeToast } from '../stores/ui.svelte.js';
  let { toasts } = $props();
</script>

<div class="toast-layer">
  {#each toasts as toast (toast.id)}
    <article class={`toast toast-${toast.type}`}>
      <span>{toast.message}</span>
      <button onclick={() => removeToast(toast.id)}>×</button>
    </article>
  {/each}
</div>
