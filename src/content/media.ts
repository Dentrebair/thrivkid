import { img } from "./helpers";

/**
 * Object photos reused across modes (Learn Things, Put It, Do This).
 * One file per real-world object keeps the child seeing the *same* bottle everywhere.
 */
export const M = {
  bottle: img("/media/household/bottle.webp", "Bottle"),
  plate: img("/media/household/plate.webp", "Plate"),
  pillow: img("/media/household/pillow.webp", "Pillow"),
  ball: img("/media/household/ball.webp", "Ball"),
  box: img("/media/household/box.webp", "Box"),
  toys: img("/media/household/toys.webp", "Toys"),
  toyBox: img("/media/household/toy-box.webp", "Toy box"),
  fridge: img("/media/household/fridge.webp", "Fridge"),
  door: img("/media/household/door.webp", "Door"),
  vegetableBasket: img("/media/household/vegetable-basket.webp", "Vegetable basket"),
  fruitBasket: img("/media/household/fruit-basket.webp", "Fruit basket"),
  clothesBasket: img("/media/household/clothes-basket.webp", "Clothes basket"),
  cup: img("/media/household/cup.webp", "Cup"),
  spoon: img("/media/household/spoon.webp", "Spoon"),
  spoonStand: img("/media/household/spoon-stand.webp", "Spoon stand"),
  steelBox: img("/media/household/steel-box.webp", "Box"),
  kitchenShelf: img("/media/household/kitchen-shelf.webp", "Kitchen shelf"),
  milk: img("/media/household/milk-packet.webp", "Milk packet"),
  towel: img("/media/household/towel.webp", "Towel"),
  soap: img("/media/household/soap.webp", "Soap"),
  soapBox: img("/media/household/soap-box.webp", "Soap box"),

  table: img("/media/furniture/table.webp", "Table"),
  chair: img("/media/furniture/chair.webp", "Chair"),
  bed: img("/media/furniture/bed.webp", "Bed"),
  cupboard: img("/media/furniture/cupboard.webp", "Cupboard"),
  bookshelf: img("/media/furniture/bookshelf.webp", "Bookshelf"),

  book: img("/media/school/book.webp", "Book"),
  bag: img("/media/school/bag.webp", "School bag"),

  clothes: img("/media/clothes/clothes.webp", "Clothes"),
  shoes: img("/media/clothes/shoes.webp", "Shoes"),

  vegetables: img("/media/vegetables/vegetables.webp", "Vegetables"),
  fruits: img("/media/fruits/fruits.webp", "Fruits"),

  man: img("/media/people/man.webp", "Man"),
  woman: img("/media/people/woman.webp", "Woman"),

  bedroom: img("/media/rooms/bedroom.webp", "Bedroom"),
  kitchen: img("/media/rooms/kitchen.webp", "Kitchen"),
  bathroom: img("/media/rooms/bathroom.webp", "Bathroom"),
} as const;
