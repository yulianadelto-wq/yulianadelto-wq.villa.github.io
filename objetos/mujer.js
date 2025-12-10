import * as THREE from "../js/three.module.js";

export default function PersonaVestidoDetallada({ x, y, z }) {


    // ===== CABEZA =====
    var geoCabeza = new THREE.SphereGeometry(0.55, 24, 24);
    var matPiel = new THREE.MeshLambertMaterial({ color: 0xffe0bd });
    var cabeza = new THREE.Mesh(geoCabeza, matPiel);
    cabeza.position.set(0, 3, 0);

    // ===== CABELLO =====
    // parte superior
    var geoPeloArriba = new THREE.SphereGeometry(0.6, 24, 24, 0, Math.PI * 2, 0, Math.PI / 2);
    var matPelo = new THREE.MeshLambertMaterial({ color: 0x2d2b2b });
    var peloArriba = new THREE.Mesh(geoPeloArriba, matPelo);
    peloArriba.position.set(0, 3.1, 0);

    // caída del cabello atrás
    var geoPeloAbajo = new THREE.CylinderGeometry(0.4, 0.35, 1, 20);
    var peloAbajo = new THREE.Mesh(geoPeloAbajo, matPelo);
    peloAbajo.position.set(0, 2.2, -0.25);

    // ===== TORSO =====
    var geoTorso = new THREE.BoxGeometry(1.1, 1, 0.6);
    var matTorso = new THREE.MeshLambertMaterial({ color: 0xff8a80 });
    var torso = new THREE.Mesh(geoTorso, matTorso);
    torso.position.set(0, 1.8, 0);

    // ===== BRAZOS =====
    var geoBrazo = new THREE.CylinderGeometry(0.18, 0.18, 1.4, 16);
    var matBrazo = new THREE.MeshLambertMaterial({ color: 0xffe0bd });

    var brazoIzq = new THREE.Mesh(geoBrazo, matBrazo);
    brazoIzq.position.set(-0.7, 1.6, 0);
   

    var brazoDer = new THREE.Mesh(geoBrazo, matBrazo);
    brazoDer.position.set(0.8, 2.1, 0);
    brazoDer.rotation.z = -0.39;

    // ===== MANOS =====
    var geoMano = new THREE.SphereGeometry(0.22, 16, 16);

    var manoIzq = new THREE.Mesh(geoMano, matPiel);
    manoIzq.position.set(-0.7, 1, 0);

    var manoDer = new THREE.Mesh(geoMano, matPiel);
    manoDer.position.set(1.1, 2.8, 0);

    // ===== VESTIDO =====
    var geoVestido = new THREE.ConeGeometry(1.4, 2.2, 28);
    var matVestido = new THREE.MeshLambertMaterial({ color: 0xffb3c6 });
    var vestido = new THREE.Mesh(geoVestido, matVestido);
    vestido.position.set(0, 0.7, 0);

    // ===== PIERNAS =====
    var geoPierna = new THREE.CylinderGeometry(0.22, 0.22, 1.2, 12);
    var matPierna = new THREE.MeshLambertMaterial({ color: 0xffe0bd });

    var piernaIzq = new THREE.Mesh(geoPierna, matPierna);
    piernaIzq.position.set(-0.4, -0.1, 0);

    var piernaDer = new THREE.Mesh(geoPierna, matPierna);
    piernaDer.position.set(0.4, -0.1, 0);

    // ===== PATINES (opcionales) =====
    var geoPatin = new THREE.BoxGeometry(0.8, 0.25, 1.1);
    var matPatin = new THREE.MeshLambertMaterial({ color: 0x444444 });

    var patinIzq = new THREE.Mesh(geoPatin, matPatin);
    patinIzq.position.set(-0.4, -0.8, 0);

    var patinDer = new THREE.Mesh(geoPatin, matPatin);
    patinDer.position.set(0.4, -0.8, 0);

    // ===== GRUPO =====
    var group = new THREE.Group();
    group.add(cabeza);
    group.add(peloArriba);
    group.add(peloAbajo);
    group.add(torso);
    group.add(brazoIzq);
    group.add(brazoDer);
    group.add(manoIzq);
    group.add(manoDer);
    group.add(vestido);
    group.add(piernaIzq);
    group.add(piernaDer);
    group.add(patinIzq);
    group.add(patinDer);

    group.position.set(x, y, z);

    return group;
}