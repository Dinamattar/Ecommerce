import React, { useEffect, useState } from "react";

import { useParams } from "react-router-dom";
import "./productDetails.css";


import SlideProduct from "../../components/slideProduct/SlideProduct";
import SlideProductLoading from "../../components/slideProduct/SlideProductLoading";
import ProductImages from "./ProductImages";
import ProductInfo from "./ProductInfo";

import ProductDetailsLoading from "./ProductDetailsLoading";
import PageTransition from "../../components/PageTransition";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedProduct, setRelatedProduct] = useState([]);
  const [loadingRelatedProduct, setLoadingRelatedProduct] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await res.json();
        setProduct(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (!product) return;
    fetch(`https://dummyjson.com/products/category/${product.category}`)
      .then((res) => res.json())
      .then((data) => {
        setRelatedProduct(data.products);
      })
      .catch((error) => console.error(error))
      .finally(() => setLoadingRelatedProduct(false));
  }, [product?.category]);

  

  
  if (!product) return <p className="loading">Product not found</p>;

  return (
    <PageTransition key={id}>
      <div>
      {loading ? (
        <ProductDetailsLoading />
      ) : (
        <div className="items_details">
          <div className="container">
            <ProductImages product={product} />

            <ProductInfo product={product} />
          </div>
        </div>
      )}

      {loadingRelatedProduct ? (
        <SlideProductLoading />
      ) : (
        <SlideProduct
          key={product.category}
          data={relatedProduct}
          title={product.category.replace("-", " ")}
        />
      )}
    </div>
    </PageTransition>
  );
}

export default ProductDetails;
