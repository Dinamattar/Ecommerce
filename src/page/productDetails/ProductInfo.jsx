import React, { useContext } from "react";
import { FaRegHeart, FaShare, FaStar } from "react-icons/fa";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { TiShoppingCart } from "react-icons/ti";
import { CartContext } from "../../components/context/CartContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function ProductInfo({ product }) {
      const navigate = useNavigate();

  const { cartItems, addToCart , addToFavorites, favorites ,removeFromFavorites } = useContext(CartContext);
    const isInCart = cartItems.some((i) => i.id === product.id);


   const handleAddToCart = () => {
      addToCart(product);
  
      toast.success(
        <div className="toast-wrapper">
          <img src={product.images[0]} alt="" className="toast-img" />
  
          <div className="toast-content">
            <strong>{product.title}</strong>
            added to Cart
            <div>
              <button className="btn" onClick={() => navigate("/cart")}>
                View Cart
              </button>
            </div>
          </div>
        </div>,
        { duration: 3500 },
      );
    };




     const isInFav = favorites.some((i) => i.id === product.id);

  const handleAddToFav = () => {
    if (isInFav) {
      removeFromFavorites(product.id)
            toast.erorr(`${product.title} Removed From Favorites`);

    } else {
      addToFavorites(product);
      toast.success(`${product.title} added To Favorites`);
    }
  };




  return (
    <div className="details_item">
      <h1 className="name">{product.title} </h1>
      <div className="stars">
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaRegStarHalfStroke />
      </div>
      <div className="price">$ {product.price}</div>

      <h5>
        Availability : <span>{product.availabilityStatus}</span>
      </h5>
      <h5>
        Brand: <span>{product.brand}</span>
      </h5>
      <p className="desc">{product.desription}</p>
      <h5 className="stock">
        <span>Hurry Up! Only {product.stock} products left in stock.</span>
      </h5>

      <button  onClick={handleAddToCart} className=
      {`btn ${isInCart ? "in-cart" : ''}`} >
       {isInCart ? "Item in Cart" : "Add to Cart"}                     <TiShoppingCart />
      </button>

      <div className="icons">
        <span className={`${isInFav} ? "in-fav" : "" `} onClick={handleAddToFav}>
          <FaRegHeart />
        </span>
        <span>
          <FaShare />
        </span>
      </div>
    </div>
  );
}

export default ProductInfo;
