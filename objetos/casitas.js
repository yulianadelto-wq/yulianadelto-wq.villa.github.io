import * as THREE from "three";

export default function PuebloNavideño({ x, y, z }) {
    const puebloGroup = new THREE.Group();

    // =========================
    // 1. FUNCION PARA CREAR CASAS
    // =========================
    function CrearCasa(xPos, zPos, colorPared, colorTecho) {
        const casa = new THREE.Group();

        // Materiales
        const matPared = new THREE.MeshLambertMaterial({ color: colorPared });
        const matTecho = new THREE.MeshLambertMaterial({ color: colorTecho });
        const matMadera = new THREE.MeshLambertMaterial({ color: 0x5c4033 });
        const matVentana = new THREE.MeshBasicMaterial({ color: 0xffffaa }); // luz encendida
        const matPiedra = new THREE.MeshLambertMaterial({ color: 0x555555 });
        const matVerde = new THREE.MeshLambertMaterial({ color: 0x008800 });
        const matRojo = new THREE.MeshLambertMaterial({ color: 0xff0000 });

        // Base
        const base = new THREE.Mesh(new THREE.BoxGeometry(7, 0.5, 7), matPiedra);
        base.position.set(0, 0.25, 0);
        casa.add(base);

        // Paredes
        const pared = new THREE.Mesh(new THREE.BoxGeometry(6, 4, 6), matPared);
        pared.position.set(0, 2.5, 0);
        casa.add(pared);

        // Techo pirámide
        const techo = new THREE.Mesh(new THREE.ConeGeometry(5.5, 3.5, 4), matTecho);
        techo.position.set(0, 6.25, 0);
        techo.rotation.y = 0.785;
        casa.add(techo);

        // Puerta
        const puerta = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.6, 0.2), matMadera);
        puerta.position.set(0, 1.8, 3.15);
        casa.add(puerta);

        // Ventanas frontales
        const v1 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 0.1), matVentana);
        v1.position.set(-2, 3, 3.05);
        casa.add(v1);
        const v2 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 0.1), matVentana);
        v2.position.set(2, 3, 3.05);
        casa.add(v2);

        casa.position.set(xPos, 0, zPos);
        return casa;
    }
    // =========================
    // 2. CREAR FILAS DE CASAS
    // =========================
    const fila1Z = -10;
    const fila2Z = 10;
    const separacionCasas = 15;

    const colores = [
        { pared: 0x87CEEB, techo: 0xffffff }, // azul
        { pared: 0xB22222, techo: 0xffffff }, // rojo
        { pared: 0x228B22, techo: 0xffffff }, // verde
        { pared: 0xF5DEB3, techo: 0xffffff }, // crema
    ];

    for (let i = 0; i < colores.length; i++) {
        // Fila 1
        const casa1 = CrearCasa(i * separacionCasas - 22, fila1Z, colores[i].pared, colores[i].techo);
        puebloGroup.add(casa1);
        // Fila 2
        const casa2 = CrearCasa(i * separacionCasas - 22, fila2Z, colores[i].pared, colores[i].techo);
        puebloGroup.add(casa2);
    }
    // =========================
    // 4. FAROLAS
    // =========================
    const matFarola = new THREE.MeshLambertMaterial({ color: 0xffffaa });
    const matPoste = new THREE.MeshLambertMaterial({ color: 0x555555 });

    for (let i = -30; i <= 30; i += 15) {
        // lado izquierdo
        const poste1 = new THREE.Mesh(new THREE.BoxGeometry(0.2, 5, 0.2), matPoste);
        poste1.position.set(i, 2.5, -7);
        puebloGroup.add(poste1);
        const luz1 = new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 8), matFarola);
        luz1.position.set(i, 5.5, -7);
        puebloGroup.add(luz1);

        // lado derecho
        const poste2 = new THREE.Mesh(new THREE.BoxGeometry(0.2, 5, 0.2), matPoste);
        poste2.position.set(i, 2.5, 7);
        puebloGroup.add(poste2);
        const luz2 = new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 8), matFarola);
        luz2.position.set(i, 5.5, 7);
        puebloGroup.add(luz2);
    }
    // Posición final del pueblo
    puebloGroup.position.set(x, y, z);

    return puebloGroup;
}
