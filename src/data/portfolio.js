import food_image from "/public/Images/food-delivery.png"
import Commerce_image from "/public/Images/ec.png"
export const projects = [
  {
    title: "Food Delivery",
    description:
      "A modern and responsive food delivery website built with React.js, designed to provide users with a smooth and simple food ordering experience. The website includes a clean and user-friendly interface, food categories, product details, shopping cart functionality, and a responsive layout optimized for both desktop and mobile devices.",
    tech: ["React", "Vite", "i18next"],
    image: {food_image},
    live: "https://food-delivery-six-orcin.vercel.app/",
    github: "https://github.com/1Muhanad/food-delivery",
  },
  {
    title: "E-Commerce",
    description:
      "A modern and responsive e-commerce website built with React.js, providing users with a smooth and intuitive online shopping experience. The website includes product browsing, categories, product details, shopping cart functionality, and a clean responsive interface designed to work seamlessly across desktop and mobile devices.",
    tech: ["React", "CSS", "Context API"],
    image: {Commerce_image},
    live: "ecommerce-muhanad.vercel.app",
    github: "#https://github.com/1Muhanad/Ecommerce",
  },
];

export const skills = {
  Frontend: ["HTML5", "CSS3", "JavaScript ES6+", "React", "React Router"],
  Tools: ["Git & GitHub", "Vite", "npm", "VS Code", "Figma"],
  "Currently Learning": ["Next.js", "TypeScript", "REST APIs", "Node.js"],
};
