import { useState } from "react";

const initialForm = {
  name: "",
  email: "",
  password: "",
  age: "",
  country: "",
  gender: "",
  skills: [],
  about: "",
};

const skillOptions = ["HTML", "CSS", "JavaScript", "React"];

function getFieldError(field, form) {
  if (field === "name" && !form.name.trim()) return "Введите имя.";
  if (field === "email") {
    if (!form.email.trim()) return "Введите email.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return "Введите корректный email.";
  }
  if (field === "password" && form.password.length < 6) {
    return "Пароль должен содержать минимум 6 символов.";
  }
  if (field === "age" && (!form.age || Number(form.age) < 18)) {
    return "Возраст должен быть не меньше 18 лет.";
  }
  if (field === "country" && !form.country) return "Выберите страну.";
  if (field === "gender" && !form.gender) return "Выберите пол.";
  if (field === "skills" && form.skills.length === 0) {
    return "Выберите хотя бы один навык.";
  }
  return "";
}

function validateForm(form) {
  return ["name", "email", "password", "age", "country", "gender", "skills"]
    .reduce((nextErrors, field) => {
      const error = getFieldError(field, form);
      if (error) nextErrors[field] = error;
      return nextErrors;
    }, {});
}

function RegisterForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    let nextForm;
    if (type === "checkbox" && name === "skills") {
      const skills = checked
        ? [...form.skills, value]
        : form.skills.filter((skill) => skill !== value);
      nextForm = { ...form, skills };
    } else {
      nextForm = { ...form, [name]: value };
    }
    setForm(nextForm);

    setErrors((currentErrors) => {
      if (!currentErrors[name]) return currentErrors;
      const error = getFieldError(name, nextForm);
      const nextErrors = { ...currentErrors };
      if (error) nextErrors[name] = error;
      else delete nextErrors[name];
      return nextErrors;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateForm(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      const { password, ...details } = form;
      setSubmittedData({
        ...details,
        name: details.name.trim(),
        email: details.email.trim(),
        passwordMask: "•".repeat(password.length),
      });
      setIsSubmitted(true);
    } else {
      setIsSubmitted(false);
      setSubmittedData(null);
    }
  };

  const handleReset = () => {
    setForm({ ...initialForm, skills: [] });
    setErrors({});
    setSubmittedData(null);
    setIsSubmitted(false);
  };

  return (
    <section className="register-content">
      <div className="register-intro">
        <p className="register-eyebrow">CINEMAHUB COMMUNITY</p>
        <h1>Создать аккаунт</h1>
        <p>Зарегистрируйтесь, чтобы делиться впечатлениями о фильмах.</p>
      </div>

      <form className="register-form" onSubmit={handleSubmit} noValidate>
        <div className="register-fields">
          <label className="register-field" htmlFor="register-name">
            Имя <span aria-hidden="true">*</span>
            <input id="register-name" name="name" type="text" autoComplete="name" value={form.name} onChange={handleChange} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "error-name" : undefined} />
            {errors.name && <small className="field-error" id="error-name" role="alert">{errors.name}</small>}
          </label>

          <label className="register-field" htmlFor="register-email">
            Email <span aria-hidden="true">*</span>
            <input id="register-email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "error-email" : undefined} />
            {errors.email && <small className="field-error" id="error-email" role="alert">{errors.email}</small>}
          </label>

          <label className="register-field" htmlFor="register-password">
            Пароль <span aria-hidden="true">*</span>
            <input id="register-password" name="password" type="password" autoComplete="new-password" value={form.password} onChange={handleChange} aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "error-password" : undefined} />
            {errors.password && <small className="field-error" id="error-password" role="alert">{errors.password}</small>}
          </label>

          <label className="register-field" htmlFor="register-age">
            Возраст <span aria-hidden="true">*</span>
            <input id="register-age" name="age" type="number" min="18" value={form.age} onChange={handleChange} aria-invalid={Boolean(errors.age)} aria-describedby={errors.age ? "error-age" : undefined} />
            {errors.age && <small className="field-error" id="error-age" role="alert">{errors.age}</small>}
          </label>

          <label className="register-field" htmlFor="register-country">
            Страна <span aria-hidden="true">*</span>
            <select id="register-country" name="country" value={form.country} onChange={handleChange} aria-invalid={Boolean(errors.country)} aria-describedby={errors.country ? "error-country" : undefined}>
              <option value="">Выберите страну</option>
              <option value="Казахстан">Казахстан</option>
              <option value="Кыргызстан">Кыргызстан</option>
              <option value="Россия">Россия</option>
              <option value="Узбекистан">Узбекистан</option>
              <option value="Другая">Другая</option>
            </select>
            {errors.country && <small className="field-error" id="error-country" role="alert">{errors.country}</small>}
          </label>
        </div>

        <fieldset className="register-choice-group" aria-describedby={errors.gender ? "error-gender" : undefined}>
          <legend>Пол <span aria-hidden="true">*</span></legend>
          <div className="register-options">
            {["Мужской", "Женский", "Не указывать"].map((gender) => (
              <label className="register-option" key={gender}>
                <input type="radio" name="gender" value={gender} checked={form.gender === gender} onChange={handleChange} />
                {gender}
              </label>
            ))}
          </div>
          {errors.gender && <small className="field-error" id="error-gender" role="alert">{errors.gender}</small>}
        </fieldset>

        <fieldset className="register-choice-group" aria-describedby={errors.skills ? "error-skills" : undefined}>
          <legend>Навыки <span aria-hidden="true">*</span></legend>
          <div className="register-options">
            {skillOptions.map((skill) => (
              <label className="register-option" key={skill}>
                <input type="checkbox" name="skills" value={skill} checked={form.skills.includes(skill)} onChange={handleChange} />
                {skill}
              </label>
            ))}
          </div>
          {errors.skills && <small className="field-error" id="error-skills" role="alert">{errors.skills}</small>}
        </fieldset>

        <label className="register-field" htmlFor="register-about">
          О себе
          <textarea id="register-about" name="about" rows="4" value={form.about} onChange={handleChange} placeholder="Расскажите о любимых фильмах или о себе" />
        </label>

        <div className="register-actions">
          <button className="register-submit" type="submit">Зарегистрироваться</button>
          <button className="register-reset" type="button" onClick={handleReset}>Сбросить</button>
        </div>
      </form>

      {isSubmitted && submittedData && (
        <section className="registration-result" aria-live="polite">
          <p className="registration-success" role="status">Форма успешно отправлена</p>
          <h2>Данные пользователя</h2>
          <dl>
            <div><dt>Имя</dt><dd>{submittedData.name}</dd></div>
            <div><dt>Email</dt><dd>{submittedData.email}</dd></div>
            <div><dt>Пароль</dt><dd>{submittedData.passwordMask}</dd></div>
            <div><dt>Возраст</dt><dd>{submittedData.age}</dd></div>
            <div><dt>Страна</dt><dd>{submittedData.country}</dd></div>
            <div><dt>Пол</dt><dd>{submittedData.gender}</dd></div>
            <div><dt>Навыки</dt><dd>{submittedData.skills.join(", ")}</dd></div>
            <div><dt>О себе</dt><dd>{submittedData.about || "Не указано"}</dd></div>
          </dl>
          <button className="register-reset" type="button" onClick={handleReset}>Очистить форму</button>
        </section>
      )}
    </section>
  );
}

export default RegisterForm;
