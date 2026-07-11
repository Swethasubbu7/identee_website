// NOTE: adjust these import paths if your images live somewhere other than
// src/assets/collections/ — everything else in the file stays the same.
import roundneck from "../assets/collections/ROUNDNECK.jpg";
import oversized from "../assets/collections/OVERSIZED.jpg";
import hoodie from "../assets/collections/HOODIES.jpg";
import sweatshirt from "../assets/collections/SWEATSHIRTS.jpg";
import polo from "../assets/collections/POLO.jpg";

export const COLLECTIONS = [
  {

    name: "Round Neck",
    img: roundneck,
    span: "row-span-2",
  },
  {
    name: "Oversized",
    img: oversized,
    span: "row-span-1",
  },
  {
    name: "Hoodie",
    img: hoodie,
    span: "row-span-1",
  },
  {
    name: "Sweatshirt",
    img: sweatshirt,
    span: "row-span-2",
  },
  {
    name: "Polo",
    img: polo,
    span: "row-span-1",
  },
];
