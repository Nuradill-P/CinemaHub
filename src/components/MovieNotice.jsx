import Button from "./Button";

export default function MovieNotice({ children, retry }) {
  return (
    <div className="movie-notice">
      <p role="status">{children}</p>
      {retry && <Button text="Повторить" variant="outline" onClick={retry} />}
    </div>
  );
}
