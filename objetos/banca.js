import * as THREE from "three";

export default function BancasMadera({ x, y, z }) {
    
    var bancasGroup = new THREE.Group();

    function CrearBanca(xPos, zPos, rotacionY) {
        var banca = new THREE.Group();
        
        // Materiales
        var matMaderaOscura = new THREE.MeshLambertMaterial({ color: 0x5c4033 }); 
        var matMaderaClara = new THREE.MeshLambertMaterial({ color: 0x8B5A2B });  
        var matNieve = new THREE.MeshLambertMaterial({ color: 0xffffff });       

        // --- PATAS (Soportes laterales) ---
        var geoPata = new THREE.BoxGeometry(0.2, 1.5, 1.5); 
        
        // Pata Izquierda
        var pataI = new THREE.Mesh(geoPata, matMaderaOscura);
        pataI.position.set(-1.2, 0.4, 0);
        banca.add(pataI);

        // Pata Derecha
        var pataD = new THREE.Mesh(geoPata, matMaderaOscura);
        pataD.position.set(1.2, 0.4, 0);
        banca.add(pataD);


        // --- ASIENTO (
        var geoTablon = new THREE.BoxGeometry(2.8, 0.15, 0.4);
        
        // Tablón asiento 1 (Frente)
        var asiento1 = new THREE.Mesh(geoTablon, matMaderaClara);
        asiento1.position.set(0, 0.8, 0.4);
        banca.add(asiento1);

        // Tablón asiento 2 (Atrás)
        var asiento2 = new THREE.Mesh(geoTablon, matMaderaClara);
        asiento2.position.set(0, 0.8, -0.1);
        banca.add(asiento2);


        // --- RESPALDO (Soportes y Tablones) ---
        
        // Soportes verticales del respaldo
        var geoSoporte = new THREE.BoxGeometry(0.15, 1.5, 0.15);
        
        var soporteI = new THREE.Mesh(geoSoporte, matMaderaOscura);
        soporteI.position.set(-1.2, 1.5, -0.6);
        soporteI.rotation.x = -0.2; 
        banca.add(soporteI);

        var soporteD = new THREE.Mesh(geoSoporte, matMaderaOscura);
        soporteD.position.set(1.2, 1.5, -0.6);
        soporteD.rotation.x = -0.2;
        banca.add(soporteD);

        // Tablón respaldo superior
        var respaldo1 = new THREE.Mesh(geoTablon, matMaderaClara);
        respaldo1.position.set(0, 1.9, -0.7);
        respaldo1.rotation.x = -0.2;
        banca.add(respaldo1);

        // Tablón respaldo inferior
        var respaldo2 = new THREE.Mesh(geoTablon, matMaderaClara);
        respaldo2.position.set(0, 1.4, -0.6);
        respaldo2.rotation.x = -0.2;
        banca.add(respaldo2);


        // --- NIEVE DECORATIVA (Encima del respaldo) ---
        var geoNieve = new THREE.BoxGeometry(2.8, 0.1, 0.4);
        var nieve = new THREE.Mesh(geoNieve, matNieve);
        nieve.position.set(0, 2.0, -0.72); // Justo encima del tablón superior
        nieve.rotation.x = -0.2;
        // Escala un poco irregular para que parezca nieve acumulada
        nieve.scale.set(1.02, 1, 1.1); 
        banca.add(nieve);


        // Posicionar la banca completa
        banca.position.set(xPos, 0, zPos);
        banca.rotation.y = rotacionY;

        return banca;
    }

   
    // Banca 1 (De frente)
    var b1 = CrearBanca(0, 2, 0);
    bancasGroup.add(b1);

    // Banca 2 (A la izquierda, girada)
    var b2 = CrearBanca(-5, 2, 0.8); // Rotada un poco
    bancasGroup.add(b2);

    // Banca 3 (A la derecha, girada)
    var b3 = CrearBanca(5, 2, -0.8);
    bancasGroup.add(b3);

    // Banca 4 (Atrás)
    var b4 = CrearBanca(0, -4, 3.1416); 
    bancasGroup.add(b4);


    // Posición final del grupo de bancas
    bancasGroup.position.set(x, y, z);

    return bancasGroup;
}