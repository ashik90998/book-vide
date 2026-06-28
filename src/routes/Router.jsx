import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Hompage from "../pages/hompage/hompage";
import Books from "../pages/books/books";
import Error from "../pages/ErrorPage/Error";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: MainLayout,
        children: [
            {
                index: true,
                element: <Hompage />
            },
            {
                path: "books",
                element: <Books />
            }
        ],
        errorElement: <Error />

    }
]);