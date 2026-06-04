import { RouterProvider } from 'react-router-dom';
import { router } from './routes';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './index.css';
import { useNativeApp } from './context/NativeAppContext';

function App() {
  const { statusBarHeight } = useNativeApp();
  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        draggable
        pauseOnHover
        theme="light"
        style={{ top: `calc(${statusBarHeight ?? 0}px + 12px)`, padding: "0 16px" }}
      />
      <div className="app-container">
        <RouterProvider router={router} />
      </div>
    </>
  );
}

export default App;
