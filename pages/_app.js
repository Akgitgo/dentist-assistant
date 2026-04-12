import "../styles/globals.css";
import { AuthProvider } from "../utils/AuthContext";
import { Toaster } from "react-hot-toast";

export default function App({ Component, pageProps }) {
  return (
    <AuthProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#1c2537",
            color: "#f1f5f9",
            border: "1px solid rgba(255,255,255,0.1)",
            fontFamily: "'Cabinet Grotesk', system-ui, sans-serif",
            fontSize: "13px",
            fontWeight: "500",
            borderRadius: "12px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
          },
          success: {
            iconTheme: { primary: "#10b981", secondary: "#0d1117" },
          },
          error: {
            iconTheme: { primary: "#ef4444", secondary: "#0d1117" },
          },
        }}
      />
      <Component {...pageProps} />
    </AuthProvider>
  );
}
