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
    );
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
        //show message success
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
