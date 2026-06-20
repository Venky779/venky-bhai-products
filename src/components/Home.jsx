import { Helmet } from "react-helmet";

function Home() {
  return (
    <>
      <Helmet>
        <title>Venky Bhai Royal Store</title>

        <meta
          name="description"
          content="Buy premium products at Venky Bhai Royal Store. Best electronics, fashion, and accessories."
        />

        <meta
          name="keywords"
          content="React Store, Ecommerce, Electronics, Fashion, Venky Bhai"
        />

        <meta name="author" content="Venkatesh Tanniru" />

        {/* Open Graph */}
        <meta property="og:title" content="Venky Bhai Royal Store" />
        <meta
          property="og:description"
          content="Premium online shopping experience."
        />
        <meta
          property="og:image"
          content="https://yourwebsite.com/logo.png"
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <h1>Venky Bhai Royal Store</h1>
    </>
  );
}

export default Home;