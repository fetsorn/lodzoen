import { createContext } from "solid-js";
import { createStore, produce } from 'solid-js/store';

export const answerPause = "answers.pause";
export const answerLook = "answers.look";
export const answerBreathe = "answers.breathe";
export const answerHug = "answers.hug";
export const answerProtect = "answers.protect";
export const answerLove = "answers.love";
export const answerSilence = "answers.silence"

export const questionLost = "questions.lost";
export const questionShock = "questions.shock";
export const questionOpressed = "questions.opressed";
export const questionHumiliated = "questions.humiliated";
export const questionAfraid = "questions.afraid";
export const questionRevolting = "questions.revolting";
export const questionAbandoned = "questions.abandoned";
export const questionRejected = "questions.rejected";
export const questionSilence = "questions.silence";

export const StoreContext = createContext();

export const [store, setStore] = createStore({
  counter: 0,
  score: {
    [answerPause]: 0,
    [answerLook]: 0,
    [answerBreathe]: 0,
    [answerHug]: 0,
    [answerProtect]: 0,
    [answerLove]: 0
  },
});

export function reset() {
  setStore({
    counter: 0,
    score: {
      [answerPause]: 0,
      [answerLook]: 0,
      [answerBreathe]: 0,
      [answerHug]: 0,
      [answerProtect]: 0,
      [answerLove]: 0
    },
  })
}

export const answers = [
  { threshold: 1, id: answerPause },
  { threshold: 1, id: answerLook },
  { threshold: 3, id: answerBreathe },
  { threshold: 3, id: answerHug },
  { threshold: 3, id: answerProtect },
  { threshold: 3, id: answerLove }
]

function bump(score, id) {
  score[id] += 1
};

export const questions = [
  {
    id: questionLost,
    action: (score) => bump(score, answerPause)
  },
  {
    id: questionShock,
    action: (score) => bump(score, answerLook)
  },
  {
    id: questionOpressed,
    action: (score) => {
      bump(score, answerBreathe)
      bump(score, answerHug)
    }
  },
  {
    id: questionHumiliated,
    action: (score) => {
      bump(score, answerBreathe)
      bump(score, answerProtect)
    }
  },
  {
    id: questionAfraid,
    action: (score) => {
      bump(score, answerBreathe);
      bump(score, answerLove);
    }
  },
  {
    id: questionRevolting,
    action: (score) => {
      bump(score, answerProtect);
      bump(score, answerLove);
    }
  },
  {
    id: questionAbandoned,
    action: (score) => {
      bump(score, answerHug);
      bump(score, answerProtect);
    }
  },
  {
    id: questionRejected,
    action: (score) => {
      bump(score, answerHug);
      bump(score, answerLove);
    }
  },
]

export function getQuestion() {
  const silence = { id: questionSilence, action: (score) => score };

  return questions[store.counter] ?? silence;
}

export function next() {
  setStore("counter", store.counter + 1);
}

export function yes() {
  setStore("score", produce(getQuestion().action));

  next();
}

export function isComplete() {
  return store.counter >= questions.length;
}

export function check(answer) {
  return store.score[answer.id] >= answer.threshold
}

export function someAnswers() {
  return answers.find((answer) => check(answer)) !== undefined
}
