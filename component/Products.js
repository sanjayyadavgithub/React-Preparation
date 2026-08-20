// Products.js
import React, { lazy } from "react";
const InfiniteList = lazy(() => import("../InfiniteList.js"));
function Products() {
  return (
    <>
      <h2>Products Page</h2>
      <InfiniteList />
    </>
  );
}

export default Products;
