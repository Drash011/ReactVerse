import { createBrowserRouter } from "react-router";
import App from "../App";
import HomePage from "../Pages/HomePage";
import AddProduct from "../Pages/AddProduct";
import EditProduct from "../Pages/EditProduct";
import DetailProduct from "../Pages/DetailPage";
import ViewProduct from "../Pages/ViewProduct";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        path: "home",
        Component: HomePage,
      },
      {
        path: "add-product",
        Component: AddProduct,
      },
      {
        path: "view-product",
        Component: ViewProduct,
      },
      {
        path: "edit-product/:productId",
        Component: EditProduct,
      },
      {
        path: "detail-product/:productId",
        Component: DetailProduct,
      },
    ],
  },
]);
