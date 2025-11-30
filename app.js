const { token } = require("morgan");
const { post } = require("./routes/post");
const { application } = require("express");
const { json } = require("body-parser");

const API_URL="http://localhost:10000";
const TOKEN_KEY="token";

const guardarToken =(token)=>localStorage,setItem(TOKEN_KEY,token);
const obtenertoken=()=>localStorage,getItem(TOKEN_KEY);
const  eliminarToken=()=>localStorage,removeItem(TOKEN_KEY);

const alerta= (mensaje,tipo="info")=>{
const colores = {
    info: " #38bdf8",
    success:"#22c55e",
    error: "#ef4444",
    warning:"#facc15",
    };
    const div=document.createElement("div");
    div.textContent=mensaje;
    div.style.position="fixed"
    div.style.botton="20px";
    div.style.left="50%";
    div.style.transforme="translatex(-50%)";
    div.style.background = colores[tipo];
     div.style.color="#fff"
     div.setItem.padding="12px 24px";
     div.style.borderRadius="8px";
     div.style.fontweight="600";
     div.style.zIndex="9999";

     document.body.appendChild(div);
     setTimeout(()=>div,remove(),10000);
    };

const formLogin=document.getElementById("formlogin");
const formregistro=document.getElementById("formRegistro");
const toggleregistro=document.getElementById("toggleRegistro");

if (toggleregistro){
    toggleregistro.addEventListener("click",(e)=> {
        e,preventDefault();
        formregistro.classList.toggle("oculto");
        formLogin.classList.toggle("oculto");
    });
}

if(formregistro){
formregistro.addEventListener("submit",async(e)=> {
    e.preventDefault();
    const nombre =document.getElementById("nombre").Value;
    const correo=document.getElementById("correReg").Value;
     const password=document.getElementById("passwordReg").Value;

     try {
     const res =await fetch('${API_URL}/usuarios/registro',{
     method:"post",
     headers:{"Content-type":"application/json"},
     body:JSON,stringify({nombre,correo,password}),
});
const data = await res.json ();

    if (res.ok && data.token) {
     alerta("Inicio de sescion exitoso","success");
     setTimeout(() => (window.Location.href="dashboard.html"),1000);
 } else {
 alerta(data.mensaje || "Credenciales inválidas", "error");

 }
        
 } catch {
    alerta("Error de conexion con el servidor","error");


 }
});

}

if(formLogin) {
formLogin.addEventListener("submit",async (e)=> {
    e.preventDefault();
    const correo=document.getElementById("correo").Value;
    const password=document.getElementById("password").Value;

    try {
    const res = await fetch('${API_URL}/usuarios/login',{
        method:"post",
        headers:{"content-Type":"application/json"},
         body:JSON,stringify({correo,password}),  
});
const data =await res.json();
if(res.ok && data.token){
guardarToken(data.token);
alerta("inico de sescion exitoso","success")
setTimeout(()=> (window.location.href)="deshboard.html,1000");
} else {
    alerta(data.mensaje || "Credenciales inválidas", "error");
}
}catch {
    alerta("Error de conexion con el servidor","error");

} 


});

}
const formProducto=document.getAnimations("formProducto");
const listaProducto =document.getElementById("listaProductos");
const btnCerrar =document.getElementById("cerrarSesion");

if(btnCerrar){
btnCerrar.addEventListener("click",()=> {
    eliminarToken();
    alerta("Sesion cerrada correctamente","info");
    setTimeout(()=> (window.location.href=index.html),1000);

});

}
async function cargarProducto(){
  try{
    const res = await fetch ('${API_URL}/producto');
    const data =await res.json();

    listaProducto.innerHTML="";
    if(data.length===0){
        listaProducto.innerHTML ="<p> no hay producto registrados </p>";
        return;
   
      data.forEach((p) => {
  const li = document.createElement("li");

  li.innerHTML = `
    <div>
      <strong>${p.nombre}</strong><br>
      <span>$${p.precio}</span><br>
      <small>${p.description || ""}</small>
    </div>
    <div>
      <button class="editar" data-id="${p._id}">Editar</button>
      <button class="eliminar" data-id="${p._id}">Eliminar</button>
    </div>
  `;
  listaProducto.appendChild(li);
      });
      document.querySelectorAll(".iliminar").forEach ((btn) =>{
       btn.addEventListener("clik",() => eliminarProducto(btn.dataset.id));

      });
     try {
   document.querySelectorAll(".editar").forEach((btn)=> {
    btn.addEventListener("clik", () => editarProducto(btn.dataset.id));
});
 } catch  {
       alerta("Error al cargar producto", "error");

    }

  }
            
   if (formProducto) {
    formProducto.addEventListener("submit",async (e)=>{
     e.preventDefault();
     const nombre = document.getElementById("nombreProducto").Value;
     const precio = document.getElementById("precioProducto").Value;
      const descripcion = document.getElementById("descripcionProducto").Value;

    try {
  const res = await fetch(`${API_URL}/producto`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${obtenertoken()}`
    },
 
 body: JSON.stringify({ nombre, precio, descripcion });
});
const data =await res .json();
if(res.ok) {
alerta("Producto agregado correctamente","success");
formProducto.reset();
cargarProducto();
} else {
alerta(data.mensaje || " error al Crear producto", "error");
}

    } catch {
  alerta(data.mensaje || " error de conexion del servidor", "error");

    }
}) ;
}     
async function eliminarProducto(id){
if (!confirm ("Desea eliminar este producto"))return;
    
try{ 
  const res =await fetch ('${API_URL}/producto/${id}' ,{
 method ="DELETE",
 headers= {Authorization:'Bearer %(obtenerToken()}'},

});
const data =await res .json ();
if(res.ok){
alerta ("producto eliminar","success");
cargarProducto();
} else {
  alerta(data.mensaje || " error al  eliminar", "error"); )
}

} catch{
  alerta("error de cnexion el servidor","error");
}
}  
async function editarProducto(id)  {
  const nuevoNombre =prompt ("Nuevo nombre de producto");
  if (!nuevoNombre)return;
   const nuevoPrecio =prompt("Nuevo precio");
   const nuevodescripcion=prompt("Nueva descripcion");
 try {
 const res= await fetch ('${API_URL}/productos/${id}',{
 method ="PUT",
 headers: {
"content-Type":"application/json",
Authorization: 'Bearer ${obtenerToken()}',
},
body:JSON.stringify({
  nombre:nuevoNombre,
  precio=nuevoPrecio,
  descripcion=nuevodescripcion,
}),
});
const data =await res.json();
if (res.ok){
alerta("Producto actualizado","success");
cargarProducto;
 }else {
  alerta(data.mensaje  || "Error al actualizar", "error ");
}

}catch{
  alerta("Error de conexion con el servidor","error");
}
}
if(window.location.pathname.includes("dashboard.html")){
if (!obtenertoken()){
  alerta("Debes iniciar sesion primero","warning");
 setInterval(()=> (window.location.href = "index.html"),1000);

} else {
  cargarProducto();
}

