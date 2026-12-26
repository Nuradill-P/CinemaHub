import { Link } from "react-router-dom";
import Container from "../components/Container";
import Logo from "../components/Logo";
import RegisterForm from "../components/RegisterForm";
import ThemeControl from "../components/ThemeControl";
import "./RegisterPage.css";

function RegisterPage() {
  return (
    <main className="register-page" tabIndex={-1}>
      <Container>
        <header className="register-header">
          <Link className="brand" to="/">
            <Logo src="/logo.svg" altText="" width={38} height={38} />
            <span>CinemaHub</span>
          </Link>
          <div className="site-actions">
            <ThemeControl />
            <Link className="register-home-link" to="/">На главную</Link>
          </div>
        </header>
        <RegisterForm />
      </Container>
    </main>
  );
}

export default RegisterPage;
