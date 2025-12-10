import * as THREE from "../js/three.module.js";

export default function CaminoNavideno({ x, y, z }) {
    

    var caminoGroup = new THREE.Group();



    // Función para hacer un solo bastón
    function CrearBaston() {
        var matBlanco = new THREE.MeshLambertMaterial({ color: 0xffffff });
        var matRojo = new THREE.MeshLambertMaterial({ color: 0xff0000 });

        // Palo recto
        var geoPalo = new THREE.CylinderGeometry(0.15, 0.15, 3.5, 16);
        var meshPalo = new THREE.Mesh(geoPalo, matBlanco);
        meshPalo.position.set(0, 1.75, 0);

        // Curva de arriba
        var geoCurva = new THREE.TorusGeometry(0.4, 0.15, 8, 20, 3.1416);
        var meshCurva = new THREE.Mesh(geoCurva, matBlanco);
        meshCurva.position.set(-0.4, 3.5, 0);

        // Anillos rojos decorativos
        var geoAnillo = new THREE.TorusGeometry(0.16, 0.02, 4, 16);
        
        var anillo1 = new THREE.Mesh(geoAnillo, matRojo);
        anillo1.rotation.x = 1.57;
        anillo1.position.set(0, 0.5, 0);

        var anillo2 = new THREE.Mesh(geoAnillo, matRojo);
        anillo2.rotation.x = 1.57;
        anillo2.position.set(0, 1.5, 0);

        var anillo3 = new THREE.Mesh(geoAnillo, matRojo);
        anillo3.rotation.x = 1.57;
        anillo3.position.set(0, 2.5, 0);

        var grupo = new THREE.Group();
        grupo.add(meshPalo);
        grupo.add(meshCurva);
        grupo.add(anillo1);
        grupo.add(anillo2);
        grupo.add(anillo3);

        return grupo;
    }

    // Función para hacer la luz de suelo (palito y bolita)
    function CrearLuzSuelo() {
        var geoPoste = new THREE.CylinderGeometry(0.05, 0.05, 1.2, 8);
        var matPoste = new THREE.MeshLambertMaterial({ color: 0x222222 });
        var meshPoste = new THREE.Mesh(geoPoste, matPoste);
        meshPoste.position.set(0, 0.6, 0);

        var geoBola = new THREE.SphereGeometry(0.2, 16, 16);
        var matBola = new THREE.MeshBasicMaterial({ color: 0xffffff });
        var meshBola = new THREE.Mesh(geoBola, matBola);
        meshBola.position.set(0, 1.2, 0);

        var grupo = new THREE.Group();
        grupo.add(meshPoste);
        grupo.add(meshBola);
        return grupo;
    }

    // Función para Arcos con MOÑO (Inicio y Fin)
    function CrearArcoMoño() {
        var grupo = new THREE.Group();

        // Estructura Dorada
        var geoTubo = new THREE.TorusGeometry(4, 0.15, 16, 50, 3.1416);
        var matDorado = new THREE.MeshPhongMaterial({ color: 0xFFD700, shininess: 80 });
        var arco = new THREE.Mesh(geoTubo, matDorado);
        grupo.add(arco);

        // Bombillas
        var geoFoco = new THREE.SphereGeometry(0.15, 8, 8);
        var matRojo = new THREE.MeshBasicMaterial({ color: 0xff0000 });
        var matDoradoLuz = new THREE.MeshBasicMaterial({ color: 0xffd700 });

        var f1 = new THREE.Mesh(geoFoco, matRojo); f1.position.set(0, 4, 0); grupo.add(f1);
        var f2 = new THREE.Mesh(geoFoco, matDoradoLuz); f2.position.set(-2.8, 2.8, 0); grupo.add(f2);
        var f3 = new THREE.Mesh(geoFoco, matDoradoLuz); f3.position.set(2.8, 2.8, 0); grupo.add(f3);

        // Moño Rojo
        var matMoño = new THREE.MeshLambertMaterial({ color: 0xff0000 });
        var centro = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.6), matMoño);
        centro.position.set(0, 4.2, 0);
        grupo.add(centro);

        var lazoGeo = new THREE.TorusGeometry(0.6, 0.2, 8, 20);
        var lazoI = new THREE.Mesh(lazoGeo, matMoño); lazoI.position.set(-0.7, 4.2, 0); grupo.add(lazoI);
        var lazoD = new THREE.Mesh(lazoGeo, matMoño); lazoD.position.set(0.7, 4.2, 0); grupo.add(lazoD);

        // Luces de suelo
        var luz1 = CrearLuzSuelo(); luz1.position.set(-3.5, 0, 0); grupo.add(luz1);
        var luz2 = CrearLuzSuelo(); luz2.position.set(3.5, 0, 0); grupo.add(luz2);

        return grupo;
    }

    // Función para Arcos con CAMPANAS (Intermedios)
    function CrearArcoCampanas() {
        var grupo = new THREE.Group();

        // Estructura
        var geoTubo = new THREE.TorusGeometry(4, 0.15, 16, 50, 3.1416);
        var matDorado = new THREE.MeshPhongMaterial({ color: 0xFFD700, shininess: 80 });
        var arco = new THREE.Mesh(geoTubo, matDorado);
        grupo.add(arco);

        // Bombillas
        var geoFoco = new THREE.SphereGeometry(0.15, 8, 8);
        var matRojo = new THREE.MeshBasicMaterial({ color: 0xff0000 });

        var f1 = new THREE.Mesh(geoFoco, matRojo); f1.position.set(0, 4, 0); grupo.add(f1);
        var f2 = new THREE.Mesh(geoFoco, matRojo); f2.position.set(-2.8, 2.8, 0); grupo.add(f2);
        var f3 = new THREE.Mesh(geoFoco, matRojo); f3.position.set(2.8, 2.8, 0); grupo.add(f3);

        // Campanas
        var geoCamp = new THREE.CylinderGeometry(0.1, 0.35, 0.6, 16);
        
        var c1 = new THREE.Mesh(geoCamp, matDorado);
        c1.position.set(-0.6, 3.6, 0); c1.rotation.z = 0.3; grupo.add(c1);

        var c2 = new THREE.Mesh(geoCamp, matDorado);
        c2.position.set(0.6, 3.6, 0); c2.rotation.z = -0.3; grupo.add(c2);

        // Luces de suelo
        var luz1 = CrearLuzSuelo(); luz1.position.set(-3.5, 0, 0); grupo.add(luz1);
        var luz2 = CrearLuzSuelo(); luz2.position.set(3.5, 0, 0); grupo.add(luz2);

        return grupo;
    }

    // Función Nieve
    function CrearNieve() {
        var grupo = new THREE.Group();
        var geo = new THREE.SphereGeometry(0.15, 8, 8);
        var mat = new THREE.MeshBasicMaterial({ color: 0xffffff });

        var n1 = new THREE.Mesh(geo, mat); n1.position.set(0, 5, 0); grupo.add(n1);
        var n2 = new THREE.Mesh(geo, mat); n2.position.set(3, 4, 2); grupo.add(n2);
        var n3 = new THREE.Mesh(geo, mat); n3.position.set(-2, 6, -3); grupo.add(n3);
        var n4 = new THREE.Mesh(geo, mat); n4.position.set(5, 3, -5); grupo.add(n4);
        var n5 = new THREE.Mesh(geo, mat); n5.position.set(-4, 5, 5); grupo.add(n5);

        return grupo;
    }


    // --- BASTONES DE ENTRADA ---
    // Izquierda
    var bastonI1 = CrearBaston();
    bastonI1.position.set(-5, 0, 20);
    bastonI1.rotation.z = -0.5; 
    caminoGroup.add(bastonI1);

    var bastonI2 = CrearBaston();
    bastonI2.position.set(-6.2, 0, 20);
    bastonI2.rotation.z = 0.5;
    caminoGroup.add(bastonI2);

    // Derecha
    var bastonD1 = CrearBaston();
    bastonD1.position.set(5, 0, 20);
    bastonD1.rotation.z = 0.5;
    caminoGroup.add(bastonD1);

    var bastonD2 = CrearBaston();
    bastonD2.position.set(6.2, 0, 20);
    bastonD2.rotation.z = -0.5;
    caminoGroup.add(bastonD2);

    // --- ARCOS ---
    
    // Arco 1 (Entrada - MOÑO)
    var arco1 = CrearArcoMoño();
    arco1.position.set(0, 0, 20);
    caminoGroup.add(arco1);

    // Arco 2 (Intermedio - CAMPANAS)
    var arco2 = CrearArcoCampanas();
    arco2.position.set(0, 0, 12);
    caminoGroup.add(arco2);

    // Arco 3 (Intermedio - CAMPANAS)
    var arco3 = CrearArcoCampanas();
    arco3.position.set(0, 0, 4);
    caminoGroup.add(arco3);

    // Arco 4 (Intermedio - CAMPANAS)
    var arco4 = CrearArcoCampanas();
    arco4.position.set(0, 0, -4);
    caminoGroup.add(arco4);

    // Arco 5 (Intermedio - CAMPANAS)
    var arco5 = CrearArcoCampanas();
    arco5.position.set(0, 0, -12);
    caminoGroup.add(arco5);

    // Arco 6 (Salida - MOÑO)
    var arco6 = CrearArcoMoño();
    arco6.position.set(0, 0, -20);
    caminoGroup.add(arco6);

    // --- NIEVE ---
    var nieve1 = CrearNieve();
    nieve1.position.set(0, 0, 15);
    caminoGroup.add(nieve1);

    var nieve2 = CrearNieve();
    nieve2.position.set(-5, 2, 5);
    caminoGroup.add(nieve2);

    var nieve3 = CrearNieve();
    nieve3.position.set(5, 1, -5);
    caminoGroup.add(nieve3);


    // Posicionar todo el grupo donde pidas
    caminoGroup.position.set(x, y, z);

    return caminoGroup;
}