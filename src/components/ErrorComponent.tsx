import styles from "./ErrorComponent.module.scss";

export const ErrorComponent = ({ error }: { error: string }) => {
  return <div className={styles.error}>{error}</div>;
};
