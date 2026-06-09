import headphone from './src/assets/images/headphone.jpg';
import wristwatch from './src/assets/images/wristwatch.jpg';
import mouse from './src/assets/images/mouse.jpg';
import laptopstand from './src/assets/images/laptopstand.jpg';
const products = [
{
    id: 1,
    name: "Wireless Headphone",
    price: 120,
    description: "High quality wireless headphone with noise cancellation",
    image:headphone
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 150,
    description: "Track your health and fitness with this smart watch",
    image:wristwatch  
  },
  {
    id: 3,
    name: "Gaming Mouse",
    price: 60,
    description: "Fast response gaming mouse for professional gamers",
    image: mouse
  
  },
  {
    id: 4,
    name: "Laptop Backpack",
    price: 45,
    description: "Durable backpack for laptops and accessories",
    image : laptopstand
  }
];
export default products;