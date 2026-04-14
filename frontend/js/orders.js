async function loadOrders() {
  if (!getToken()) {
    window.location.href = 'login.html';
    return;
  }
  
  const list = document.getElementById('orders-list');
  if(!list) return;

  try {
    const orders = await apiFetch('/orders');
    
    if (orders.length === 0) {
      list.innerHTML = `<tr><td colspan="4" style="text-align:center;">No orders yet.</td></tr>`;
      return;
    }

    list.innerHTML = '';
    orders.forEach(o => {
      list.innerHTML += `
        <tr>
          <td>#${o.id}</td>
          <td>₹${o.total}</td>
          <td><strong>${o.status.toUpperCase()}</strong></td>
          <td>${new Date(o.created_at).toLocaleDateString()}</td>
        </tr>`;
    });
  } catch (e) { 
    list.innerHTML = `<tr><td colspan="4" style="text-align:center; color:red;">Error loading orders</td></tr>`; 
  }
}

document.addEventListener('DOMContentLoaded', loadOrders);
