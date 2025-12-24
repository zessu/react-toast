import React, { useState, useContext, createContext } from "react";
import { ToastComponent } from "./ToastComponent";

type toastMessage = "error" | "success" | "warning" | "information";

export type Toast = {
  message: string;
  id: string;
  toastType: toastMessage;
};

export type ToastContextType = {
  addToast: (message: string, msgType?: toastMessage) => void;
  removeToast: (id: string) => void;
};

export const ToastContext = createContext<ToastContextType | undefined>(
  undefined,
);

export const ToastContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (
    message: string,
    toastType: toastMessage = "information",
  ) => {
    const toastId = `${Math.random() * 1000}`;
    const newMessage: Toast = {
      id: toastId,
      message,
      toastType,
    };

    setToasts((prev) => [...prev, newMessage]);

    setTimeout(() => removeToast(toastId), 5000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <div className="fixed top-2 right-2 z-10 flex flex-col gap-3">
        {" "}
        {toasts.map((toast) => (
          <ToastComponent toast={toast} onClose={() => removeToast(toast.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToastContext = () => {
  const context = useContext(ToastContext);

  if (!context) throw new Error("toast context not provided yet");

  return context;
};
