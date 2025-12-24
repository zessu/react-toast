import { useToastContext } from "./toastContext";

export function Home() {
  const { addToast } = useToastContext();

  return (
    <div className="flex flex-row gap-2 justify-center items-center h-screen">
      <button
        className="bg-green-50 p-2 text-green-800 border-green-500 rounded-md cursor-pointer"
        onClick={() => {
          addToast("Success", "success");
        }}
      >
        Success
      </button>
      <button
        className="bg-red-50 p-2 text-red-800 border-red-500 rounded-md cursor-pointer"
        onClick={() => addToast("Error Toast", "error")}
      >
        Error
      </button>
      <button
        className="bg-yellow-50 p-2 text-yellow-800 border-yellow-500 rounded-md cursor-pointer"
        onClick={() => addToast("Warning Toast", "warning")}
      >
        Warning
      </button>
      <button
        className="bg-blue-50 p-2 text-blue-800 border-blue-500 rounded-md cursor-pointer"
        onClick={() => addToast("Information Toast", "information")}
      >
        Information
      </button>
    </div>
  );
}
