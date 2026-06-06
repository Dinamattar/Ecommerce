import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Product from "../../components/slideProduct/Product";
import "./categoryPage.css";
import SlideProductLoading from "../../components/slideProduct/SlideProductLoading";
import PageTransition from "../../components/PageTransition";
function CategoryPage() {
  const { category } = useParams();

  const [categoryProducts, setCategoryProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  console.log(categoryProducts);
  useEffect(() => {
    fetch(`https://dummyjson.com/products/category/${category}`)
      .then((res) => res.json())
      .then((data) => {
        setCategoryProducts(data.products);
      })
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, [category]);



  return (
    <PageTransition key={category}>
      <div className="category_products">
        {loading ? (
          <SlideProductLoading key={category} />
        ) : (
          <div className="container">
            <div className="top_slide">
              <h2>
                {category} : {categoryProducts.length} products
              </h2>
              <p>add bestselling products to weekly line up</p>
            </div>
            <div className="products">
              {categoryProducts.map((item, index) => (
                <Product item={item} key={index} />
              ))}

              {/* {categoryProducts.products.map((item , index) => (
              <Product  item={item} key={index}  />
            ))} */}
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
}

export default CategoryPage;
