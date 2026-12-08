// Lista del vídeo «qué regalar a alguien al que le gustan los ordenadores» (diciembre 2026).
// Sin precios exactos a propósito: Amazon Afiliados no permite publicarlos fuera de su API; solo la franja.
export const AFFILIATE_TAG = 'devknives-21';

export const BANDS = ['Menos de 15 €', '15 a 30 €', '30 a 60 €', 'Más de 100 €', 'Más de 200 €'] as const;

export interface Gift {
  asin: string;
  name: string;
  why: string;
  band: number;
}

export const GIFT_SECTIONS: Array<{ title: string; items: Gift[] }> = [
  {
    title: 'Para el que trastea con hardware',
    items: [
      { asin: 'B0D8T5XD3P', name: 'ESP32, pack de 3', why: 'Placas con WiFi y Bluetooth para sus propios inventos', band: 1 },
      { asin: 'B0DKF9NCN1', name: 'ESP32 suelta (38 pines)', why: 'La forma más barata de empezar', band: 0 },
      { asin: 'B0GVXBDFXV', name: 'ESP32 con pantalla táctil', why: 'Panel de domótica o reloj sin soldar', band: 1 },
      { asin: 'B0B5H17CMK', name: 'Raspberry Pi Pico W', why: 'Microcontrolador con WiFi (sin pines soldados)', band: 0 },
      { asin: 'B0C58X9Q77', name: 'Raspberry Pi Pico WH', why: 'Con los pines ya soldados', band: 0 },
      { asin: 'B0FVWW7MD4', name: 'Kit de iniciación ESP32 ELEGOO', why: 'Con tutorial, protoboard y sensores', band: 2 },
      { asin: 'B0G4RFGLNF', name: 'Kit básico ESP32', why: 'Pantalla OLED y sensores', band: 1 },
      { asin: 'B0BTV9TD36', name: 'Tira LED WS2812B', why: 'Luz ambiente con una ESP32 y WLED', band: 0 },
      { asin: 'B0189YWOIO', name: 'Destornilladores iFixit Mako', why: 'Para abrir portátiles, mandos y móviles', band: 2 },
      { asin: 'B08NWKMT8V', name: 'Destornilladores iFixit Moray', why: 'La versión pequeña', band: 1 },
      { asin: 'B00TM0W8ZY', name: 'Multímetro digital básico', why: 'Comprobar baterías, cables y fuentes', band: 0 },
      { asin: 'B083V7N12H', name: 'Multímetro Amazon Basics', why: 'Un paso por encima del básico', band: 1 },
    ],
  },
  {
    title: 'Para el que tiene un servidor en casa',
    items: [
      { asin: 'B09BFT7NZJ', name: 'Enchufe Tapo P110', why: 'Mide cuánta luz gasta cada aparato', band: 0 },
      { asin: 'B0CK2FCG1K', name: 'Raspberry Pi 5 de 8 GB', why: 'Potente, pero ya no es barata', band: 4 },
      { asin: 'B09KLVX4RT', name: 'Raspberry Pi Zero 2 W', why: 'Para proyectos ligeros', band: 2 },
      { asin: 'B0BK9C99BK', name: 'Mini PC reacondicionado Fujitsu', why: 'i5, 8 GB y SSD de 256', band: 3 },
      { asin: 'B0F9FG9JXR', name: 'Mini PC reacondicionado HP EliteDesk', why: 'i5, 8 GB y SSD de 240', band: 3 },
    ],
  },
  {
    title: 'Para su escritorio',
    items: [
      { asin: 'B09L57Z1V3', name: 'Teclado mecánico KROM Kasic TKL', why: 'En español, con la Ñ', band: 1 },
      { asin: 'B0H5F3P5JS', name: 'Teclado mecánico G-Lab', why: 'En español', band: 1 },
      { asin: 'B092W6VYNJ', name: 'Keycaps PBT en español', why: 'Para personalizar el teclado', band: 0 },
      { asin: 'B0G1YH8KGQ', name: 'Macropad de 4 teclas', why: 'Atajos a un toque', band: 1 },
      { asin: 'B0B5D6L3K1', name: 'Barra de luz para monitor', why: 'Ilumina la mesa sin reflejos', band: 2 },
      { asin: 'B0C5XPJBFB', name: 'Barra de luz Quntis con RGB', why: 'Con luz trasera de colores', band: 2 },
      { asin: 'B092R5MCB3', name: 'Ratón Razer DeathAdder Essential', why: 'Una opción segura con cable', band: 1 },
      { asin: 'B0BVNPWPCN', name: 'Llave de seguridad YubiKey NFC', why: 'Segundo factor para sus cuentas', band: 2 },
    ],
  },
  {
    title: 'Útiles baratos',
    items: [
      { asin: 'B07RPVQY62', name: 'Switch TP-Link de 5 puertos', why: 'Más puertos de red sin configurar nada', band: 0 },
      { asin: 'B0F99653Q6', name: 'Crimpadora RJ45 con tester', why: 'Cables de red a medida', band: 1 },
      { asin: 'B0D53K7HK9', name: 'Carcasa para SSD M.2 NVMe', why: 'Un SSD viejo como disco externo', band: 1 },
      { asin: 'B0CD1FDKT1', name: 'Adaptador USB-C a Ethernet 2,5G', why: 'Para portátiles sin puerto de red', band: 1 },
      { asin: 'B0BKZF2KN4', name: 'Regleta con protección y USB', why: 'Protege los equipos y carga el móvil', band: 1 },
      { asin: 'B07L9BDY3T', name: 'Pasta térmica ARCTIC MX-4', why: 'Para el portátil que se calienta', band: 0 },
      { asin: 'B0CDGHRV61', name: 'Webcam Logitech Brio 100', why: '1080p', band: 1 },
      { asin: 'B0BTCXQQ6M', name: 'Micrófono USB TONOR', why: 'Para llamadas y partidas', band: 1 },
      { asin: 'B0D69T4MGW', name: 'Soporte para portátil', why: 'La pantalla a mejor altura', band: 0 },
      { asin: 'B07YYJRXQR', name: 'Pendrive SanDisk 128 GB', why: 'USB-C y USB-A', band: 1 },
      { asin: 'B01M11FLUJ', name: 'Reposamuñecas de espuma', why: 'Para teclado y ratón', band: 1 },
      { asin: 'B07D1J88CF', name: 'Lector de tarjetas SD', why: 'USB-C y USB-A', band: 0 },
      { asin: 'B0DQ5BM9DF', name: 'Kit de limpieza de teclado', why: 'Cepillos y paño', band: 0 },
    ],
  },
  {
    title: 'Más ideas',
    items: [
      { asin: 'B09Q99GFKH', name: 'Taza de programador', why: 'El detalle de toda la vida', band: 0 },
      { asin: 'B0C1VQJZQD', name: 'Soporte de auriculares', why: 'Menos trastos en la mesa', band: 0 },
      { asin: 'B08425V8WL', name: 'Alfombrilla XXL', why: 'Cabe el teclado y el ratón', band: 0 },
      { asin: 'B0BLNDNBG1', name: 'Hub USB-C UGREEN 7 en 1', why: 'Más puertos para el portátil', band: 1 },
      { asin: 'B0DCYR5VNR', name: 'Batería externa de 45 W', why: 'Carga hasta portátiles ligeros', band: 1 },
      { asin: 'B09X2NB8PF', name: 'Cable Ethernet plano de 5 m', why: 'Pasa bajo puertas y alfombras', band: 0 },
      { asin: 'B0D736BCNM', name: 'Mando 8BitDo Ultimate 2C', why: 'Para PC', band: 2 },
      { asin: 'B0FNWCYLZN', name: 'Auriculares Soundcore P31i', why: 'Con cancelación de ruido', band: 2 },
    ],
  },
];
