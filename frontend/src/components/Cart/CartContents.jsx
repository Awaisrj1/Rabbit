import React from "react";
import { RiDeleteBin3Line } from "react-icons/ri";

const CartContents = () => {
  const cartProduct = [
    {
      productId: 1,
      name: "T-Shirt",
      color: "Red",
      size: "M",
      quantity: 1,
      price: 15,
      image: "https://picsum.photos/200?random=1",
    },
    {
      productId: 2,
      name: "Jeans",
      color: "Blue",
      size: "L",
      quantity: 1,
      price: 25,
      image: "https://picsum.photos/200?random=2",
    },
  ];
  return (
    <div>
      {cartProduct.map((product, index) => (
        <div
          key={index}
          className="flex items-start justify-between py-4 border-b"
        >
          {/* products */}
          <div className="flex items-start">
            <img
              src={product.image}
              alt={product.name}
              className="w-20 h-24 rounded object-cover mr-4"
            />
            <div className="">
              <h3>{product.name}</h3>
              <p className="text-sm text-gray-500">
                size: {product.size} | color: {product.color}
              </p>
              <div className="flex items-center mt-3">
                <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-l-md text-lg hover:bg-gray-100 transition">
                  -
                </button>

                <span className="w-10 h-8 flex items-center justify-center border-y border-gray-300 text-sm font-medium">
                  {product.quantity}
                </span>

                <button className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-r-md text-lg hover:bg-gray-100 transition">
                  +
                </button>
              </div>
            </div>
          </div>
          {/* Display product price */}
          <div>
            <p className="font-medium">${product.price.toLocaleString()}</p>
            <button>
              <RiDeleteBin3Line className="h-6 w-6 mt-2 text-red-600" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CartContents;
