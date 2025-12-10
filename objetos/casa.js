import * as THREE from "../js/three.module.js";

export default function CasaNavidad({ x, y, z }) {
  
  // Cuerpo principal de la casa
  var geoCasa = new THREE.BoxGeometry(4, 3, 4);
  var materialCasa = new THREE.MeshLambertMaterial({ color: 0x0F2496});
  var meshCasa = new THREE.Mesh(geoCasa, materialCasa);
  meshCasa.position.set(0, 0, 0);
 
  // Techo blanco (como nieve)
  var geoTecho = new THREE.ConeGeometry(3.5, 2.5, 4);
  var materialTecho = new THREE.MeshLambertMaterial({ color: 0xffffff });
  var meshTecho = new THREE.Mesh(geoTecho, materialTecho);
  meshTecho.rotation.y = 0.8;
  meshTecho.position.set(0, 2.3, 0);
 
  // Puerta marrón
  var geoPuerta = new THREE.BoxGeometry(1, 1.8, 0.2);
  var materialPuerta = new THREE.MeshLambertMaterial({ color: 0x8b4513 });
  var meshPuerta = new THREE.Mesh(geoPuerta, materialPuerta);
  meshPuerta.position.set(0, -0.6, 2.1);
 
  // Ventana amarilla (luz cálida)
  var geoVentana = new THREE.BoxGeometry(1, 1, 0.1);
  var materialVentana = new THREE.MeshLambertMaterial({ color: 0xfff8dc });
  var meshVentana = new THREE.Mesh(geoVentana, materialVentana);
  meshVentana.position.set(-1.5, 0.5, 2.05);
 
  // Chimenea
  var geoChimenea = new THREE.BoxGeometry(0.6, 1.2, 0.6);
  var materialChimenea = new THREE.MeshLambertMaterial({ color: 0x8b0000 });
  var meshChimenea = new THREE.Mesh(geoChimenea, materialChimenea);
  meshChimenea.position.set(1, 3, -1);
 
  // Humo (pequeña esfera gris)
  var geoHumo = new THREE.SphereGeometry(0.4, 16, 16);
  var materialHumo = new THREE.MeshLambertMaterial({ color: 0xaaaaaa });
  var meshHumo = new THREE.Mesh(geoHumo, materialHumo);
  meshHumo.position.set(1, 4, -1);
 
  // Grupo
  var casaGroup = new THREE.Group();
  casaGroup.add(meshCasa);
  casaGroup.add(meshTecho);
  casaGroup.add(meshPuerta);
  casaGroup.add(meshVentana);
  casaGroup.add(meshChimenea);
  casaGroup.add(meshHumo);
  casaGroup.position.set(x, y, z);
 
  return casaGroup;
    }