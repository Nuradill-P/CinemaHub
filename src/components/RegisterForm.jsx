import { useState } from "react";
import validateRegistration from "./validateRegistration";

const initialForm = { name: "", email: "", password: "", confirmation: "", terms: false };
const fields = [
  { name: "name", label: "Имя пользователя", type: "text", autoComplete: "username" },
  { name: "email", label: "Электронная почта", type: "email", autoComplete: "email" },
  { name: "password", label: "Пароль", type: "password", autoComplete: "new-password" },
  { name: "confirmation", label: "Подтверждение пароля", type: "password", autoComplete: "new-password" },
];

function RegisterForm() {
  const [form, setForm] = useState(initialForm);
  const [touched, setTouched] = useState({});
  const [visiblePasswords, setVisiblePasswords] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const errors = validateRegistration(form);
  const isValid = Object.keys(errors).length === 0;

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
    setIsSubmitted(false);
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  }

  function togglePassword(name) {
    setVisiblePasswords((current) => ({ ...current, [name]: !current[name] }));
  }

  function resetForm() {
    setForm(initialForm);
    setTouched({});
    setVisiblePasswords({});
    setIsSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!isValid) return;
    resetForm();
    setIsSubmitted(true);
  }

  const termsError = touched.terms && errors.terms;

  return (
    <section className="register-content">
      <div className="register-intro">
        <h1>Регистрация</h1>
        <p>Демонстрационная форма CinemaHub.</p>
      </div>

      <form className="register-form" onSubmit={handleSubmit} noValidate>
        <div className="register-fields">
          {fields.map(({ name, label, type, autoComplete }) => {
            const id = `register-${name}`;
            const error = touched[name] && errors[name];
            const isPassword = type === "password";
            const isVisible = visiblePasswords[name];
            const toggleLabel = isVisible ? "Скрыть" : "Показать";

            return (
              <div className="register-field" key={name}>
                <label htmlFor={id}>{label}</label>
                <div className={isPassword ? "register-password" : undefined}>
                  <input
                    id={id}
                    name={name}
                    type={isVisible ? "text" : type}
                    autoComplete={autoComplete}
                    required
                    value={form[name]}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${id}-error` : undefined}
                  />
                  {isPassword && (
                    <button
                      className="register-password-toggle"
                      type="button"
                      aria-label={`${toggleLabel} ${name === "password" ? "пароль" : "подтверждение пароля"}`}
                      onClick={() => togglePassword(name)}
                    >
                      {toggleLabel}
                    </button>
                  )}
                </div>
                {error && <p className="field-error" id={`${id}-error`} role="alert">{error}</p>}
              </div>
            );
          })}
        </div>

        <div className="register-consent">
          <label className="register-option" htmlFor="register-terms">
            <input
              id="register-terms"
              name="terms"
              type="checkbox"
              required
              checked={form.terms}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(termsError)}
              aria-describedby={termsError ? "register-terms-help register-terms-error" : "register-terms-help"}
            />
            <span>Я принимаю условия использования</span>
          </label>
          <p id="register-terms-help">Используйте форму для учебной демонстрации с вымышленными данными.</p>
          {termsError && <p className="field-error" id="register-terms-error" role="alert">{termsError}</p>}
        </div>

        <div className="register-actions">
          <button className="register-submit" type="submit" disabled={!isValid}>Зарегистрироваться</button>
          <button className="register-reset" type="button" onClick={resetForm}>Сбросить</button>
        </div>
        <p className="registration-success" role="status">
          {isSubmitted ? "Демонстрационная форма успешно заполнена. Учётная запись не создана." : ""}
        </p>
      </form>
    </section>
  );
}

export default RegisterForm;
