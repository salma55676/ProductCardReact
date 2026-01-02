import product from "./product";

const Image = () => (
  <img
    src={product.image}
    alt="Product"
    className="img-fluid mb-3"
  />
);

export default Image;
