export const categories = [
  { name: "Necklaces", img: "/images/client/product-03.jpeg" },
  { name: "Jhumkas", img: "/images/client/product-11.jpeg" },
  { name: "Chokers", img: "/images/client/product-16.jpeg" },
  { name: "Bangles", img: "/images/cat-bangles.png" },
  { name: "Rings", img: "/images/cat-rings.png" },
  { name: "Bridal Sets", img: "/images/client/product-04.jpeg" },
  { name: "Fine Jewellery", img: "/images/client/product-15.jpeg" },
];

export const products = [
  { id: 1, name: "Lakshmi Temple Haar", sub: "Necklace & Earrings", price: 18500, img: "/images/client/product-05.jpeg" },
  { id: 2, name: "Gulabi Kundan Jhumkas", sub: "Hand-set Kundan", price: 8900, img: "/images/client/product-18.jpeg" },
  { id: 3, name: "Emerald Heirloom Set", sub: "Necklace & Earrings", price: 21900, img: "/images/client/product-13.jpeg" },
  { id: 4, name: "The Gilded Bangle Pair", sub: "Carved Gold Finish", price: 21900, img: "/images/p4.jpg" },
  { id: 5, name: "Noor Polki Choker", sub: "Pearl & Stones", price: 14200, img: "/images/client/product-17.jpeg" },
  { id: 6, name: "Meera Meenakari Haar", sub: "Enamel Necklace", price: 16800, img: "/images/client/product-09.jpeg" },
  { id: 7, name: "Rani Chandbali Earrings", sub: "Kundan & Pearl", price: 9600, img: "/images/client/product-12.jpeg" },
  { id: 8, name: "Saanjh Gold Choker", sub: "Antique Finish", price: 12400, img: "/images/client/product-01.jpeg" },
];

export const occasions = [
  { name: "Weddings", img: "/images/client/product-06.jpeg" },
  { name: "Festive", img: "/images/client/product-07.jpeg" },
  { name: "Everyday", img: "/images/client/product-02.jpeg" },
  { name: "Gifting", img: "/images/client/product-08.jpeg" },
];

export const heroSlides = [
  { img: "/images/hero-1.jpg", pre: "Jewels that feel", em: "coming home.", sub: "Indian artistry, held close. Discover heirloom pieces inspired by the rituals, colours and stories that stay with us." },
  { img: "/images/hero-2.jpg", pre: "Crafted for the", em: "moments that matter.", sub: "Kundan, polki and meenakari pieces made to be worn, loved and handed down through generations." },
  { img: "/images/hero-3.jpg", pre: "A little gold,", em: "a lot of story.", sub: "From everyday elegance to bridal grandeur, find the piece that carries your story forward." },
];

export const collections = ["Bridal Heirlooms", "Festive Edit", "Everyday Gold", "Polki & Kundan", "Meenakari", "Gifting"];

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
