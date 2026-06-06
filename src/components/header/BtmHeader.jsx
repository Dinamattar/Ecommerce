import React, { useEffect, useState } from "react";
import { FaUserPlus } from "react-icons/fa6";
import { IoMdMenu } from "react-icons/io";
import { MdOutlineArrowDropDown } from "react-icons/md";
import { PiSidebarBold, PiSignInBold } from "react-icons/pi";
import { Link, useLocation } from "react-router-dom";

const NavLinks = [
  { title: "Home", link: "/" },
  { title: "About", link: "/about" },
  { title: "Accessories", link: "/accessories" },
  { title: "Blog", link: "/blog" },
  { title: "Contact", link: "/contact" },
];

function BtmHeader() {
  const location = useLocation();
  const [categories, setcCategories] = useState([]);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

 
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsCategoryOpen(false)
  },[location])

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setcCategories(data));
  },[]);

  return (
    <div>
      <div className="btm_header">
        <div className="container">
          <div className="nav">
            <div className="category_nav">
              <div
                className="category_btn"
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
              >
                <IoMdMenu />
                <p>
                  Browse Category
                  <MdOutlineArrowDropDown />
                </p>
              </div>

              <div
                className={`category_nav_list ${isCategoryOpen ? "active" : ""}`}
              >
                {categories.map((category) => (
                  <Link key={category.slug} to={`category/${category.slug}`}>
                    {category.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="nav_links">
              {NavLinks.map((item) => (
                <li
                  key={item.link}
                  className={location.pathname === item.link ? " active" : ""}
                >
                  {" "}
                  <Link to={item.link}>{item.title}</Link>
                </li>
              ))}
            </div>
          </div>

          <div className="sign-regs_icon">
            <Link to="/">
              <PiSignInBold />
            </Link>
            <Link to="/">
              <FaUserPlus />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BtmHeader;
