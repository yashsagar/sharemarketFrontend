import { ErrorBoundary } from "react-error-boundary";
import { RouterProvider } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import router from "./router";

function App() {
  return (
    <>
      <ToastContainer />
      <ErrorBoundary fallback={<div>Something went wrong.</div>}>
        <RouterProvider router={router} />
      </ErrorBoundary>
    </>
  );
}

export default App;
