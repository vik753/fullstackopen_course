import { useState } from "react";
import { PhoneBook } from "./components/PhoneBook";
import { Countries } from "./components/Countries";
import styles from "./App.module.scss";

function App() {
  const [activeTab, setActiveTab] = useState<"phonebook" | "countries">(
    "phonebook",
  );

  return (
    <div>
      <div className={styles.tabs}>
        <button
          className={`${styles.tabButton} ${activeTab === "phonebook" ? styles.active : ""}`}
          onClick={() => setActiveTab("phonebook")}
        >
          Phone Book
        </button>
        <button
          className={`${styles.tabButton} ${activeTab === "countries" ? styles.active : ""}`}
          onClick={() => setActiveTab("countries")}
        >
          Countries
        </button>
      </div>

      <div className={styles.tabContent}>
        {activeTab === "phonebook" ? <PhoneBook /> : <Countries />}
      </div>
    </div>
  );
}

export default App;
