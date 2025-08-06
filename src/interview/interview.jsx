import { Show, For, useContext } from 'solid-js';
import { i18n } from "@/i18n/index.js";
import { StoreContext } from "@/store.js";
import {
  someAnswers,
  getQuestion,
  isComplete,
  questions,
  answers,
  check,
  next,
  yes
} from "@/store.js";
import styles from "./interview.module.css";

export function Interview() {
  const { store } = useContext(StoreContext);

  return (
    <>
      <main className={styles.main}>
        <Show
          when={isComplete()}
          fallback={
            <div>
              <h1 className={styles.question}>{i18n.t(getQuestion().id)}</h1>

              <br />

              <button onClick={() => { yes() }}>{i18n.t("interface.yes")}</button>

              <button onClick={() => { next() }}>{i18n.t("interface.no")}</button>
            </div>
          }
        >
          <div>
            <h1>{i18n.t("interface.advice")}</h1>

            <div className={styles.answers}>
              <Show when={someAnswers()} fallback={
                <span className={styles.answer}>{i18n.t("answers.silence")}</span>
              }>
                <For each={answers}>
                  {(answer) =>
                    <Show when={check(answer)}>
                      <span className={styles.answer}>{i18n.t(answer.id)}</span>

                      <br />
                    </Show>
                  }
                </For>
                </Show>
            </div>
          </div>
        </Show>
      </main>
    </>
  );
};
