import React, { createContext, useContext, useState } from "react";

const productContext = createContext();
export const useProduct = () => useContext(productContext);

const MainContext = ({ children }) => {
  const [product, setProduct] = useState([]);

  const addProduct = (newProduct) => {
    let data = JSON.parse(localStorage.getItem("p")) || [];
    data.push(newProduct);
    localStorage.setItem("p", JSON.stringify(data));
  };

  const readProduct = () => {
    let data = JSON.parse(localStorage.getItem("p")) || [];
    setProduct(data);
  };

  const deleteProduct = (id) => {
    let data = JSON.parse(localStorage.getItem("p")) || [];
    let newData = data.filter((item) => item.id !== id);
    localStorage.setItem("p", JSON.stringify(newData));
    setProduct(newData);
  };

  const values = {
    readProduct,
    product,
    addProduct,
    deleteProduct,
  };
  return (
    <div>
      <productContext.Provider value={values}>
        {children}
      </productContext.Provider>
    </div>
  );
};

export default MainContext;
