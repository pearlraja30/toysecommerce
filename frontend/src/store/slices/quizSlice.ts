import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type { Quiz, QuizQuestion } from '../../types';

interface QuizState {
    quizzes: Quiz[];
    currentQuiz: Quiz | null;
    currentQuestion: QuizQuestion | null;
    userAnswers: Record<number, number>;
    score: number | null;
    loading: boolean;
    error: string | null;
}

const initialState: QuizState = {
    quizzes: [],
    currentQuiz: null,
    currentQuestion: null,
    userAnswers: {},
    score: null,
    loading: false,
    error: null,
};

const quizSlice = createSlice({
    name: 'quiz',
    initialState,
    reducers: {
        fetchQuizzesStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchQuizzesSuccess: (state, action: PayloadAction<Quiz[]>) => {
            state.loading = false;
            state.quizzes = action.payload;
        },
        fetchQuizzesFailure: (state, action: PayloadAction<string>) => {
            state.loading = false;
            state.error = action.payload;
        },
        setCurrentQuiz: (state, action: PayloadAction<Quiz>) => {
            state.currentQuiz = action.payload;
            state.currentQuestion = action.payload.questions[0];
            state.userAnswers = {};
            state.score = null;
        },
        setCurrentQuestion: (state, action: PayloadAction<QuizQuestion>) => {
            state.currentQuestion = action.payload;
        },
        submitAnswer: (state, action: PayloadAction<{ questionId: number; answer: number }>) => {
            state.userAnswers[action.payload.questionId] = action.payload.answer;
        },
        setScore: (state, action: PayloadAction<number>) => {
            state.score = action.payload;
        },
        resetQuiz: (state) => {
            state.currentQuiz = null;
            state.currentQuestion = null;
            state.userAnswers = {};
            state.score = null;
        },
    },
});

export const {
    fetchQuizzesStart,
    fetchQuizzesSuccess,
    fetchQuizzesFailure,
    setCurrentQuiz,
    setCurrentQuestion,
    submitAnswer,
    setScore,
    resetQuiz,
} = quizSlice.actions;

export default quizSlice.reducer;
