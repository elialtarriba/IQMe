// IQMe · CRUCIGRAMA · banco de palabras (sin tildes; la Ñ sí cuenta como letra)
const L = s => s.trim().split('\n').map(l => { const [w, c] = l.split('|'); return { w: w.trim(), c: c.trim() }; });
export const PALABRAS = {
  facil: L(`
SOL|Astro que nos da luz y calor
MAR|Gran extensión de agua salada
PAN|Se hace con harina y se cuece en el horno
LUNA|La vemos de noche en el cielo
CASA|Lugar donde vives
GATO|Animal que maúlla
PERRO|Animal que ladra
MESA|Mueble con patas donde se come
SILLA|Mueble para sentarse
FLOR|Parte bonita y perfumada de una planta
ARBOL|Tiene tronco, ramas y hojas
NUBE|Flota en el cielo y trae la lluvia
LECHE|Bebida blanca que da la vaca
QUESO|Se hace con leche y les encanta a los ratones
ROSA|Flor con espinas
TREN|Viaja sobre las vías
LIBRO|Tiene páginas para leer
OJO|Sirve para ver
MANO|Tiene cinco dedos
AGUA|Bebida sin color ni sabor
FUEGO|Quema y da calor
NIEVE|Agua helada que cae en invierno
PATO|Ave que hace «cuac»
VACA|Hace «muu» y da leche
OSO|Animal grande que duerme todo el invierno
PEZ|Vive en el agua y tiene aletas
UVA|Fruta pequeña que crece en racimos
LIMON|Fruta amarilla y ácida
RIO|Corriente de agua que va hasta el mar
COCHE|Vehículo de cuatro ruedas
CAMA|Mueble para dormir
TAZA|Recipiente con asa para el café
RELOJ|Marca las horas
LLAVE|Abre la puerta
SAL|Condimento blanco que da sabor
MIEL|La fabrican las abejas
HUEVO|Lo pone la gallina
NIÑO|Persona pequeña
AÑO|Tiene doce meses
LAPIZ|Sirve para escribir y se puede borrar
NARIZ|Sirve para oler
BOCA|Sirve para comer y hablar
HOJA|Se cae del árbol en otoño
CIELO|Es azul en un día despejado
TORRE|Edificio alto y estrecho
`),
  medio: L(`
VENTANA|Abertura en la pared con cristal
ESPEJO|Refleja tu imagen
TIJERAS|Sirven para cortar papel
CUCHARA|Cubierto para tomar la sopa
JARDIN|Parte de la casa con plantas y flores
PLAYA|Arena junto al mar
MONTAÑA|Gran elevación del terreno
BOSQUE|Lugar con muchos árboles
CABALLO|Animal que relincha y se monta
CONEJO|Animal de orejas largas que come zanahorias
TORTUGA|Animal lento con caparazón
MARIPOSA|Insecto con alas de colores
ABEJA|Insecto que hace miel
NARANJA|Fruta y color a la vez
FRESA|Fruta roja con las semillas por fuera
TOMATE|Hortaliza roja de la ensalada
CEBOLLA|Hace llorar al cortarla
PINTOR|Artista que usa pinceles
MEDICO|Cura a los enfermos
CARTERO|Reparte las cartas
PANADERO|Hace el pan cada mañana
GUITARRA|Instrumento de seis cuerdas
PIANO|Instrumento de teclas blancas y negras
TAMBOR|Instrumento que se toca con baquetas
PARAGUAS|Te protege de la lluvia
SOMBRERO|Prenda para la cabeza con ala
ZAPATO|Calzado que se ata con cordones
BUFANDA|Prenda para abrigar el cuello
PUENTE|Sirve para cruzar un río
FAROLA|Ilumina la calle de noche
VERANO|La estación más calurosa
OTOÑO|Estación en la que caen las hojas
MERCADO|Lugar con puestos para comprar comida
BARCO|Navega por el mar
AVION|Vuela llevando pasajeros
MAPA|Dibujo de un territorio para orientarse
COCINA|Habitación donde se preparan las comidas
ALMOHADA|Donde apoyas la cabeza para dormir
MANZANA|Fruta roja o verde; una cayó sobre Newton
PALOMA|Ave que se ve mucho en las plazas
HELADO|Postre frío que se come en verano
VENTILADOR|Aparato que da aire fresco
ESCALERA|Tiene peldaños para subir
`),
  experto: L(`
BIBLIOTECA|Lugar donde se leen o se piden prestados libros
TELESCOPIO|Sirve para ver las estrellas de cerca
ARQUITECTO|Persona que diseña edificios
MURCIELAGO|Mamífero que vuela de noche
CALENDARIO|Muestra los días y los meses del año
HORIZONTE|Línea donde parecen juntarse el cielo y la tierra
ESCULTURA|Obra de arte tallada en piedra o madera
VOLCAN|Montaña que puede expulsar lava
PIRAMIDE|Construcción egipcia de base cuadrada
BRUJULA|Indica dónde está el norte
ARCOIRIS|Se forma con sol y lluvia a la vez
JIRAFA|Animal de cuello muy largo
CANGREJO|Camina de lado y tiene pinzas
PINGUINO|Ave que no vuela y vive en el frío
ORQUESTA|Grupo grande de músicos con director
AJEDREZ|Juego de reyes, damas y alfiles
LABERINTO|Camino con tantas vueltas que es fácil perderse
TERREMOTO|Temblor fuerte de la tierra
CASTILLO|Fortaleza con torres y murallas
GIRASOL|Flor que se gira mirando al sol
AMAPOLA|Flor roja que crece en los campos de trigo
PALMERA|Árbol de las playas tropicales
ACUARELA|Pintura que se diluye en agua
NOVELA|Libro largo que cuenta una historia inventada
TEATRO|Lugar donde se representan obras
RECETA|Explica cómo cocinar un plato
CEREZA|Fruta roja pequeña con hueso
ALMENDRA|Fruto seco alargado
VIOLIN|Instrumento de cuerda que se toca con arco
TROMPETA|Instrumento de viento de metal
EQUIPAJE|Maletas y bolsas de un viaje
PASAPORTE|Documento para viajar a otros países
CARACOL|Lleva la casa a cuestas
LECHUZA|Ave nocturna de cara blanca
OCEANO|Inmensa masa de agua salada
DESIERTO|Lugar de arena donde casi nunca llueve
PRIMAVERA|Estación en la que florecen las plantas
TERMOMETRO|Mide la temperatura
ESTANTERIA|Mueble con baldas para los libros
MARIONETA|Muñeco que se mueve con hilos
`),
};
