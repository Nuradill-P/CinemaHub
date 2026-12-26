import Container from "../components/Container";
import Logo from "../components/Logo";
import RegisterForm from "../components/RegisterForm";
import "./RegisterPage.css";

function RegisterPage() {
  return (
    <main className="register-page">
      <Container>
        <header className="register-header">
          <a href="/" aria-label="CinemaHub — главная">
            <Logo src="/logo.svg" altText="CinemaHub" width={36} height={36} />
          </a>
          <a className="register-home-link" href="/">На главную</a>
        </header>
        <RegisterForm />
      </Container>
    </main>
  );
}

export default RegisterPage;
