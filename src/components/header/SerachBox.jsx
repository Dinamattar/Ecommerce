/* eslint-disable react-hooks/set-state-in-effect */
import React, { useEffect } from "react";
import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { ImInsertTemplate } from "react-icons/im";
import { Link, useLocation, useNavigate } from "react-router-dom";
import "./header.css";

function SerachBox() {
  const [serachTrem, setSerachTrem] = useState("");

  const [suggestion, setSuggestion] = useState([]);

  const location = useLocation();

  const navigate = useNavigate();
  

  const handleSubmit = (e) => {
    e.preventDefault();
    if (serachTrem.trim()) {
      navigate(`/search?query=${encodeURIComponent(serachTrem.trim())}`);
    }
    setSuggestion([]);
  };

  useEffect(() => {
    const fetchSeggestion = async () => {
      if (!serachTrem.trim()) {
        setSuggestion([]);
        return;
      }

      try {
        const res = await fetch(
          `https://dummyjson.com/products/search?q=${serachTrem}`,
        );

        const data = await res.json();
        setSuggestion(data.products.slice(0, 5) || []);
      } catch (error) {
        console.error("Serach Error: ", error);
        setSuggestion([]);
      }
    };

    const debonuce = setTimeout(() => {
      fetchSeggestion();
    }, 300);

    return () => clearTimeout(debonuce);
  }, [serachTrem]);

console.log(suggestion);

  useEffect(() => {
    setSuggestion([]);
  }, [location]);

  return (
    <div className="serachBox_Container">
      <form onSubmit={handleSubmit} className="search_box">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="search for product"
          value={serachTrem}
          onChange={(e) => setSerachTrem(e.target.value)}
          autoComplete="off"
        />
        <button type="submit">
          <FaSearch />
        </button>
      </form>

      {suggestion.length > 0 && (
        <ul className="suggestion">
          {suggestion.map((item) => (
            <Link key={item.id} to={`/products/${item.id}`}>
              {" "}
              <li >
                <img src={item.images[0]} alt="" />
                <span>{item.title}</span>
              </li>
            </Link>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SerachBox;
