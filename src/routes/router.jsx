import { createBrowserRouter } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import Home from "../pages/Home";
import AllPets from "../pages/AllPets";
import PetDetails from "../pages/PetDetails";
import Login from "../pages/Login";
import Register from "../pages/Register";
import NotFound from "../pages/NotFound";

import DashboardHome from "../pages/dashboard/DashboardHome";
import AddPet from "../pages/dashboard/AddPet";
import MyListings from "../pages/dashboard/MyListings";
import MyRequests from "../pages/dashboard/MyRequests";
import EditPet from "../pages/dashboard/EditPet";
import Wishlist from "../pages/dashboard/Wishlist";

import PrivateRoute from "./PrivateRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "pets", element: <AllPets /> },
      {
        path: "pets/:id",
        element: (
          <PrivateRoute>
            <PetDetails />
          </PrivateRoute>
        ),
      },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      { index: true, element: <DashboardHome /> },
      { path: "add-pet", element: <AddPet /> },
      { path: "my-listings", element: <MyListings /> },
      { path: "my-requests", element: <MyRequests /> },
      { path: "edit-pet/:id", element: <EditPet /> },
      { path: "wishlist", element: <Wishlist /> },
    ],
  },
  { path: "*", element: <NotFound /> },
]);
