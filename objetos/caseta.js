import * as THREE from "../js/three.module.js";

export default function  CasetaNavidad({ x, y, z }) {
   
  // Base de la caseta
  var geoBase = new THREE.BoxGeometry(6, 2.5, 3);
  var materialBase = new THREE.MeshLambertMaterial({ color: 0xb22222 }); 
  var meshBase = new THREE.Mesh(geoBase, materialBase);
  meshBase.position.set(0, 0, 0);
 
  // Techo nevado
  var geoTecho = new THREE.ConeGeometry(4.5, 2.5, 4);
  var materialTecho = new THREE.MeshLambertMaterial({ color: 0xffffff });
  var meshTecho = new THREE.Mesh(geoTecho, materialTecho);
  meshTecho.rotation.y = 0.8;
  meshTecho.position.set(0, 2.3, 0);
 
  // Ventana izquierda
  var geoVentana1 = new THREE.BoxGeometry(1, 1, 0.1);
  var materialVentana = new THREE.MeshLambertMaterial({ color: 0xfff8dc });
  var meshVentana1 = new THREE.Mesh(geoVentana1, materialVentana);
  meshVentana1.position.set(-2, 0.3, 1.55);
 
  // Ventana derecha
  var geoVentana2 = new THREE.BoxGeometry(1, 1, 0.1);
  var meshVentana2 = new THREE.Mesh(geoVentana2, materialVentana);
  meshVentana2.position.set(2, 0.3, 1.55);
 
  // Puerta central
  var geoPuerta = new THREE.BoxGeometry(1.2, 1.8, 0.15);
  var materialPuerta = new THREE.MeshLambertMaterial({ color: 0x8b4513 });
  var meshPuerta = new THREE.Mesh(geoPuerta, materialPuerta);
  meshPuerta.position.set(0, -0.3, 1.55);
 
  // Letrero de estación
  var geoLetrero = new THREE.BoxGeometry(4, 0.6, 0.1);
  var materialLetrero = new THREE.MeshLambertMaterial({ color: 0x006400 }); // verde pino
  var meshLetrero = new THREE.Mesh(geoLetrero, materialLetrero);
  meshLetrero.position.set(0, 2.5, 1.55);
 
  // Poste izquierdo del letrero
  var geoPoste1 = new THREE.CylinderGeometry(0.1, 0.1, 0.8, 16);
  var materialPoste = new THREE.MeshLambertMaterial({ color: 0x8b4513 });
  var meshPoste1 = new THREE.Mesh(geoPoste1, materialPoste);
  meshPoste1.position.set(-1.9, 2.1, 1.55);
 
  // Poste derecho del letrero
  var meshPoste2 = new THREE.Mesh(geoPoste1, materialPoste);
  meshPoste2.position.set(1.9, 2.1, 1.55);
 
  // Chimenea
  var geoChimenea = new THREE.BoxGeometry(0.6, 1.2, 0.6);
  var materialChimenea = new THREE.MeshLambertMaterial({ color: 0x8b0000 });
  var meshChimenea = new THREE.Mesh(geoChimenea, materialChimenea);
  meshChimenea.position.set(-1.5, 3, -1);
 
  // Humo navideño
  var geoHumo = new THREE.SphereGeometry(0.4, 16, 16);
  var materialHumo = new THREE.MeshLambertMaterial({ color: 0xaaaaaa });
  var meshHumo = new THREE.Mesh(geoHumo, materialHumo);
  meshHumo.position.set(-1.5, 4, -1);
 
  // Grupo
  var casetaGroup = new THREE.Group();
  casetaGroup.add(meshBase);
  casetaGroup.add(meshTecho);
  casetaGroup.add(meshVentana1);
  casetaGroup.add(meshVentana2);
  casetaGroup.add(meshPuerta);
  casetaGroup.add(meshLetrero);
  casetaGroup.add(meshPoste1);
  casetaGroup.add(meshPoste2);
  casetaGroup.add(meshChimenea);
  casetaGroup.add(meshHumo);
  casetaGroup.position.set(x, y, z);
 
  return casetaGroup;
}
