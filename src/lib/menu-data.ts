import type { MenuCategory } from "@/types";

export const menuData: MenuCategory[] = [
  {
    name: "Burgers",
    items: [
      {
        id: "b1",
        name: "Classic Cheeseburger",
        description: "A juicy beef patty with melted cheddar cheese, lettuce, tomato, and our special sauce.",
        price: 12.99,
        image: "burger-1",
        imageHint: "classic cheeseburger"
      },
      {
        id: "b2",
        name: "Bacon Avocado Burger",
        description: "Our signature beef patty topped with crispy bacon, fresh avocado, and pepper jack cheese.",
        price: 15.49,
        image: "burger-2",
        imageHint: "bacon burger"
      },
      {
        id: "b3",
        name: "Mushroom Swiss Burger",
        description: "Sautéed mushrooms and melted Swiss cheese over a perfectly grilled beef patty.",
        price: 14.99,
        image: "burger-3",
        imageHint: "mushroom burger"
      }
    ]
  },
  {
    name: "Pizza",
    items: [
      {
        id: "p1",
        name: "Margherita Pizza",
        description: "Classic pizza with fresh mozzarella, San Marzano tomatoes, and fresh basil.",
        price: 16.99,
        image: "pizza-1",
        imageHint: "margherita pizza"
      },
      {
        id: "p2",
        name: "Pepperoni Pizza",
        description: "A timeless classic with a generous amount of premium pepperoni and mozzarella cheese.",
        price: 18.50,
        image: "pizza-2",
        imageHint: "pepperoni pizza"
      },
      {
        id: "p3",
        name: "BBQ Chicken Pizza",
        description: "Grilled chicken, red onions, and cilantro with a tangy BBQ sauce base.",
        price: 19.99,
        image: "pizza-3",
        imageHint: "bbq chicken pizza"
      },
      {
        id: "p4",
        name: "Veggie Supreme Pizza",
        description: "A delicious mix of bell peppers, onions, olives, mushrooms, and tomatoes.",
        price: 17.99,
        image: "pizza-4",
        imageHint: "veggie pizza"
      }
    ]
  },
  {
    name: "Drinks",
    items: [
      {
        id: "d1",
        name: "Cola",
        description: "A refreshing glass of your favorite cola, served over ice.",
        price: 2.99,
        image: "drink-1",
        imageHint: "cola glass"
      },
      {
        id: "d2",
        name: "Lemonade",
        description: "Freshly squeezed lemonade, perfectly sweet and tart.",
        price: 3.49,
        image: "drink-2",
        imageHint: "fresh lemonade"
      },
      {
        id: "d3",
        name: "Iced Tea",
        description: "Home-brewed iced tea, served with a slice of lemon.",
        price: 3.29,
        image: "drink-3",
        imageHint: "iced tea"
      }
    ]
  },
  {
    name: "Desserts",
    items: [
      {
        id: "ds1",
        name: "Chocolate Lava Cake",
        description: "Warm, rich chocolate cake with a gooey molten center, served with vanilla ice cream.",
        price: 8.99,
        image: "dessert-1",
        imageHint: "chocolate cake"
      },
      {
        id: "ds2",
        name: "New York Cheesecake",
        description: "Creamy, classic New York-style cheesecake with a graham cracker crust.",
        price: 7.99,
        image: "dessert-2",
        imageHint: "cheesecake slice"
      },
      {
        id: "ds3",
        name: "Apple Pie",
        description: "A slice of classic apple pie with a flaky crust, just like grandma used to make.",
        price: 6.99,
        image: "dessert-3",
        imageHint: "apple pie"
      }
    ]
  }
];
