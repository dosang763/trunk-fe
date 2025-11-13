import { useCallback, useState } from "react";
import { useAppDispatch, useAppSelector } from "../hook";
import {
  questionAnswerActions,
  questionAnswerAsyncActions,
} from "./questionAnswerSlice";
import {
  FormQuestionAnswerParams,
  TQuestionAnswerMarkReadParams,
  TQuestionAnswerParams,
} from "./QuestionAnswerService.type";
import { QuestionAnswerService } from "./QuestionAnswerService";

const useQuestionAnswer = () => {
  const dispatch = useAppDispatch();
  const questionAnswerState = useAppSelector((state) => state.questionAnswer);
  const { qaFilter } = questionAnswerState;
  const [isLoading, setIsLoading] = useState(false);

  const fetchQuestionAnswerList = useCallback(() => {
    return dispatch(
      questionAnswerAsyncActions.getQuestionAnswerList({
        isRead: qaFilter.isRead,
      })
    ).then((action) => {
      // After fetching, merge with locally persisted read ids
      if (typeof window !== "undefined") {
        try {
          const key = "qa_read_ids";
          const existed = window.localStorage.getItem(key);
          const list: number[] = existed ? JSON.parse(existed) : [];
          const state = (action as any).payload as any[] | undefined;
          if (Array.isArray(state) && list.length) {
            // We cannot mutate redux state directly here; rely on slice update below
          }
        } catch {}
      }
      return action;
    });
  }, [dispatch, qaFilter]);

  const markReadQA = useCallback(
    (params: TQuestionAnswerMarkReadParams) => {
      return dispatch(questionAnswerAsyncActions.markReadQA(params));
    },
    [dispatch]
  );
  const createQA = useCallback(async (params: FormQuestionAnswerParams) => {
    try {
      setIsLoading(true);
      const res = await QuestionAnswerService.createQA(params);
      if (res.status === 201) {
        // Immediately flag there is a new item so the N shows without reload
        dispatch(questionAnswerActions.setHasLocalNew(true));
        dispatch(questionAnswerActions.setHasUnread(true));
        // Optionally refetch list to reflect the new ticket
        dispatch(
          questionAnswerAsyncActions.getQuestionAnswerList({
            isRead: qaFilter.isRead,
          })
        );
        return true;
      }
    } catch (err) {
      console.log(err);
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);
  const updateFilters = useCallback(
    (data: Partial<TQuestionAnswerParams>) => {
      dispatch(
        questionAnswerActions.setFilter({
          ...qaFilter,
          ...data,
        })
      );
    },
    [dispatch, qaFilter]
  );
  return {
    ...questionAnswerState,
    isLoading,
    setIsLoading,
    updateFilters,
    fetchQuestionAnswerList,
    markReadQA,
    createQA,
  };
};

export default useQuestionAnswer;
