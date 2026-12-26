import Container from "../components/Container";
import Logo from "../components/Logo";
import RegisterForm from "../components/RegisterForm";
import "./RegisterPage.css";

function RegisterPage() {
  return (
    <main className="register-page">
      <Container>
        <header className="register-header">
          <a className="brand" href="/">
            <Logo src="/logo.svg" altText="" width={38} height={38} />
            <span>CinemaHub</span>
          </a>
          <a className="register-home-link" href="/">На главную</a>
        </header>
        <RegisterForm />
      </Container>
    </main>
  );
}

export default RegisterPage;
