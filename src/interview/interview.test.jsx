import { describe, expect, test, beforeEach } from "vitest";
import { render, fireEvent } from '@solidjs/testing-library';
import { StoreContext, store, setStore, reset,
    answerPause,
    answerLook,
    answerBreathe,
    answerHug,
    answerProtect,
    answerLove,
       } from "@/store.js";
import { Interview } from './interview.jsx';
import { i18n } from "@/i18n/index.js";

i18n.locale("en");

describe('<Interview>', () => {
  afterEach(() => {
    reset()
  });

  test('it will render a question', () => {
    const { getByPlaceholderText, getByText } = render(() =>
      <StoreContext.Provider value={{ store }}>
        <Interview />
      </StoreContext.Provider>
    );

    expect(getByText(/\?/)).toBeInTheDocument();

    expect(getByText('yes')).toBeInTheDocument();

    expect(getByText('no')).toBeInTheDocument();
  });

  test('it will increment counter', () => {
    const { getByPlaceholderText, getByText } = render(() =>
      <StoreContext.Provider value={{ store }}>
        <Interview />
      </StoreContext.Provider>
    );

    fireEvent.click(getByText('yes'));

    expect(store.counter).toEqual(1);

    fireEvent.click(getByText('no'));

    expect(store.counter).toEqual(2);
  });

  test('it will increment score', () => {
    const { getByPlaceholderText, getByText } = render(() =>
      <StoreContext.Provider value={{ store }}>
        <Interview />
      </StoreContext.Provider>
    );

    fireEvent.click(getByText('yes'));

    expect(store.score).toEqual({
      [answerPause]: 1,
      [answerLook]: 0,
      [answerBreathe]: 0,
      [answerHug]: 0,
      [answerProtect]: 0,
      [answerLove]: 0
    })

    fireEvent.click(getByText('yes'));

    expect(store.score).toEqual({
      [answerPause]: 1,
      [answerLook]: 1,
      [answerBreathe]: 0,
      [answerHug]: 0,
      [answerProtect]: 0,
      [answerLove]: 0
    })

    fireEvent.click(getByText('yes'));

    expect(store.score).toEqual({
      [answerPause]: 1,
      [answerLook]: 1,
      [answerBreathe]: 1,
      [answerHug]: 1,
      [answerProtect]: 0,
      [answerLove]: 0
    })

    fireEvent.click(getByText('yes'));

    expect(store.score).toEqual({
      [answerPause]: 1,
      [answerLook]: 1,
      [answerBreathe]: 2,
      [answerHug]: 1,
      [answerProtect]: 1,
      [answerLove]: 0
    })

    fireEvent.click(getByText('yes'));

    expect(store.score).toEqual({
      [answerPause]: 1,
      [answerLook]: 1,
      [answerBreathe]: 3,
      [answerHug]: 1,
      [answerProtect]: 1,
      [answerLove]: 1
    })

    fireEvent.click(getByText('yes'));

    expect(store.score).toEqual({
      [answerPause]: 1,
      [answerLook]: 1,
      [answerBreathe]: 3,
      [answerHug]: 1,
      [answerProtect]: 2,
      [answerLove]: 2
    })

    fireEvent.click(getByText('yes'));

    expect(store.score).toEqual({
      [answerPause]: 1,
      [answerLook]: 1,
      [answerBreathe]: 3,
      [answerHug]: 2,
      [answerProtect]: 3,
      [answerLove]: 2
    })

    fireEvent.click(getByText('yes'));

    expect(store.score).toEqual({
      [answerPause]: 1,
      [answerLook]: 1,
      [answerBreathe]: 3,
      [answerHug]: 3,
      [answerProtect]: 3,
      [answerLove]: 3
    })

    expect(getByText("Advice")).toBeInTheDocument();
  });
});
