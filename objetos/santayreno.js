import * as THREE from "../js/three.module.js";

export default function SantaYReno({ x, y, z }) {

//santa

    // Cabeza
    var geoCabezaS = new THREE.SphereGeometry(1.2, 32, 32);
    var matPielS = new THREE.MeshLambertMaterial({ color: 0xffd1b5 });
    var cabezaS = new THREE.Mesh(geoCabezaS, matPielS);
    cabezaS.position.set(0, 5, 0);

    // Barriga
    var geoBarrigaS = new THREE.SphereGeometry(2, 32, 32);
    var matRojoS = new THREE.MeshLambertMaterial({ color: 0xff0000 });
    var barrigaS = new THREE.Mesh(geoBarrigaS, matRojoS);
    barrigaS.position.set(0, 1.5, 0);

    // Pecho
    var geoCuerpoS = new THREE.CylinderGeometry(1.5, 1.7, 2.5, 32);
    var cuerpoS = new THREE.Mesh(geoCuerpoS, matRojoS);
    cuerpoS.position.set(0, 2.8, 0);

    // Cinturón
    var geoCintoS = new THREE.CylinderGeometry(1.56, 1.9, 0.4, 36);
    var matCintoS = new THREE.MeshLambertMaterial({ color: 0x000000 });
    var cintoS = new THREE.Mesh(geoCintoS, matCintoS);
    cintoS.position.set(0, 2.4, 0.1);

    // Hebilla
    var geoHebS = new THREE.BoxGeometry(0.8, 0.8, 0.1);
    var matHebS = new THREE.MeshLambertMaterial({ color: 0xfdd835 });
    var hebS = new THREE.Mesh(geoHebS, matHebS);
    hebS.position.set(0, 2.2, 2);

    // Barba
    var geoBarbaS = new THREE.SphereGeometry(1, 32, 32);
    var matBarbaS = new THREE.MeshLambertMaterial({ color: 0xffffff });
    var barbaS = new THREE.Mesh(geoBarbaS, matBarbaS);
    barbaS.position.set(0, 3.8, 0.8);

    // Gorro
    var geoGorroS = new THREE.ConeGeometry(1.3, 2.5, 32);
    var gorroS = new THREE.Mesh(geoGorroS, matRojoS);
    gorroS.position.set(0, 6.4, 0);

    // Punta del gorro
    var geoPuntaS = new THREE.SphereGeometry(0.4, 32, 32);
    var matBlancoS = new THREE.MeshLambertMaterial({ color: 0xffffff });
    var puntaS = new THREE.Mesh(geoPuntaS, matBlancoS);
    puntaS.position.set(0, 7.5, 0);

    // Brazos
    var geoBrazoS = new THREE.CylinderGeometry(0.35, 0.35, 2, 32);

    var brazoDerS = new THREE.Mesh(geoBrazoS, matRojoS);
    brazoDerS.position.set(2, 3, 0);
    brazoDerS.rotation.z = 1;

    var brazoIzqS = new THREE.Mesh(geoBrazoS, matRojoS);
    brazoIzqS.position.set(-2, 3, 0);
    brazoIzqS.rotation.z = -1;

    // Piernas
    var geoPiernaS = new THREE.CylinderGeometry(0.5, 0.5, 2, 32);
    var matNegroS = new THREE.MeshLambertMaterial({ color: 0x000000 });

    var piernaDerS = new THREE.Mesh(geoPiernaS, matNegroS);
    piernaDerS.position.set(0.7, 0, 0);

    var piernaIzqS = new THREE.Mesh(geoPiernaS, matNegroS);
    piernaIzqS.position.set(-0.7, 0, 0);

// OJOS del Santa
var geoOjo = new THREE.SphereGeometry(0.18, 16, 16);
var matOjo = new THREE.MeshLambertMaterial({ color: 0x000000 });

var ojoDer = new THREE.Mesh(geoOjo, matOjo);
ojoDer.position.set(0.35, 5, 1);

var ojoIzq = new THREE.Mesh(geoOjo, matOjo);
ojoIzq.position.set(-0.35, 5, 1);

//reno


    var reno1 = new THREE.Group();

    var r1_cuerpo = new THREE.Mesh(
        new THREE.SphereGeometry(1.5, 32, 32),
        new THREE.MeshLambertMaterial({ color: 0x8d6e63 })
    );
    r1_cuerpo.position.set(0, 1, 0);

    var r1_cabeza = new THREE.Mesh(
        new THREE.SphereGeometry(0.9, 32, 32),
        r1_cuerpo.material
    );
    r1_cabeza.position.set(0, 2.4, 0.9);

    var r1_hocico = new THREE.Mesh(
        new THREE.SphereGeometry(0.4, 32, 32),
        new THREE.MeshLambertMaterial({ color: 0x4e342e })
    );
    r1_hocico.position.set(0, 2.2, 1.5);

    var r1_oreja1 = new THREE.Mesh(
        new THREE.ConeGeometry(0.3, 0.8, 32),
        r1_cuerpo.material
    );
    r1_oreja1.position.set(0.5, 3, 0.5);

    var r1_oreja2 = new THREE.Mesh(
        new THREE.ConeGeometry(0.3, 0.8, 32),
        r1_cuerpo.material
    );
    r1_oreja2.position.set(-0.5, 3, 0.5);

    var r1_cuerno1 = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.15, 1.5, 32),
        new THREE.MeshLambertMaterial({ color: 0xd7ccc8 })
    );
    r1_cuerno1.position.set(0.4, 3.5, 0.5);

    var r1_cuerno2 = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.15, 1.5, 32),
        r1_cuerno1.material
    );
    r1_cuerno2.position.set(-0.4, 3.4, 0.5);


    reno1.add(r1_cuerpo);
    reno1.add(r1_cabeza);
    reno1.add(r1_hocico);
    reno1.add(r1_oreja1);
    reno1.add(r1_oreja2);
    reno1.add(r1_cuerno1);
    reno1.add(r1_cuerno2);

    reno1.position.set(3.3, -0.5, 1);


    // RENO 2
    var reno2 = reno1.clone();
    reno2.position.set(10, -0.5, 0);

    // RENO 3
    var reno3 = reno1.clone();
    reno3.position.set(6, -0.5, 0);

    // RENO 4
    var reno4 = reno1.clone();
    reno4.position.set(8, -0.5, 1);


    var grupo = new THREE.Group();

    // COPOS DE NIEVE 
  var geoCopo = new THREE.SphereGeometry(0.15, 16, 16);
  var matCopo = new THREE.MeshLambertMaterial({ color: 0xffffff });

  var copo1 = new THREE.Mesh(geoCopo, matCopo);
  copo1.position.set(0, 6, 0);

  var copo2 = new THREE.Mesh(geoCopo, matCopo);
  copo2.position.set(2, 6.6, -1);

  var copo3 = new THREE.Mesh(geoCopo, matCopo);
  copo3.position.set(-2, 4.5, 1);

  var copo4 = new THREE.Mesh(geoCopo, matCopo);
  copo4.position.set(5, 5, 0);

  var copo5 = new THREE.Mesh(geoCopo, matCopo);
  copo5.position.set(7, 6.8, -1);

  var copo6 = new THREE.Mesh(geoCopo, matCopo);
  copo6.position.set(9, 6, 1);

  var copo7 = new THREE.Mesh(geoCopo, matCopo);
  copo7.position.set(3, 7, 0);

    // Agregar Santa
    grupo.add(cabezaS);
    grupo.add(barrigaS);
    grupo.add(cuerpoS);
    grupo.add(cintoS);
    grupo.add(hebS);
    grupo.add(barbaS);
    grupo.add(gorroS);
    grupo.add(puntaS);
    grupo.add(brazoDerS);
    grupo.add(brazoIzqS);
    grupo.add(piernaDerS);
    grupo.add(piernaIzqS);
    grupo.add(ojoDer);
   grupo.add(ojoIzq);
    // Agregar renos
    grupo.add(reno1);
    grupo.add(reno2);
    grupo.add(reno3);
    grupo.add(reno4);
grupo.add(copo1);
  grupo.add(copo2);
  grupo.add(copo3);
  grupo.add(copo4);
  grupo.add(copo5);
  grupo.add(copo6);
  grupo.add(copo7);
    grupo.position.set(x, y, z);

    return grupo;
}
