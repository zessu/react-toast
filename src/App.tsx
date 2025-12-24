import { ToastContextProvider } from "./toastContext";
import { Home } from "./Home";

import "./index.css";

export function App() {
  return (
    <ToastContextProvider>
      <div className="bg-black">
        <Home />
      </div>
    </ToastContextProvider>
  );
}

export default App;
