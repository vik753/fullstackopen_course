export const ErrorComponent = ({ error }: { error: string }) => {
  return (
    <div
      style={{
        color: "red",
        width: "fit-content",
        margin: "auto",
        marginTop: "50vh",
        fontSize: "20px",
      }}
    >
      {error}
    </div>
  );
};
