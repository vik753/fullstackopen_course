import styles from "./Message.module.scss";

export type MessageType = {
  message: string;
  type: "positive" | "negative";
};

export const Message = ({ message, type }: MessageType) => {
  return <div className={`${styles.message} ${styles[type]}`}>{message}</div>;
};
