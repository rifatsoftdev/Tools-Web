export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'warning' | 'error' | 'info';
}

let toastContainer: HTMLElement | null = null;
let toastId = 0;

export function getToastContainer(): HTMLElement {
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toastWrap';
    toastContainer.setAttribute('aria-live', 'polite');
    toastContainer.setAttribute('aria-atomic', 'false');
    document.body.appendChild(toastContainer);
  }
  return toastContainer;
}

export function showToast(
  title: string,
  message: string,
  type: ToastMessage['type'] = 'info'
): string {
  const container = getToastContainer();
  const id = `toast-${++toastId}`;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.id = id;
  toast.innerHTML = `
    <div class="toastDot ${type}"></div>
    <div class="toastBody">
      <p class="toastTitle">${escapeHtml(title)}</p>
      <p class="toastMsg">${escapeHtml(message)}</p>
    </div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-8px)';
    toast.style.transition = 'all .2s ease';
    setTimeout(() => {
      toast.remove();
    }, 200);
  }, 3000);

  return id;
}

function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
