import React from "react";
import scss from "./Header.module.scss";
import { NavLink } from "react-router-dom";
import icon from "../image/abstract-user-flat-3.svg";
import { useProduct } from "../../context/MainContext";

const Header = () => {
  const { product } = useProduct();
  return (
    <div>
      <div className="container">
        <div className={scss.header}>
          <div className={scss.acc}>
            <div className={scss.icon}>
              <img src={icon} alt="" />
            </div>
            <div className={scss.info1}>
              <h5>{product.length}</h5>
              <h4>Posts</h4>
            </div>
            <div className={scss.info}>
              <h5>221</h5>
              <h4>Followers</h4>
            </div>
            <div className={scss.info}>
              <h5>237</h5>
              <h4>Following</h4>
            </div>
          </div>
          <div className={scss.descripe}>
            <h4>Brian O'Conner</h4>
            <h5>
              - It’s not how you stand by your car, it’s how you race your car
            </h5>
          </div>
          <div className={scss.nav}>
            <NavLink to="/create">
              <h4>create</h4>
            </NavLink>
            <hr className={scss.line} />
            {/* <h6>|</h6> */}
            <NavLink to="/public">
              <h4>public</h4>
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
