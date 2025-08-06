import { StoreContext, store } from "@/store.js";
import { Interview } from "@/interview/interview.jsx";
import styles from "./layout.module.css";

export function App() {
  return (
    <StoreContext.Provider value={{ store }}>
      <main className={styles.main}>
        <Interview />
      </main>

      <span style={{ display: "none" }}>{__COMMIT_HASH__}</span>
    </StoreContext.Provider>
  );
}

export default App;
