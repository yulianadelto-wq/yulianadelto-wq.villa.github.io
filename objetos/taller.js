import * as THREE from "three";

export default function TallerJuguetes({ x, y, z }) {
    
    var tallerGroup = new THREE.Group();

  
    // Función para hacer un Duende
    function CrearDuende(xPos, zPos, colorTraje, colorGorro) {
        var duende = new THREE.Group();
        var matPiel = new THREE.MeshLambertMaterial({ color: 0xffccaa }); 
        var matTraje = new THREE.MeshLambertMaterial({ color: colorTraje });
        var matGorro = new THREE.MeshLambertMaterial({ color: colorGorro });
        var matBotas = new THREE.MeshLambertMaterial({ color: 0x333333 }); 

        // Pies
        var geoPie = new THREE.BoxGeometry(0.25, 0.2, 0.4);
        var pieI = new THREE.Mesh(geoPie, matBotas);
        pieI.position.set(-0.2, 0.1, 0);
        duende.add(pieI);

        var pieD = new THREE.Mesh(geoPie, matBotas);
        pieD.position.set(0.2, 0.1, 0);
        duende.add(pieD);

        // Piernas
        var geoPierna = new THREE.CylinderGeometry(0.1, 0.1, 0.6, 8);
        var piernaI = new THREE.Mesh(geoPierna, matTraje);
        piernaI.position.set(-0.2, 0.5, 0);
        duende.add(piernaI);

        var piernaD = new THREE.Mesh(geoPierna, matTraje);
        piernaD.position.set(0.2, 0.5, 0);
        duende.add(piernaD);

        // Cuerpo (Panza)
        var geoCuerpo = new THREE.CylinderGeometry(0.3, 0.35, 0.8, 8);
        var cuerpo = new THREE.Mesh(geoCuerpo, matTraje);
        cuerpo.position.set(0, 1.1, 0);
        duende.add(cuerpo);

        // Cinturón
        var geoCinto = new THREE.CylinderGeometry(0.36, 0.36, 0.1, 8);
        var cinto = new THREE.Mesh(geoCinto, matBotas);
        cinto.position.set(0, 1.0, 0);
        duende.add(cinto);

        // Cabeza
        var geoCabeza = new THREE.SphereGeometry(0.25, 16, 16);
        var cabeza = new THREE.Mesh(geoCabeza, matPiel);
        cabeza.position.set(0, 1.65, 0);
        duende.add(cabeza);

        // Gorro (Cono)
        var geoGorro = new THREE.ConeGeometry(0.26, 0.6, 16);
        var gorro = new THREE.Mesh(geoGorro, matGorro);
        gorro.position.set(0, 2.0, 0);
        // Un poco inclinado hacia atrás para estilo
        gorro.rotation.x = -0.2; 
        duende.add(gorro);

        // Brazos
        var geoBrazo = new THREE.CylinderGeometry(0.08, 0.08, 0.6, 8);
        
        var brazoI = new THREE.Mesh(geoBrazo, matTraje);
        brazoI.position.set(-0.35, 1.3, 0);
        brazoI.rotation.z = 0.5; // Abierto saludando
        duende.add(brazoI);

        var brazoD = new THREE.Mesh(geoBrazo, matTraje);
        brazoD.position.set(0.35, 1.3, 0);
        brazoD.rotation.z = -0.5;
        duende.add(brazoD);

        // Posición final del duende
        duende.position.set(xPos, 0, zPos);
        return duende;
    }

    // Función para hacer un Regalo de decoración
    function CrearRegalo(xPos, zPos, colorCaja, colorLazo) {
        var regalo = new THREE.Group();
        
        var caja = new THREE.Mesh(
            new THREE.BoxGeometry(0.8, 0.8, 0.8),
            new THREE.MeshLambertMaterial({ color: colorCaja })
        );
        caja.position.y = 0.4;
        regalo.add(caja);

        var lazoV = new THREE.Mesh(
            new THREE.BoxGeometry(0.82, 0.82, 0.2),
            new THREE.MeshLambertMaterial({ color: colorLazo })
        );
        lazoV.position.y = 0.4;
        regalo.add(lazoV);

        var lazoH = new THREE.Mesh(
            new THREE.BoxGeometry(0.2, 0.82, 0.82),
            new THREE.MeshLambertMaterial({ color: colorLazo })
        );
        lazoH.position.y = 0.4;
        regalo.add(lazoH);

        regalo.position.set(xPos, 0, zPos);
        return regalo;
    }


    // ==========================================
    // 2. ESTRUCTURA DEL TALLER (La Cabaña)
    // ==========================================
    
    // Materiales
    var matMadera = new THREE.MeshLambertMaterial({ color: 0x8B4513 }); // Marrón madera
    var matMaderaOscura = new THREE.MeshLambertMaterial({ color: 0x5c2e0e }); // Marco puerta
    var matNieve = new THREE.MeshLambertMaterial({ color: 0xffffff });  // Techo nieve
    var matVentana = new THREE.MeshLambertMaterial({ color: 0xFFFF00 }); // Luz amarilla adentro
    var matPiedra = new THREE.MeshLambertMaterial({ color: 0x555555 }); // Chimenea

    // --- PAREDES ---
    // Edificio principal (Caja grande)
    var geoParedes = new THREE.BoxGeometry(8, 5, 6);
    var paredes = new THREE.Mesh(geoParedes, matMadera);
    paredes.position.y = 2.5;
    tallerGroup.add(paredes);

    // --- TECHO ---
    // Prisma triangular (Usamos un Cilindro de 3 lados acostado o Cone de 4 rotado)
    // Usaremos Cone de 4 lados para piramide, pero para techo a dos aguas mejor un Prisma.
    // Truco manual: Cilindro de 3 lados.
    var geoTecho = new THREE.CylinderGeometry(0, 5.5, 10, 3); // RadioTop 0 = punta
    // Pero queremos a dos aguas largo... mejor usamos una caja rotada o un plano.
    // Usemos un "Prisma" hecho con CylinderGeometry(radio, radio, largo, 3 segmentos)
    var geoTechoPrisma = new THREE.CylinderGeometry(4.5, 4.5, 8.5, 3); 
    var techo = new THREE.Mesh(geoTechoPrisma, matNieve);
    techo.rotation.z = 1.57; // Acostado a lo largo
    // Ajuste de rotación para que la base quede plana abajo
    // El cilindro de 3 lados tiene una punta hacia alguna dirección, hay que probar.
    techo.rotation.y = -1.57; // Girar 90 en Y
    techo.position.set(0, 6.5, 0); // Arriba de las paredes
    // Escalamos en Y para que sea más bajito o alto
    techo.scale.set(1, 0.6, 1);
    tallerGroup.add(techo);

    // --- PUERTA ---
    var geoMarco = new THREE.BoxGeometry(2.2, 3.2, 0.2);
    var marco = new THREE.Mesh(geoMarco, matMaderaOscura);
    marco.position.set(0, 1.6, 3.1); // Enfrente, saliendo un poco
    tallerGroup.add(marco);

    var geoPuerta = new THREE.BoxGeometry(1.8, 3, 0.2);
    var puerta = new THREE.Mesh(geoPuerta, matMadera); // Mismo color pared o más oscuro
    puerta.position.set(0, 1.5, 3.15); // Un poquito más afuera
    tallerGroup.add(puerta);

    // Pomo de la puerta
    var geoPomo = new THREE.SphereGeometry(0.1, 8, 8);
    var pomo = new THREE.Mesh(geoPomo, new THREE.MeshLambertMaterial({color: 0xFFD700}));
    pomo.position.set(0.6, 1.5, 3.3);
    tallerGroup.add(pomo);

    // --- VENTANAS ---
    // Ventana Izquierda
    var geoVentana = new THREE.BoxGeometry(1.5, 1.5, 0.1);
    var vent1 = new THREE.Mesh(geoVentana, matVentana);
    vent1.position.set(-2.5, 3, 3.05); // En la pared frontal
    tallerGroup.add(vent1);

    // Marco cruz ventana 1
    var marcoV1a = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.5, 0.15), matMaderaOscura);
    marcoV1a.position.set(-2.5, 3, 3.05);
    tallerGroup.add(marcoV1a);
    var marcoV1b = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.1, 0.15), matMaderaOscura);
    marcoV1b.position.set(-2.5, 3, 3.05);
    tallerGroup.add(marcoV1b);

    // Ventana Derecha
    var vent2 = new THREE.Mesh(geoVentana, matVentana);
    vent2.position.set(2.5, 3, 3.05);
    tallerGroup.add(vent2);

    // Marco cruz ventana 2
    var marcoV2a = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.5, 0.15), matMaderaOscura);
    marcoV2a.position.set(2.5, 3, 3.05);
    tallerGroup.add(marcoV2a);
    var marcoV2b = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.1, 0.15), matMaderaOscura);
    marcoV2b.position.set(2.5, 3, 3.05);
    tallerGroup.add(marcoV2b);

    // --- CHIMENEA ---
    var geoChim = new THREE.BoxGeometry(1, 3, 1);
    var chimenea = new THREE.Mesh(geoChim, matPiedra);
    chimenea.position.set(2.5, 6, -1.5);
    tallerGroup.add(chimenea);

    // Humo chimenea (Bolitas)
    var geoHumo = new THREE.SphereGeometry(0.3, 8, 8);
    var matHumo = new THREE.MeshBasicMaterial({ color: 0xcccccc });
    var h1 = new THREE.Mesh(geoHumo, matHumo); h1.position.set(2.5, 7.8, -1.5); tallerGroup.add(h1);
    var h2 = new THREE.Mesh(geoHumo, matHumo); h2.position.set(2.7, 8.2, -1.3); tallerGroup.add(h2);


    // ==========================================
    // 3. PERSONAJES Y DECORACIÓN
    // ==========================================

    // Duende 1 (Izquierda de la puerta) - Traje Verde
    var duende1 = CrearDuende(-1.5, 4, 0x008800, 0xff0000);
    duende1.rotation.y = 0.5; // Mirando un poco al centro
    tallerGroup.add(duende1);

    // Duende 2 (Derecha de la puerta) - Traje Rojo
    var duende2 = CrearDuende(1.5, 4, 0xaa0000, 0x008800);
    duende2.rotation.y = -0.5;
    tallerGroup.add(duende2);

    // Regalos afuera
    var r1 = CrearRegalo(-3, 4, 0x0000ff, 0xffff00);
    tallerGroup.add(r1);

    var r2 = CrearRegalo(3.5, 4, 0xff00ff, 0xffffff);
    r2.rotation.y = 0.4;
    tallerGroup.add(r2);

    // Cartel "Taller" (Tabla encima de la puerta)
    var geoCartel = new THREE.BoxGeometry(2.5, 0.6, 0.1);
    var cartel = new THREE.Mesh(geoCartel, matMaderaOscura);
    cartel.position.set(0, 3.8, 3.2);
    tallerGroup.add(cartel);


    // Posición final
    tallerGroup.position.set(x, y, z);

    return tallerGroup;
}