import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import TopMenu from "../TopMenu"
import { _getFilteredProducts, filterAndSortProducts } from "../../redux/actions/product";
import { clearLoggedInUser, getLoggedInUser, setLoggedInUser } from "../../utils/authSession";
import "./_header.scss"
const initialForm = {
  name: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: ""
};

const Header = () => {
  const dispatch = useDispatch();
  const { cart, product } = useSelector((obj) => obj);
  const [authMode, setAuthMode] = useState("signin");
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loggedInUser, setLoggedInUserState] = useState(getLoggedInUser());
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchText, setSearchText] = useState("");
  const [sortBy, setSortBy] = useState("NONE");

  const openAuthModal = (mode) => {
    setAuthMode(mode);
    setFormData(initialForm);
    setErrorMessage("");
    setSuccessMessage("");
    setIsAuthOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthOpen(false);
    setFormData(initialForm);
    setErrorMessage("");
    setSuccessMessage("");
  };

  const signOut = () => {
    clearLoggedInUser();
    setLoggedInUserState(null);
    setIsAuthOpen(false);
    setFormData(initialForm);
    setErrorMessage("");
    setSuccessMessage("");
    setAuthMode("signin");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    setIsSubmitting(true);

    const endpoint = authMode === "signup"
      ? "https://estore-api-production.up.railway.app/auth/api/signUp"
      : "https://estore-api-production.up.railway.app/auth/api/signIn";

    const payload = authMode === "signup"
      ? formData
      : {
          email: formData.email,
          password: formData.password
        };

    try {
      const response = await axios.post(endpoint, payload);
      if (response?.data?.isError) {
        setErrorMessage(response.data.data || "Unable to continue.");
        return;
      }
      const sessionData = response.data.data;
      setLoggedInUser(sessionData);
      setLoggedInUserState(sessionData.user || null);
      setSuccessMessage(authMode === "signup" ? "Sign up successful." : "Sign in successful.");
      setFormData(initialForm);
      if (authMode === "signin") {
        setTimeout(() => {
          setIsAuthOpen(false);
        }, 400);
      }
    } catch (error) {
      setErrorMessage(error?.response?.data?.data || "Unable to continue.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const applyHeaderFilter = () => {
    const filteredData = filterAndSortProducts(product.products, {
      searchText,
      category: selectedCategory,
      sortBy
    });
    dispatch(_getFilteredProducts(filteredData));
  };

  const resetHeaderFilter = () => {
    setSelectedCategory("ALL");
    setSearchText("");
    setSortBy("NONE");
    dispatch(_getFilteredProducts(product.products));
  };

  return (
  <>
    <header className="header">
      <div className="container-fluid">
        <div className="row">
          <div className="col-xl-3 col-lg-2">
            <div className="header__logo">
              <font>eStore</font>
            </div>
          </div>
          <div className="col-xl-6 col-lg-7">

            <div className="input-group mt-3">
              <div className="input-group-prepend">
                <select
                  className="form-control btn btn-success dropdown-toggle"
                  value={selectedCategory}
                  onChange={(event) => setSelectedCategory(event.target.value)}
                >
                  <option>ALL</option>
                  <option>Men</option>
                  <option>Women</option>
                  <option>Kids</option>
                </select>

              </div>

              <input
                type="text"
                className="form-control"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Search products"
              />

              <div className="input-group-append">
                <select className="form-control" value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                  <option value="NONE">Sort</option>
                  <option value="PRICE_ASC">Price: Low to High</option>
                  <option value="PRICE_DESC">Price: High to Low</option>
                  <option value="NAME_ASC">Name: A to Z</option>
                </select>
              </div>

              <div className="input-group-append">
                <button className="btn btn-success" onClick={applyHeaderFilter}>
                  <i className="fa fa-search"></i>
                </button>
                <button className="btn btn-outline-light" onClick={resetHeaderFilter}>Reset</button>
              </div>
            </div>

          </div>
          <div className="col-lg-3">
            <div className="header__right">
              <div className="header__right__auth">
                {loggedInUser ? (
                  <>
                    <Link to="/orders" className="auth-link">My Orders</Link>
                    <span className="header__user">{loggedInUser.name}</span>
                    <button className="auth-link" onClick={signOut}>Sign-out</button>
                  </>
                ) : (
                  <>
                    <button className="auth-link" onClick={() => openAuthModal("signin")}>Sign-in</button>
                    <button className="auth-link" onClick={() => openAuthModal("signup")}>Sign-up</button>
                  </>
                )}
              </div>
              <ul className="header__right__widget">
                <li><i className="fa fa-heart"></i> </li>
                <li>
                  <Link to="/cart" className="header__cart-link">
                    <i className="fa fa-shopping-cart">
                      {cart.item.length > 0 && <div className="tip">{cart.totalQuantity}</div>}
                    </i>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </header>
    {isAuthOpen && (
      <div className="auth-modal-backdrop" onClick={closeAuthModal}>
        <div className="auth-modal" onClick={(event) => event.stopPropagation()}>
          <div className="auth-modal__header">
            <h4>{authMode === "signup" ? "Sign up" : "Sign in"}</h4>
            <button type="button" className="auth-modal__close" onClick={closeAuthModal}>×</button>
          </div>
          <form onSubmit={handleSubmit}>
            {authMode === "signup" && (
              <>
                <label htmlFor="signup-name">Name</label>
                <input id="signup-name" name="name" value={formData.name} onChange={handleChange} required />
                <label htmlFor="signup-phone">Phone</label>
                <input id="signup-phone" name="phone" value={formData.phone} onChange={handleChange} required />
              </>
            )}
            <label htmlFor="auth-email">Email</label>
            <input id="auth-email" name="email" type="email" value={formData.email} onChange={handleChange} required />
            <label htmlFor="auth-password">Password</label>
            <input id="auth-password" name="password" type="password" value={formData.password} onChange={handleChange} required />
            {authMode === "signup" && (
              <>
                <label htmlFor="signup-confirm">Confirm password</label>
                <input
                  id="signup-confirm"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </>
            )}

            {errorMessage && <p className="auth-modal__error">{errorMessage}</p>}
            {successMessage && <p className="auth-modal__success">{successMessage}</p>}
            <button type="submit" className="auth-modal__submit" disabled={isSubmitting}>
              {isSubmitting ? "Please wait..." : authMode === "signup" ? "Create account" : "Sign in"}
            </button>
          </form>
          <button
            type="button"
            className="auth-modal__switch"
            onClick={() => setAuthMode(authMode === "signup" ? "signin" : "signup")}
          >
            {authMode === "signup" ? "Already have an account? Sign in" : "Need an account? Sign up"}
          </button>
        </div>
      </div>
    )}
    <TopMenu/>
  </>
  );
}

export default Header;