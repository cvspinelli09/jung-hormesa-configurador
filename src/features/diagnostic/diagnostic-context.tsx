'use client';

import { createContext, useCallback, useContext, useMemo, useReducer } from 'react';

import { questions } from '@/data/questions';
import { trackEvent } from '@/lib/analytics';
import { DIAGNOSTIC_STEP_IDS, EMPTY_DIAGNOSTIC_ANSWERS, type DiagnosticAnswers } from '@/types/diagnostic';

export const TOTAL_STEPS = DIAGNOSTIC_STEP_IDS.length;

type WizardState = {
  answers: DiagnosticAnswers;
  currentStepIndex: number;
  completed: boolean;
};

const initialState: WizardState = {
  answers: EMPTY_DIAGNOSTIC_ANSWERS,
  currentStepIndex: 0,
  completed: false,
};

type Action =
  | { type: 'SET_SINGLE'; stepIndex: number; value: string }
  | { type: 'TOGGLE_MULTI'; stepIndex: number; value: string }
  | { type: 'GO_TO_STEP'; stepIndex: number }
  | { type: 'NEXT' }
  | { type: 'BACK' }
  | { type: 'COMPLETE' }
  | { type: 'RESTART' };

function reducer(state: WizardState, action: Action): WizardState {
  switch (action.type) {
    case 'SET_SINGLE': {
      const question = questions[action.stepIndex];
      return {
        ...state,
        answers: { ...state.answers, [question.id]: action.value },
      };
    }
    case 'TOGGLE_MULTI': {
      const question = questions[action.stepIndex];
      const current = (state.answers[question.id] as string[] | undefined) ?? [];
      const exists = current.includes(action.value);
      const next = exists ? current.filter((v) => v !== action.value) : [...current, action.value];
      return {
        ...state,
        answers: { ...state.answers, [question.id]: next },
      };
    }
    case 'GO_TO_STEP':
      return { ...state, currentStepIndex: action.stepIndex };
    case 'NEXT':
      return {
        ...state,
        currentStepIndex: Math.min(state.currentStepIndex + 1, TOTAL_STEPS - 1),
      };
    case 'BACK':
      return { ...state, currentStepIndex: Math.max(state.currentStepIndex - 1, 0) };
    case 'COMPLETE':
      return { ...state, completed: true };
    case 'RESTART':
      return initialState;
    default:
      return state;
  }
}

type DiagnosticContextValue = {
  answers: DiagnosticAnswers;
  currentStepIndex: number;
  totalSteps: number;
  completed: boolean;
  currentQuestion: (typeof questions)[number];
  isFirstStep: boolean;
  isLastStep: boolean;
  isCurrentStepAnswered: boolean;
  setSingleAnswer: (value: string) => void;
  toggleMultiAnswer: (value: string) => void;
  goToStep: (stepIndex: number) => void;
  goNext: () => void;
  goBack: () => void;
  complete: () => void;
  restart: () => void;
};

const DiagnosticContext = createContext<DiagnosticContextValue | null>(null);

export function DiagnosticProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const currentQuestion = questions[state.currentStepIndex];

  const isCurrentStepAnswered = useMemo(() => {
    const value = state.answers[currentQuestion.id];
    if (Array.isArray(value)) return value.length > 0;
    return Boolean(value);
  }, [state.answers, currentQuestion.id]);

  const setSingleAnswer = useCallback(
    (value: string) => dispatch({ type: 'SET_SINGLE', stepIndex: state.currentStepIndex, value }),
    [state.currentStepIndex]
  );

  const toggleMultiAnswer = useCallback(
    (value: string) => dispatch({ type: 'TOGGLE_MULTI', stepIndex: state.currentStepIndex, value }),
    [state.currentStepIndex]
  );

  const goToStep = useCallback((stepIndex: number) => dispatch({ type: 'GO_TO_STEP', stepIndex }), []);

  const goNext = useCallback(() => {
    dispatch({ type: 'NEXT' });
    trackEvent('diagnostic_step_completed', { step: currentQuestion.id });
  }, [currentQuestion.id]);

  const goBack = useCallback(() => dispatch({ type: 'BACK' }), []);

  const complete = useCallback(() => {
    dispatch({ type: 'COMPLETE' });
    trackEvent('diagnostic_completed', {});
  }, []);

  const restart = useCallback(() => dispatch({ type: 'RESTART' }), []);

  const value: DiagnosticContextValue = {
    answers: state.answers,
    currentStepIndex: state.currentStepIndex,
    totalSteps: TOTAL_STEPS,
    completed: state.completed,
    currentQuestion,
    isFirstStep: state.currentStepIndex === 0,
    isLastStep: state.currentStepIndex === TOTAL_STEPS - 1,
    isCurrentStepAnswered,
    setSingleAnswer,
    toggleMultiAnswer,
    goToStep,
    goNext,
    goBack,
    complete,
    restart,
  };

  return <DiagnosticContext.Provider value={value}>{children}</DiagnosticContext.Provider>;
}

export function useDiagnostic(): DiagnosticContextValue {
  const ctx = useContext(DiagnosticContext);
  if (!ctx) {
    throw new Error('useDiagnostic deve ser usado dentro de <DiagnosticProvider>.');
  }
  return ctx;
}
