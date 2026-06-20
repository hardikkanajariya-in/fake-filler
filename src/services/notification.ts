const TOAST_ID = 'sff-toast-container';

export function showToast(message: string, fieldsFilled: number): void {
  removeToast();

  const container = document.createElement('div');
  container.id = TOAST_ID;
  container.setAttribute('style', `
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 2147483647;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    pointer-events: none;
  `);

  const toast = document.createElement('div');
  toast.setAttribute('style', `
    background: linear-gradient(135deg, #1e2230 0%, #161922 100%);
    color: #f1f5f9;
    padding: 16px 20px;
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(99,102,241,0.3);
    min-width: 280px;
    animation: sff-slide-in 0.3s ease-out;
    border-left: 4px solid #6366f1;
  `);

  const style = document.createElement('style');
  style.textContent = `
    @keyframes sff-slide-in {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes sff-slide-out {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(100%); opacity: 0; }
    }
  `;
  document.head.appendChild(style);

  toast.innerHTML = `
    <div style="display:flex;align-items:flex-start;gap:12px;">
      <div style="font-size:20px;line-height:1;">✔</div>
      <div>
        <div style="font-weight:600;font-size:14px;margin-bottom:4px;">${escapeHtml(message)}</div>
        <div style="font-size:12px;color:#94a3b8;">${fieldsFilled} Fields Completed</div>
      </div>
    </div>
  `;

  container.appendChild(toast);
  document.body.appendChild(container);

  setTimeout(() => {
    toast.style.animation = 'sff-slide-out 0.3s ease-in forwards';
    setTimeout(removeToast, 300);
  }, 3500);
}

function removeToast(): void {
  document.getElementById(TOAST_ID)?.remove();
}

function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
