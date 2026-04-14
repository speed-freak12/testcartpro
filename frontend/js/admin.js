const user = getUser();
if (!user || user.role !== 'admin') {
  alert('Access Denied');
  window.location.href = 'index.html';
}

async function loadAdminOrders() {
  try {
    const orders = await apiFetch('/admin/orders');
    const list = document.getElementById('admin-orders');
    list.innerHTML = '';
    orders.forEach(o => {
      list.innerHTML += `
        <tr>
          <td>#${o.id}</td>
          <td>${o.user_name} (${o.user_email})</td>
          <td>₹${o.total}</td>
          <td>
            <select id="status_${o.id}" style="padding:4px;">
              <option value="pending" ${o.status==='pending'?'selected':''}>Pending</option>
              <option value="shipped" ${o.status==='shipped'?'selected':''}>Shipped</option>
              <option value="delivered" ${o.status==='delivered'?'selected':''}>Delivered</option>
            </select>
          </td>
          <td><button class="btn" onclick="updateOrderStatus(${o.id})">Update</button></td>
        </tr>`;
    });
  } catch (e) { console.error(e); }
}

async function updateOrderStatus(id) {
  const status = document.getElementById(`status_${id}`).value;
  try {
    await apiFetch(`/admin/orders/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) });
    alert('Status updated');
  } catch (e) { alert('Update failed'); }
}

async function addProduct(e) {
  e.preventDefault();
  try {
    await apiFetch('/admin/products', {
      method: 'POST',
      body: JSON.stringify({
        name: document.getElementById('p_name').value,
        price: document.getElementById('p_price').value,
        image: document.getElementById('p_image').value,
        description: document.getElementById('p_desc').value
      })
    });
    alert('Product added');
    e.target.reset();
  } catch (error) { alert('Failed to add product'); }
}

document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('form');
    if (form) form.addEventListener('submit', addProduct);
    loadAdminOrders();
});
