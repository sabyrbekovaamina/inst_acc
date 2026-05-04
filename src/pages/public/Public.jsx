import React, { useEffect } from "react";
import { useProduct } from "../../context/MainContext";
import scss from "./Public.module.scss";

const Public = () => {
  const { readProduct, product, deleteProduct } = useProduct();
  useEffect(() => {
    readProduct();
  }, []);
  return (
    <div>
      <div className="container">
        <div className={scss.public}>
          <div className={scss.post}>
            {product.map((item, idx) => (
              <div className={scss.desc} key={idx}>
                {item.img && <img src={item.img} alt="" />}
                <h5>{item.description}</h5>
                <button onClick={() => deleteProduct(item.id)}>delete</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Public;
