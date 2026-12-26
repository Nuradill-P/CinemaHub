const emailPattern = /^[^\s@.]+(?:\.[^\s@.]+)*@(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]*[\p{L}\p{N}])?\.)+[\p{L}]{2,}$/u;

export default function validateRegistration({ name, email, password, confirmation, terms }) {
  const errors = {};

  if ([...name.trim()].length < 2) {
    errors.name = "Введите имя пользователя длиной не менее 2 символов.";
  }
  if (!emailPattern.test(email.trim())) {
    errors.email = "Введите корректный адрес электронной почты.";
  }
  if ([...password].length < 8 || !/\p{L}/u.test(password) || !/\p{Nd}/u.test(password)) {
    errors.password = "Введите не менее 8 символов, включая хотя бы одну букву и одну цифру.";
  }
  if (!confirmation) {
    errors.confirmation = "Повторите пароль.";
  } else if (confirmation !== password) {
    errors.confirmation = "Пароли должны совпадать.";
  }
  if (!terms) {
    errors.terms = "Подтвердите согласие с условиями использования.";
  }

  return errors;
}
