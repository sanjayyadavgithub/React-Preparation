import "./styles.css";
import React, {
  lazy,
  Suspense,
  useState,
  useEffect,
  useLayoutEffect,
} from "react";
import { ControlledComponent } from "/ControlledComponent.js";
import { UnControlledComponent } from "/UnControlledComponent";
import { ContextApi } from "/ContextApi";
import ComponentNormat from "/ComponentNormat.js";
import PureComponent from "/PureComponent";
import ReactPortal from "/ReactPortal";
import MemoUse from "/MemoUse";
import ErrorBoundary from "/ErrorBoundary";
import CustomHook from "/CustomHook";
const Home = lazy(() => import("../../component/Home"));
const Products = lazy(() => import("../../component/Products"));
const Orders = lazy(() => import("../../component/Orders"));
const Reports = lazy(() => import("../../component/Reports"));

export default function App() {
  const [count, setCount] = useState(0);
  const [page, setPage] = useState("home");
  const updateCountPlus = () => {
    setCount(count + 1);
  };
  const updateCountMinus = () => {
    setCount(count - 1);
  };

  const fetchData = () => {
    console.log("fetch data");
  };

  useEffect(() => {
    // fetchData();
    return () => {};
  }, [count]);

  useLayoutEffect(() => {
    const height = document.getElementById("root").offsetHeight;
    const width = document.getElementById("root").offsetWidth;
    console.log("Height:", height, width);
  });

  const renderPage = () => {
    switch (page) {
      case "home":
        return <Home />;

      case "products":
        return <Products />;

      case "orders":
        return <Orders />;

      case "reports":
        return <Reports />;

      default:
        return <Home />;
    }
  };
  return (
    <div className="App">
      <ErrorBoundary>
        <div>
          <h1>My POS Application</h1>

          <nav>
            <button onClick={() => setPage("home")}>Home</button>

            <button onClick={() => setPage("products")}>Products</button>

            <button onClick={() => setPage("orders")}>Orders</button>

            <button onClick={() => setPage("reports")}>Reports</button>
          </nav>

          <hr />

          <Suspense fallback={<h2>Loading...</h2>}>{renderPage()}</Suspense>
        </div>
      </ErrorBoundary>
    </div>
  );
}
