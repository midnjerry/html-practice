// Minimal JS CRUD using click events (no form submissions)
// Works with json-server at http://localhost:3000
(function () {
  const baseUrl = (typeof window !== 'undefined' && window.CRUD_BASE) || 'http://localhost:3000';

  // DOM refs
  const createName = document.getElementById('create-name');
  const createQty = document.getElementById('create-quantity');
  const createDesc = document.getElementById('create-description');
  const createBtn = document.querySelector('#create-form button[type="submit"]');

  const updateId = document.getElementById('update-id');
  const updateName = document.getElementById('update-name');
  const updateQty = document.getElementById('update-quantity');
  const updateDesc = document.getElementById('update-description');
  const updateBtn = document.querySelector('#update-form button[type="submit"]');
  const updateReset = document.getElementById('update-reset');

  const rows = document.getElementById('rows');

  // API helpers
  const headers = { 'Content-Type': 'application/json' };
  const list = () => fetch(`${baseUrl}/items`).then(r => r.json());
  const read = (id) => fetch(`${baseUrl}/items/${id}`).then(r => r.json());
  const create = (b) => fetch(`${baseUrl}/items`, { method: 'POST', headers, body: JSON.stringify(b) }).then(r => r.json());
  const update = (id, b) => fetch(`${baseUrl}/items/${id}`, { method: 'PUT', headers, body: JSON.stringify(b) }).then(r => r.json());
  const remove = (id) => fetch(`${baseUrl}/items/${id}`, { method: 'DELETE' });

  // Utilities
  const esc = (s) => String(s).replace(/[&<>\"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const render = (items) => {
    rows.innerHTML = '';
    items.forEach(item => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${item.id}</td>
        <td>${esc(item.name ?? '')}</td>
        <td>${esc(String(item.quantity ?? ''))}</td>
        <td>${esc(item.description ?? '')}</td>
        <td>
          <button data-act="edit" data-id="${item.id}">Edit</button>
          <button data-act="del" data-id="${item.id}">Delete</button>
        </td>`;
      rows.appendChild(tr);
    });
  };
  const refresh = () => list().then(render);
  const clearUpdate = () => {
    updateId.value = '';
    updateName.value = '';
    updateQty.value = '';
    updateDesc.value = '';
  };

  // --- Event handlers ---
  createBtn.addEventListener('click', async (e) => {
    e.preventDefault();
    const body = {
      name: createName.value.trim(),
      quantity: Number(createQty.value),
      description: createDesc.value.trim(),
    };
    try {
      await create(body);
      await refresh();
      createName.value = '';
      createQty.value = '';
      createDesc.value = '';
    } catch (err) {
      alert(err.message || String(err));
    }
  });

  updateBtn.addEventListener('click', async (e) => {
    e.preventDefault();
    const id = updateId.value;
    if (!id) return alert('Pick an item via Edit first.');
    const body = {
      name: updateName.value.trim(),
      quantity: Number(updateQty.value),
      description: updateDesc.value.trim(),
    };
    try {
      await update(id, body);
      await refresh();
      clearUpdate();
    } catch (err) {
      alert(err.message || String(err));
    }
  });

  updateReset.addEventListener('click', clearUpdate);

  rows.addEventListener('click', async (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    const id = btn.dataset.id;
    const act = btn.dataset.act;
    if (act === 'edit') {
      const item = await read(id);
      updateId.value = item.id;
      updateName.value = item.name ?? '';
      updateQty.value = item.quantity ?? '';
      updateDesc.value = item.description ?? '';
      updateBtn.scrollIntoView({ behavior: 'smooth' });
    } else if (act === 'del') {
      if (confirm('Delete item #' + id + '?')) {
        await remove(id);
        await refresh();
      }
    }
  });

  // Initialize
  refresh().catch(err => alert(err.message || String(err)));
})();
