let nextToastId = 1;

export const uiState = $state({
  toasts: []
});

export function notify(message, type = 'info') {
  const id = nextToastId++;
  uiState.toasts = [...uiState.toasts, { id, message, type }];
  setTimeout(() => {
    uiState.toasts = uiState.toasts.filter((t) => t.id !== id);
  }, 3500);
}

export function removeToast(id) {
  uiState.toasts = uiState.toasts.filter((t) => t.id !== id);
}
