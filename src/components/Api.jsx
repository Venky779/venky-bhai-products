import { useState, useEffect } from "react";
import axios from "axios";
import { Helmet } from "react-helmet";
import "./Api.css";

function Api() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const getProducts = async () => {
    try {
      const { data } = await axios.get(
        "https://fakestoreapi.com/products"
      );

      setProducts(data);
    } catch (error) {
      console.log("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <>
      <Helmet>
        <title>Venky Bhai Royal Store | Premium Shopping</title>

        <meta
          name="description"
          content="Shop premium electronics, fashion, jewelry and accessories at Venky Bhai Royal Store."
        />

        <meta
          name="keywords"
          content="React Store, Ecommerce, Electronics, Fashion, Jewelry, Online Shopping"
        />

        <meta
          name="author"
          content="Venkatesh Tanniru"
        />

        <meta
          property="og:title"
          content="Venky Bhai Royal Store"
        />

        <meta
          property="og:description"
          content="Premium online shopping experience."
        />

        <meta
          property="og:type"
          content="website"
        />

        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        />
      </Helmet>

      <div className="container">
        <h1 className="heading">
          👑 Venky Bhai Royal Store 👑
        </h1>

        {loading ? (
          <h2 className="loading">Loading Products...</h2>
        ) : (
          <div className="product-grid">
            {products.map((item) => (
              <div className="card" key={item.id}>
                <div className="img-box">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                  />
                </div>

                <h3>{item.title}</h3>

                <p className="price">
                  ${item.price}
                </p>

                <button>
                  View Product
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Api;