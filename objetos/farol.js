import * as THREE from "../js/three.module.js";

export default function farol({ x, y, z }) {


    var grupoFarol = new THREE.Group();

    // 
    var materialMetal = new THREE.MeshLambertMaterial({ color: 0x2b2b2b }); // metal oscuro
    var materialCristal = new THREE.MeshLambertMaterial({ 
        color: 0xffe4b5, 
        transparent: true, 
        opacity: 0.6 
    });
    var materialNieve = new THREE.MeshLambertMaterial({ color: 0xffffff });

    //  Poste del farol
    var geoPoste = new THREE.CylinderGeometry(0.5, 0.7, 15, 16);
    var poste = new THREE.Mesh(geoPoste, materialMetal);
    poste.position.set(0, 7.5, 0);
    grupoFarol.add(poste);

    // Base inferior
    var geoBase = new THREE.CylinderGeometry(1.5, 2, 1.5, 16);
    var base = new THREE.Mesh(geoBase, materialMetal);
    base.position.set(0, 0.7, 0);
    grupoFarol.add(base);

    // Cabeza del farol (caja)
    var geoCabeza = new THREE.BoxGeometry(5, 6, 5);
    var cabeza = new THREE.Mesh(geoCabeza, materialMetal);
    cabeza.position.set(0, 15, 0);
    grupoFarol.add(cabeza);

    // Cristales
    var geoCristal = new THREE.BoxGeometry(4, 5, 0.2);

    var cristalFrente = new THREE.Mesh(geoCristal, materialCristal);
    cristalFrente.position.set(0, 15, 2.4);

    var cristalAtras = cristalFrente.clone();
    cristalAtras.position.set(0, 15, -2.4);

    var cristalDerecha = new THREE.Mesh(geoCristal, materialCristal);
    cristalDerecha.rotation.y = 1.57;
    cristalDerecha.position.set(2.4, 15, 0);

    var cristalIzquierda = cristalDerecha.clone();
    cristalIzquierda.position.set(-2.4, 15, 0);

    grupoFarol.add(cristalFrente, cristalAtras, cristalDerecha, cristalIzquierda);

    // Nieve arriba
    var geoNieve = new THREE.SphereGeometry(2.8, 16, 16);
    var nieve = new THREE.Mesh(geoNieve, materialNieve);
    nieve.scale.y = 0.3;
    nieve.position.set(0, 18, 0);
    grupoFarol.add(nieve);

    // LUZ CÁLIDA INTERIOR
    var luzCalida = new THREE.PointLight(0xffd27f, 1.5, 50);
    luzCalida.position.set(0, 15, 0);
    grupoFarol.add(luzCalida);

    //  Posición final del grupo
    grupoFarol.position.set(x, y, z);

    return grupoFarol;
}
