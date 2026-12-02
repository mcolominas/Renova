import Footer from "../Footer/Footer.jsx";
import Header from "../Header/Header.jsx";

export default function PageLayout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
