import "./App.css";
import { BrowserRouter as Router } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AppRoutes from "./routes/AppRoutes";
import { registerLicense } from "@syncfusion/ej2-base";
import FloatingAIAssistant from "./components/AI/FloatingAIAssistant";

registerLicense(
  "Ngo9BigBOggjHTQxAR8/V1JEaF1cWWhAYVJ+WmFZfVtgdVVMZVVbQH5PMyBoS35Rc0VrWHZfcHFcQ2JeUUR+VEFd"
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
        <FloatingAIAssistant />
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
