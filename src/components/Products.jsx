import useFetch from "../Hooks/useFetch";

const Home = () => {
  const {
    data: products,
    loading,
    error,
  } = useFetch("https://fakestoreapi.com/products");

  if (loading) return <h2>Loading...</h2>;

  if (error) return <h2>Error: {error}</h2>;

  return (
    <div>
      {products?.map((product) => (
        <div key={product.id}>
          <h3>{product.title}</h3>
          <p>${product.price}</p>
          <img src={product.image} alt="" />
        </div>
      ))}
    </div>
  );
};

export default Home;