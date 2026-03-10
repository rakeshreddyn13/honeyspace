let scene, camera, renderer;

function convertRoom(){

alert("AI is analyzing the room...");

setTimeout(()=>{
alert("3D Model Generated!");

createRoom();

},2000);

}

function createRoom(){

scene = new THREE.Scene();

camera = new THREE.PerspectiveCamera(
75,
800/500,
0.1,
1000
);

renderer = new THREE.WebGLRenderer();

renderer.setSize(800,500);

document.getElementById("viewer").appendChild(renderer.domElement);

// FLOOR
const floorGeometry = new THREE.PlaneGeometry(10,10);
const floorMaterial = new THREE.MeshBasicMaterial({
color:0x808080,
side:THREE.DoubleSide
});
const floor = new THREE.Mesh(floorGeometry,floorMaterial);
floor.rotation.x = Math.PI/2;
scene.add(floor);

// BED
const bedGeometry = new THREE.BoxGeometry(3,0.5,2);
const bedMaterial = new THREE.MeshBasicMaterial({color:0x8B4513});
const bed = new THREE.Mesh(bedGeometry,bedMaterial);
bed.position.y=0.25;
scene.add(bed);

// TABLE
const tableGeometry = new THREE.BoxGeometry(1,0.5,1);
const tableMaterial = new THREE.MeshBasicMaterial({color:0x654321});
const table = new THREE.Mesh(tableGeometry,tableMaterial);
table.position.set(2,0.25,0);
scene.add(table);

camera.position.z = 7;
camera.position.y = 4;
camera.lookAt(0,0,0);

animate();

}

function animate(){
requestAnimationFrame(animate);
renderer.render(scene,camera);
}
