const API_BASE = 'http://localhost:3000/api';
let TOKEN = '';

async function login(){
  const correo = document.getElementById('correo').value;
  const res = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ correo })
  });
  const data = await res.json();
  if(data.token){
    TOKEN = data.token;
    document.getElementById('panel').style.display = 'block';
    alert('Login exitoso');
  } else {
    alert(data.error);
  }
}

async function cargarMenu(){
  const res = await fetch(`${API_BASE}/menu`, { headers:{ 'Authorization': TOKEN } });
  const data = await res.json();
  let html = '';
  data.forEach(p => {
    html += `<div class="card">
      <b>${p.nombre_plato}</b><br>
      Categoría: ${p.categoria}<br>
      Precio: $${p.precio}<br>
      <button onclick="eliminarPlato(${p.id_plato})">Eliminar</button>
    </div>`;
  });
  document.getElementById('resultado').innerHTML = html;
}

async function agregarPlato(){
  const plato = {
    nombre_plato: document.getElementById('nombre_plato').value,
    categoria: document.getElementById('categoria').value,
    precio: document.getElementById('precio').value
  };
  await fetch(`${API_BASE}/menu`, {
    method: 'POST',
    headers:{ 'Content-Type': 'application/json', 'Authorization': TOKEN },
    body: JSON.stringify(plato)
  });
  cargarMenu();
}

async function eliminarPlato(id){
  await fetch(`${API_BASE}/menu/${id}`, {
    method: 'DELETE',
    headers:{ 'Authorization': TOKEN }
  });
  cargarMenu();
}

async function cargarEmpleados(){
  const res = await fetch(`${API_BASE}/empleados`, { headers:{ 'Authorization': TOKEN } });
  const data = await res.json();
  let html = '';
  data.forEach(e => {
    html += `<div class="card">
      <b>${e.nombre}</b><br>
      Puesto: ${e.puesto}<br>
      Salario: $${e.salario}<br>
      <button onclick="eliminarEmpleado(${e.id_empleado})">Eliminar</button>
    </div>`;
  });
  document.getElementById('resultado').innerHTML = html;
}

async function agregarEmpleado(){
  const empleado = {
    nombre: document.getElementById('nombre_empleado').value,
    puesto: document.getElementById('puesto').value,
    salario: document.getElementById('salario').value
  };
  await fetch(`${API_BASE}/empleados`, {
    method: 'POST',
    headers:{ 'Content-Type': 'application/json', 'Authorization': TOKEN },
    body: JSON.stringify(empleado)
  });
  cargarEmpleados();
}

async function eliminarEmpleado(id){
  await fetch(`${API_BASE}/empleados/${id}`, {
    method: 'DELETE',
    headers:{ 'Authorization': TOKEN }
  });
  cargarEmpleados();
}
