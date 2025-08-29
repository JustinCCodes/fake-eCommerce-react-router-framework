import { index, route } from "@react-router/dev/routes";
import { homeLoader, productLoader } from "./loaders.js";

export default [
  route("/", "routes/layout.jsx", [
    index("routes/_index.jsx", { loader: homeLoader }),
    route("/about", "routes/about.jsx"),
    route("/contact", "routes/contact.jsx"),
    route("/products/:pid", "routes/products.$pid.jsx", {
      loader: productLoader,
    }),
    route("/cart", "routes/cart.jsx"),
    route("*", "routes/linkNotFound.jsx"),
  ]),
];
