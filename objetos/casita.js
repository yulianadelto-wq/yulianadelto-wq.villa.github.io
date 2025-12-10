import * as THREE from "three";

export default function CasaNavidad({ x, y, z }) {
    
    var casaGroup = new THREE.Group();


    var matPared = new THREE.MeshLambertMaterial({ color: 0xcc5555 }); 
    var matTecho = new THREE.MeshLambertMaterial({ color: 0xffffff }); 
    var matMadera = new THREE.MeshLambertMaterial({ color: 0x5c4033 }); 
    var matVentana = new THREE.MeshBasicMaterial({ color: 0xffffaa }); 
    var matPiedra = new THREE.MeshLambertMaterial({ color: 0x777777 }); 
    var matVerde = new THREE.MeshLambertMaterial({ color: 0x008800 }); 
    var matRojo = new THREE.MeshLambertMaterial({ color: 0xff0000 }); 
    var matVerdeLuz = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
    var matRojoLuz = new THREE.MeshBasicMaterial({ color: 0xff0000 });  



 
    function CrearVentana(xPos, yPos, zPos, rotacionY) {
        var ventanaGroup = new THREE.Group();

        // Vidrio 
        var geoVidrio = new THREE.BoxGeometry(1.5, 1.5, 0.1);
        var vidrio = new THREE.Mesh(geoVidrio, matVentana);
        ventanaGroup.add(vidrio);

        // Marco 
        var geoMarcoV = new THREE.BoxGeometry(0.1, 1.5, 0.15);
        var marcoV = new THREE.Mesh(geoMarcoV, matMadera);
        ventanaGroup.add(marcoV);

        var geoMarcoH = new THREE.BoxGeometry(1.5, 0.1, 0.15);
        var marcoH = new THREE.Mesh(geoMarcoH, matMadera);
        ventanaGroup.add(marcoH);

        // Corona Navideña 
        var geoCorona = new THREE.TorusGeometry(0.4, 0.15, 8, 16);
        var corona = new THREE.Mesh(geoCorona, matVerde);
        corona.position.set(0, -0.9, 0.1); 
        ventanaGroup.add(corona);

        // Moño rojo en la corona
        var geoMono = new THREE.SphereGeometry(0.15, 8, 8);
        var mono = new THREE.Mesh(geoMono, matRojo);
        mono.position.set(0, -0.7, 0.2);
        ventanaGroup.add(mono);

        ventanaGroup.position.set(xPos, yPos, zPos);
        ventanaGroup.rotation.y = rotacionY;
        return ventanaGroup;
    }

  
    function CrearLuzTecho(xPos, yPos, zPos, colorMat) {
        var geoFoco = new THREE.SphereGeometry(0.15, 8, 8);
        var foco = new THREE.Mesh(geoFoco, colorMat);
        foco.position.set(xPos, yPos, zPos);
        return foco;
    }


    
    // Base de piedra
    var geoBase = new THREE.BoxGeometry(10.5, 1, 8.5);
    var base = new THREE.Mesh(geoBase, matPiedra);
    base.position.set(0, 0.5, 0);
    casaGroup.add(base);

    // Paredes 
    var geoPared = new THREE.BoxGeometry(10, 5, 8);
    var pared = new THREE.Mesh(geoPared, matPared);
    pared.position.set(0, 3.5, 0); 
    casaGroup.add(pared);

    // Techo 
    var geoTecho = new THREE.CylinderGeometry(0, 7.5, 12, 4); 
  
    var geoTechoPrisma = new THREE.CylinderGeometry(5.5, 5.5, 12, 3); 
    var techo = new THREE.Mesh(geoTechoPrisma, matTecho);
    techo.rotation.z = 1.57; 
    techo.rotation.y = -1.57;
    techo.scale.set(1, 0.5, 1); 
    techo.position.set(0, 7.5, 0);
    casaGroup.add(techo);

    // Chimenea
    var geoChim = new THREE.BoxGeometry(1.5, 3, 1.5);
    var chimenea = new THREE.Mesh(geoChim, matPiedra);
    chimenea.position.set(3, 8, -2);
    casaGroup.add(chimenea);

    // Nieve en la chimenea
    var geoNieveChim = new THREE.BoxGeometry(1.7, 0.3, 1.7);
    var nieveChim = new THREE.Mesh(geoNieveChim, matTecho);
    nieveChim.position.set(3, 9.5, -2);
    casaGroup.add(nieveChim);



    // Marco puerta
    var geoMarcoP = new THREE.BoxGeometry(2.5, 4, 0.3);
    var marcoP = new THREE.Mesh(geoMarcoP, matMadera);
    marcoP.position.set(0, 2.5, 4.1); // Al frente
    casaGroup.add(marcoP);

    // Puerta
    var geoPuerta = new THREE.BoxGeometry(2, 3.5, 0.2);
    var puerta = new THREE.Mesh(geoPuerta, matMadera); 
    puerta.position.set(0, 2.25, 4.2);
    casaGroup.add(puerta);

    // Corona en la puerta
    var geoCoronaP = new THREE.TorusGeometry(0.6, 0.2, 8, 16);
    var coronaP = new THREE.Mesh(geoCoronaP, matVerde);
    coronaP.position.set(0, 3, 4.3);
    casaGroup.add(coronaP);
    
    // Moño puerta
    var monoP = new THREE.Mesh(new THREE.SphereGeometry(0.2), matRojo);
    monoP.position.set(0, 3.5, 4.4);
    casaGroup.add(monoP);



    // Frente Izquierda
    var v1 = CrearVentana(-3, 3.5, 4.05, 0);
    casaGroup.add(v1);

    // Frente Derecha
    var v2 = CrearVentana(3, 3.5, 4.05, 0);
    casaGroup.add(v2);

    // Lado Izquierdo
    var v3 = CrearVentana(-5.05, 3.5, 0, -1.57); 
    casaGroup.add(v3);

    // Lado Derecho
    var v4 = CrearVentana(5.05, 3.5, 0, 1.57);
    casaGroup.add(v4);

    // Atrás
    var v5 = CrearVentana(0, 3.5, -4.05, 3.14);
    casaGroup.add(v5);




    // Izquierda
    var l1 = CrearLuzTecho(-5, 6, 4, matRojoLuz); casaGroup.add(l1);
    var l2 = CrearLuzTecho(-4, 6.5, 4, matVerdeLuz); casaGroup.add(l2);
    var l3 = CrearLuzTecho(-3, 7, 4, matRojoLuz); casaGroup.add(l3);
    var l4 = CrearLuzTecho(-2, 7.5, 4, matVerdeLuz); casaGroup.add(l4);
    var l5 = CrearLuzTecho(-1, 8, 4, matRojoLuz); casaGroup.add(l5);

    // Pico
    var lCenter = CrearLuzTecho(0, 8.5, 4, matVerdeLuz); casaGroup.add(lCenter);

    // Derecha
    var l6 = CrearLuzTecho(1, 8, 4, matRojoLuz); casaGroup.add(l6);
    var l7 = CrearLuzTecho(2, 7.5, 4, matVerdeLuz); casaGroup.add(l7);
    var l8 = CrearLuzTecho(3, 7, 4, matRojoLuz); casaGroup.add(l8);
    var l9 = CrearLuzTecho(4, 6.5, 4, matVerdeLuz); casaGroup.add(l9);
    var l10 = CrearLuzTecho(5, 6, 4, matRojoLuz); casaGroup.add(l10);

    var geoMonticulo = new THREE.SphereGeometry(1, 16, 8, 0, 6.28, 0, 1.57); 
    
    var mont1 = new THREE.Mesh(geoMonticulo, matTecho);
    mont1.scale.set(1.5, 0.5, 1.5);
    mont1.position.set(-4, 0, 5);
    casaGroup.add(mont1);

    var mont2 = new THREE.Mesh(geoMonticulo, matTecho);
    mont2.scale.set(1.2, 0.4, 1.2);
    mont2.position.set(4, 0, 5);
    casaGroup.add(mont2);


    // Posición final del grupo
    casaGroup.position.set(x, y, z);

    return casaGroup;
}