const lista = document.getElementById('lista');
const input = document.getElementById('titulo');

async function cargar() {
  const res = await fetch('/api/tareas');
  const tareas = await res.json();
  lista.innerHTML = '';
  tareas.forEach((t) => {
    const li = document.createElement('li');
    li.textContent = t.titulo;
    const btn = document.createElement('button');
    btn.textContent = 'Eliminar';
    btn.onclick = async () => {
      await fetch('/api/tareas/' + t.id, { method: 'DELETE' });
      cargar();
    };
    li.appendChild(btn);
    lista.appendChild(li);
  });
}

document.getElementById('agregar').onclick = async () => {
  if (!input.value) return;
  await fetch('/api/tareas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titulo: input.value }),
  });
  input.value = '';
  cargar();
};

cargar();
