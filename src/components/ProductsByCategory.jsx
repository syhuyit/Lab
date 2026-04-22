import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

function ProductsByCategory() {
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  useEffect(() => {
    axios
      .get(`http://localhost:9999/Product?Category_ID=${id}`)
      .then((res) => setProducts(res.data))
      .catch((error) => console.log(error));
  }, [id]);
  return (
    <div>
      <h3 className="p-3">Sản phẩm theo hãng</h3>
      {products.map((p) => (
        <div key={p.id}>
          <img src={p.Images} width={300} height={300} alt={p.Name} />
          <h4>{p.Name}</h4>
          <h6>{p.Price}</h6>
        </div>
      ))}
    </div>
  );
}
export default ProductsByCategory;
