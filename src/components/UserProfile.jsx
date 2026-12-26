import PropTypes from "prop-types";

/**
 * Профиль пользователя в шапке / боковой панели.
 * Props: user — объект { name, avatarUrl, role, email }
 */
function UserProfile({ user }) {
  const { name, avatarUrl, role, email } = user;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <img
        src={avatarUrl}
        alt={name}
        width={36}
        height={36}
        style={{ borderRadius: "50%" }}
      />
      <div>
        <div>{name}</div>
        <small>
          {role} · {email}
        </small>
      </div>
    </div>
  );
}

UserProfile.propTypes = {
  user: PropTypes.shape({
    name: PropTypes.string.isRequired,
    avatarUrl: PropTypes.string.isRequired,
    role: PropTypes.string,
    email: PropTypes.string,
  }).isRequired,
};

export default UserProfile;
