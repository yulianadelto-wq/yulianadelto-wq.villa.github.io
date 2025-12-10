import * as THREE from "three";

export default function Carrusel({ x, y, z }) {
    
    var carruselGroup = new THREE.Group();



    // Función para hacer un Caballito sencillo
    function CrearCaballo(colorCuerpo, colorCrina) {
        var caballo = new THREE.Group();
        var matCuerpo = new THREE.MeshLambertMaterial({ color: colorCuerpo });
        var matPelo = new THREE.MeshLambertMaterial({ color: colorCrina });
        var matPalo = new THREE.MeshLambertMaterial({ color: 0xFFD700 }); // Dorado

        // El poste dorado que atraviesa al caballo
        var geoPoste = new THREE.CylinderGeometry(0.05, 0.05, 3, 8);
        var poste = new THREE.Mesh(geoPoste, matPalo);
        poste.position.y = 1.5;
        caballo.add(poste);

        // Cuerpo (Cilindro acostado)
        var geoCuerpo = new THREE.CylinderGeometry(0.3, 0.3, 1.2, 16);
        var cuerpo = new THREE.Mesh(geoCuerpo, matCuerpo);
        cuerpo.rotation.z = 1.57; 
        cuerpo.position.y = 1.2;
        caballo.add(cuerpo);

        // Cuello (Cilindro inclinado)
        var geoCuello = new THREE.CylinderGeometry(0.15, 0.25, 0.6, 16);
        var cuello = new THREE.Mesh(geoCuello, matCuerpo);
        cuello.position.set(-0.4, 1.6, 0);
        cuello.rotation.z = 0.5; 
        caballo.add(cuello);

        // Cabeza (Caja o esfera)
        var geoCabeza = new THREE.BoxGeometry(0.3, 0.3, 0.5); 
        var cabeza = new THREE.Mesh(geoCabeza, matCuerpo);
        cabeza.position.set(-0.6, 1.9, 0);
        caballo.add(cabeza);

        // Crina/Pelo (Caja delgada arriba)
        var geoCrina = new THREE.BoxGeometry(0.1, 0.6, 0.05);
        var crina = new THREE.Mesh(geoCrina, matPelo);
        crina.position.set(-0.3, 1.7, 0);
        crina.rotation.z = 0.5;
        caballo.add(crina);

        // Cola (Cilindro pequeño atrás)
        var geoCola = new THREE.CylinderGeometry(0.05, 0.1, 0.5, 8);
        var cola = new THREE.Mesh(geoCola, matPelo);
        cola.position.set(0.6, 1.1, 0);
        cola.rotation.z = -0.5;
        caballo.add(cola);

        return caballo;
    }

    
    // Materiales
    var matPlataforma = new THREE.MeshLambertMaterial({ color: 0xaa0000 }); 
    var matPiso = new THREE.MeshLambertMaterial({ color: 0xffffff });       
    var matTecho = new THREE.MeshLambertMaterial({ color: 0xaa0000 });    
    var matCentro = new THREE.MeshLambertMaterial({ color: 0xFFD700 });    
    // --- BASE ---
    // Un cilindro grande y bajito
    var geoBase = new THREE.CylinderGeometry(4.5, 4.5, 0.5, 32);
    var base = new THREE.Mesh(geoBase, matPlataforma);
    base.position.y = 0.25;
    carruselGroup.add(base);

    // Piso decorativo (un poco más chico encima)
    var geoPiso = new THREE.CylinderGeometry(4, 4, 0.1, 32);
    var piso = new THREE.Mesh(geoPiso, matPiso);
    piso.position.y = 0.55;
    carruselGroup.add(piso);

    // --- COLUMNA CENTRAL ---
    var geoCentro = new THREE.CylinderGeometry(1.2, 1.2, 4, 16);
    var centro = new THREE.Mesh(geoCentro, matCentro);
    centro.position.y = 2.5; // Mitad de altura
    carruselGroup.add(centro);

    // Decoración espiral en el centro (Torus simples)
    var geoAro = new THREE.TorusGeometry(1.25, 0.1, 16, 32);
    var aro1 = new THREE.Mesh(geoAro, matPlataforma);
    aro1.rotation.x = 1.57; aro1.position.y = 1.5; carruselGroup.add(aro1);

    var aro2 = new THREE.Mesh(geoAro, matPlataforma);
    aro2.rotation.x = 1.57; aro2.position.y = 3.5; carruselGroup.add(aro2);


    // --- TECHO ---
    // Cono grande
    var geoTecho = new THREE.ConeGeometry(5, 2.5, 32);
    var techo = new THREE.Mesh(geoTecho, matTecho);
    techo.position.y = 5.5; // Arriba del poste
    carruselGroup.add(techo);

    // Bolita dorada en la punta
    var geoBola = new THREE.SphereGeometry(0.4, 16, 16);
    var bola = new THREE.Mesh(geoBola, matCentro);
    bola.position.y = 6.8;
    carruselGroup.add(bola);




    // Caballo 1 
    var c1 = CrearCaballo(0xff0000, 0x000000);
    c1.position.set(0, 0.6, 3);
   
    carruselGroup.add(c1);

    // Caballo 2 (Atrás - Azul)
    var c2 = CrearCaballo(0x0000ff, 0xffffff);
    c2.position.set(0, 0.6, -3); 
    c2.rotation.y = 3.1416; 
    carruselGroup.add(c2);

    // Caballo 3 (Derecha - Verde)
    var c3 = CrearCaballo(0x008000, 0x000000);
    c3.position.set(3, 0.6, 0); 
    c3.rotation.y = -1.57; 
    carruselGroup.add(c3);

    // Caballo 4 (Izquierda - Amarillo)
    var c4 = CrearCaballo(0xffff00, 0xaa0000);
    c4.position.set(-3, 0.6, 0); 
    c4.rotation.y = 1.57; 
    carruselGroup.add(c4);


    carruselGroup.userData = { esCarrusel: true };

    // Posición final
    carruselGroup.position.set(x, y, z);

    return carruselGroup;
}