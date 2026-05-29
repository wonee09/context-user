import "./globals.css";
import { AuthProvider } from "../contexts/AuthContext";
import NavBar from "../components/NavBar";

export const metadata = {
  title: "User State App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <AuthProvider>
          <NavBar />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
