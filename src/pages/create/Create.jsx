import React, { useState } from "react";
import { useProduct } from "../../context/MainContext";
import scss from "./Create.module.scss";

const Create = () => {
  const { addProduct } = useProduct();
  const [img, setImg] = useState("");
  const [description, setDescription] = useState("");

  const handleClick = () => {
    const newProduct = {
      img,
      description,
      id: Date.now(),
    };
    addProduct(newProduct);
  };

  return (
    <div>
      <div className="container">
        <div className={scss.create}>
          <input
            value={img}
            onChange={(e) => setImg(e.target.value)}
            type="text"
            placeholder="img"
          />
          <input
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            type="text"
            placeholder="description"
          />

          <button onClick={handleClick}>done</button>
        </div>
      </div>
    </div>
  );
};

export default Create;
