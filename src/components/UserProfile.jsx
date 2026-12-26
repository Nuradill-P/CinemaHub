function UserProfile() {
  return (
    <a className="user-profile" href="/register">
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="8" r="3.25" />
        <path d="M5 20v-1.5a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4V20" />
      </svg>
      Регистрация
    </a>
  );
}

export default UserProfile;
