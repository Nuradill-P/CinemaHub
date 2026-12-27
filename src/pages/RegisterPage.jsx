import { Link } from "react-router-dom";
import Container from "../components/Container";
import Logo from "../components/Logo";
import RegisterForm from "../components/RegisterForm";
import ThemeToggle from "../components/ThemeToggle";
import useDocumentTitle from "../hooks/useDocumentTitle";
import "./RegisterPage.css";

function RegisterPage() {
  useDocumentTitle("Регистрация — CinemaHub");

  return (
    <main className="register-page" tabIndex={-1}>
      <Container>
        <header className="register-header">
          <Link className="brand" to="/">
            <Logo src="/logo.svg" altText="" width={38} height={38} />
            <span>CinemaHub</span>
          </Link>
          <div className="site-actions">
            <ThemeToggle />
            <Link className="register-home-link" to="/">На главную</Link>
          </div>
        </header>
        <div className="register-layout">
          <div className="register-art">
            <p className="register-art__brand">CinemaHub</p>
            <p>Ваше путешествие в мир японской анимации начинается здесь</p>
          </div>
          <RegisterForm />
        </div>
      </Container>
    </main>
  );
}

export default RegisterPage;
