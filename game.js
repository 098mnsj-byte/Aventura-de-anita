let scene=new THREE.Scene()

let camera=new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
)

let renderer=new THREE.WebGLRenderer({antialias:true})

renderer.setSize(window.innerWidth,window.innerHeight)

document.body.appendChild(renderer.domElement)

scene.background=new THREE.Color(0x87ceeb)

let light=new THREE.DirectionalLight(0xffffff,1)
light.position.set(10,20,10)
scene.add(light)

/* SUELO */

let ground=new THREE.Mesh(
new THREE.PlaneGeometry(400,400),
new THREE.MeshStandardMaterial({color:0x4caf50})
)

ground.rotation.x=-Math.PI/2
scene.add(ground)

/* JUGADOR */

let player=new THREE.Mesh(
new THREE.CapsuleGeometry(0.5,1),
new THREE.MeshStandardMaterial({color:0x4444ff})
)

player.position.set(0,1,0)
scene.add(player)

camera.position.set(0,6,10)

/* MENSAJES */

let messageBox=document.getElementById("messageBox")

function message(t){

messageBox.innerText=t
messageBox.style.display="block"

setTimeout(()=>{
messageBox.style.display="none"
},3500)

}

message("Tu misión es encontrar a Anita 💖")

/* VIDA */

let playerLife=100

/* MONTAÑA */

let mountain=new THREE.Mesh(
new THREE.ConeGeometry(40,60,32),
new THREE.MeshStandardMaterial({color:0x888888})
)

mountain.position.set(120,30,120)
scene.add(mountain)

/* CASA */

let house=new THREE.Mesh(
new THREE.BoxGeometry(6,4,6),
new THREE.MeshStandardMaterial({color:0xffcc99})
)

house.position.set(120,62,120)
scene.add(house)

let roof=new THREE.Mesh(
new THREE.ConeGeometry(5,3,4),
new THREE.MeshStandardMaterial({color:0xaa0000})
)

roof.position.set(120,66,120)
roof.rotation.y=Math.PI/4
scene.add(roof)

/* ANITA */

let anita=new THREE.Mesh(
new THREE.CapsuleGeometry(0.5,1),
new THREE.MeshStandardMaterial({color:0xff99cc})
)

anita.position.set(120,63,120)
scene.add(anita)

/* ARBOLES */

function tree(x,z){

let trunk=new THREE.Mesh(
new THREE.CylinderGeometry(0.3,0.3,3),
new THREE.MeshStandardMaterial({color:0x8b5a2b})
)

trunk.position.set(x,1.5,z)
scene.add(trunk)

let leaves=new THREE.Mesh(
new THREE.SphereGeometry(1.6),
new THREE.MeshStandardMaterial({color:0x1b5e20})
)

leaves.position.set(x,3.5,z)
scene.add(leaves)

}

for(let i=0;i<60;i++){

tree(
Math.random()*300-150,
Math.random()*300-150
)

}

/* RECUERDOS */

let recuerdos=[]
let recuerdosRecogidos=0

let mensajes=[

"💖 Nuestro primer momento juntos",

"💖 Las noches hablando sin dormir",

"💖 Todas las risas que compartimos",

"💖 Incluso en la distancia seguimos juntos",

"💖 Anita te espera en la montaña"

]

function spawnRecuerdo(x,z,m){

let r=new THREE.Mesh(
new THREE.SphereGeometry(0.5),
new THREE.MeshStandardMaterial({color:0xffff00})
)

r.position.set(x,1,z)
r.mensaje=m

scene.add(r)

recuerdos.push(r)

}

for(let i=0;i<5;i++){

spawnRecuerdo(
Math.random()*200-100,
Math.random()*200-100,
mensajes[i]
)

}

/* ENEMIGOS */

let enemies=[]

function spawnEnemy(x,z){

let e=new THREE.Mesh(
new THREE.BoxGeometry(1,2,1),
new THREE.MeshStandardMaterial({color:0xaa0000})
)

e.position.set(x,1,z)
e.life=3

scene.add(e)

enemies.push(e)

}

for(let i=0;i<12;i++){

spawnEnemy(
Math.random()*200-100,
Math.random()*200-100
)

}

/* CONTROLES */

let joyX=0
let joyY=0

let joystick=document.getElementById("joystick")

joystick.addEventListener("touchmove",e=>{

let t=e.touches[0]

joyX=(t.clientX-100)/100
joyY=(t.clientY-500)/100

})

/* ATAQUE */

document.getElementById("attack").onclick=()=>{

enemies.forEach(e=>{

let d=player.position.distanceTo(e.position)

if(d<2){

e.life--

message("⚔ Golpeaste enemigo")

if(e.life<=0){

scene.remove(e)

enemies=enemies.filter(en=>en!=e)

message("Enemigo derrotado")

}

}

})

}

/* LOOP */

function animate(){

requestAnimationFrame(animate)

player.position.x+=joyX*0.15
player.position.z+=joyY*0.15

camera.position.x=player.position.x
camera.position.z=player.position.z+10

camera.lookAt(player.position)

/* IA ENEMIGOS */

enemies.forEach(e=>{

let d=player.position.distanceTo(e.position)

if(d<15){

e.lookAt(player.position)

e.position.x+=(player.position.x-e.position.x)*0.02
e.position.z+=(player.position.z-e.position.z)*0.02

}

if(d<1.6){

playerLife-=0.1

document.getElementById("life").style.width=playerLife+"%"

}

})

/* RECUERDOS */

recuerdos.forEach(r=>{

let d=player.position.distanceTo(r.position)

if(d<1){

scene.remove(r)

recuerdos=recuerdos.filter(re=>re!=r)

recuerdosRecogidos++

message(r.mensaje+" ("+recuerdosRecogidos+"/5)")

}

})

/* VICTORIA */

let win=player.position.distanceTo(anita.position)

if(
win<3 &&
recuerdosRecogidos==5 &&
enemies.length==0
){

message("Llegaste con Anita 💖")

setTimeout(()=>{

document.getElementById("finalScreen").style.display="block"

},2000)

}

renderer.render(scene,camera)

}

animate()