// Lista del vídeo «qué regalar a alguien al que le gustan los ordenadores» (diciembre 2026).
// Sin precios exactos a propósito: Amazon Afiliados no permite publicarlos fuera de su API; solo la franja.
export const AFFILIATE_TAG = 'devknives-21';

export const BANDS = ['Menos de 15 €', '15 a 30 €', '30 a 60 €', 'Más de 100 €', 'Más de 200 €'] as const;

export interface Gift {
  asin: string;
  /** Id de la foto en el servidor de imágenes de Amazon (se enlaza, no se copia). */
  img: string;
  name: string;
  why: string;
  band: number;
}

export const GIFT_SECTIONS: Array<{ title: string; items: Gift[] }> = [
  {
    title: 'Para el que trastea con hardware',
    items: [
      { asin: 'B0D8T5XD3P', img: '81fI8SidxLL', name: 'ESP32, pack de 3', why: 'Placas con WiFi y Bluetooth para sus propios inventos', band: 1 },
      { asin: 'B0DKF9NCN1', img: '61em3wVYnuL', name: 'ESP32 suelta (38 pines)', why: 'La forma más barata de empezar', band: 0 },
      { asin: 'B0GVXBDFXV', img: '71a365e+2gL', name: 'ESP32 con pantalla táctil', why: 'Panel de domótica o reloj sin soldar', band: 1 },
      { asin: 'B0B5H17CMK', img: '61m2SdJBkPL', name: 'Raspberry Pi Pico W', why: 'Microcontrolador con WiFi (sin pines soldados)', band: 0 },
      { asin: 'B0C58X9Q77', img: '71hbW7fdrFL', name: 'Raspberry Pi Pico WH', why: 'Con los pines ya soldados', band: 0 },
      { asin: 'B0FVWW7MD4', img: '81E1VkpjesL', name: 'Kit de iniciación ESP32 ELEGOO', why: 'Con tutorial, protoboard y sensores', band: 2 },
      { asin: 'B0G4RFGLNF', img: '71++p6GoLIL', name: 'Kit básico ESP32', why: 'Pantalla OLED y sensores', band: 1 },
      { asin: 'B0BTV9TD36', img: '515GiYTMddL', name: 'Tira LED WS2812B', why: 'Luz ambiente con una ESP32 y WLED', band: 0 },
      { asin: 'B0189YWOIO', img: '71bnWrtz7zL', name: 'Destornilladores iFixit Mako', why: 'Para abrir portátiles, mandos y móviles', band: 2 },
      { asin: 'B08NWKMT8V', img: '81y1azaWgrL', name: 'Destornilladores iFixit Moray', why: 'La versión pequeña', band: 1 },
      { asin: 'B00TM0W8ZY', img: '512caKXJUXL', name: 'Multímetro digital básico', why: 'Comprobar baterías, cables y fuentes', band: 0 },
      { asin: 'B083V7N12H', img: '41s9fXIhWXL', name: 'Multímetro Amazon Basics', why: 'Un paso por encima del básico', band: 1 },
    ],
  },
  {
    title: 'Para el que tiene un servidor en casa',
    items: [
      { asin: 'B09BFT7NZJ', img: '61927c8rHTL', name: 'Enchufe Tapo P110', why: 'Mide cuánta luz gasta cada aparato', band: 0 },
      { asin: 'B0CK2FCG1K', img: '81XB4LUuFOL', name: 'Raspberry Pi 5 de 8 GB', why: 'Potente, pero ya no es barata', band: 4 },
      { asin: 'B09KLVX4RT', img: '61i9DssKCmL', name: 'Raspberry Pi Zero 2 W', why: 'Para proyectos ligeros', band: 2 },
      { asin: 'B0BK9C99BK', img: '61+4Kt+OijL', name: 'Mini PC reacondicionado Fujitsu', why: 'i5, 8 GB y SSD de 256', band: 3 },
      { asin: 'B0F9FG9JXR', img: '61idzKIqQGL', name: 'Mini PC reacondicionado HP EliteDesk', why: 'i5, 8 GB y SSD de 240', band: 3 },
    ],
  },
  {
    title: 'Para su escritorio',
    items: [
      { asin: 'B09L57Z1V3', img: '61YgcFrKUZL', name: 'Teclado mecánico KROM Kasic TKL', why: 'En español, con la Ñ', band: 1 },
      { asin: 'B0H5F3P5JS', img: '71Q+2WTX0HL', name: 'Teclado mecánico G-Lab', why: 'En español', band: 1 },
      { asin: 'B092W6VYNJ', img: '619cV1G4DBL', name: 'Keycaps PBT en español', why: 'Para personalizar el teclado', band: 0 },
      { asin: 'B0G1YH8KGQ', img: '51P1c4HDDGL', name: 'Macropad de 4 teclas', why: 'Atajos a un toque', band: 1 },
      { asin: 'B0B5D6L3K1', img: '51i9anEV3LL', name: 'Barra de luz para monitor', why: 'Ilumina la mesa sin reflejos', band: 2 },
      { asin: 'B0C5XPJBFB', img: '61ZqrOPAHRL', name: 'Barra de luz Quntis con RGB', why: 'Con luz trasera de colores', band: 2 },
      { asin: 'B092R5MCB3', img: '81Wl3jXuL6L', name: 'Ratón Razer DeathAdder Essential', why: 'Una opción segura con cable', band: 1 },
      { asin: 'B0BVNPWPCN', img: '41T0zUwiOcL', name: 'Llave de seguridad YubiKey NFC', why: 'Segundo factor para sus cuentas', band: 2 },
    ],
  },
  {
    title: 'Útiles baratos',
    items: [
      { asin: 'B07RPVQY62', img: '61Jdr7ukmFL', name: 'Switch TP-Link de 5 puertos', why: 'Más puertos de red sin configurar nada', band: 0 },
      { asin: 'B0F99653Q6', img: '71p6vJ8MWNL', name: 'Crimpadora RJ45 con tester', why: 'Cables de red a medida', band: 1 },
      { asin: 'B0D53K7HK9', img: '61ATLiiwnnL', name: 'Carcasa para SSD M.2 NVMe', why: 'Un SSD viejo como disco externo', band: 1 },
      { asin: 'B0CD1FDKT1', img: '61dz3hgXEbL', name: 'Adaptador USB-C a Ethernet 2,5G', why: 'Para portátiles sin puerto de red', band: 1 },
      { asin: 'B0BKZF2KN4', img: '61hX4UAnbBL', name: 'Regleta con protección y USB', why: 'Protege los equipos y carga el móvil', band: 1 },
      { asin: 'B07L9BDY3T', img: '31Y6CB56OvL', name: 'Pasta térmica ARCTIC MX-4', why: 'Para el portátil que se calienta', band: 0 },
      { asin: 'B0CDGHRV61', img: '61dTSa1TG3L', name: 'Webcam Logitech Brio 100', why: '1080p', band: 1 },
      { asin: 'B0BTCXQQ6M', img: '71Oki5IOAfL', name: 'Micrófono USB TONOR', why: 'Para llamadas y partidas', band: 1 },
      { asin: 'B0D69T4MGW', img: '616u1GAvoOL', name: 'Soporte para portátil', why: 'La pantalla a mejor altura', band: 0 },
      { asin: 'B07YYJRXQR', img: '71qOWNxv4jL', name: 'Pendrive SanDisk 128 GB', why: 'USB-C y USB-A', band: 1 },
      { asin: 'B01M11FLUJ', img: '712OQvoQwVL', name: 'Reposamuñecas de espuma', why: 'Para teclado y ratón', band: 1 },
      { asin: 'B07D1J88CF', img: '61kqsXJelUL', name: 'Lector de tarjetas SD', why: 'USB-C y USB-A', band: 0 },
      { asin: 'B0DQ5BM9DF', img: '51ONSRhYlAL', name: 'Kit de limpieza de teclado', why: 'Cepillos y paño', band: 0 },
    ],
  },
  {
    title: 'Más ideas',
    items: [
      { asin: 'B09Q99GFKH', img: '617mM7y-SbL', name: 'Taza de programador', why: 'El detalle de toda la vida', band: 0 },
      { asin: 'B0C1VQJZQD', img: '61llBVIHPpL', name: 'Soporte de auriculares', why: 'Menos trastos en la mesa', band: 0 },
      { asin: 'B08425V8WL', img: '71Vdm75F4LL', name: 'Alfombrilla XXL', why: 'Cabe el teclado y el ratón', band: 0 },
      { asin: 'B0BLNDNBG1', img: '71m-IcVc03L', name: 'Hub USB-C UGREEN 7 en 1', why: 'Más puertos para el portátil', band: 1 },
      { asin: 'B0DCYR5VNR', img: '71vl4HvUaxL', name: 'Batería externa de 45 W', why: 'Carga hasta portátiles ligeros', band: 1 },
      { asin: 'B09X2NB8PF', img: '71blD9QOUCL', name: 'Cable Ethernet plano de 5 m', why: 'Pasa bajo puertas y alfombras', band: 0 },
      { asin: 'B0D736BCNM', img: '514wvI38zaL', name: 'Mando 8BitDo Ultimate 2C', why: 'Para PC', band: 2 },
      { asin: 'B0FNWCYLZN', img: '51nHT2kQ1bL', name: 'Auriculares Soundcore P31i', why: 'Con cancelación de ruido', band: 2 },
    ],
  },
];
