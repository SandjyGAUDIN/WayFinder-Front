import { type SubmitEvent, useState } from "react";
import type { RiddleBaseProps, RiddleChoice } from "../../types/Riddle.ts";
import Loader from "../components/Loader.tsx";
import RiddleFrame from "../components/RiddleFrame.tsx";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { isPlural, type Locale, type TranslationKey } from "../i18n/index.ts";

interface RiddleQCMViewProps extends RiddleBaseProps {
  answersCount: number;
  choices: RiddleChoice[];
  isLoading: boolean;
  onSubmit: (choiceIds: string[]) => void;
  question: string;
}

function getQcmHintKey(
  answersCount: number,
  selectedCount: number,
  locale: Locale,
): TranslationKey {
  if (!isPlural(answersCount, locale)) {
    return "riddle.qcm.hint";
  }

  return isPlural(selectedCount, locale)
    ? "riddle.qcm.hintPluralSelected"
    : "riddle.qcm.hintPlural";
}

/**
 * Riddle answered by picking one or several choices (A, B, C, D...).
 */
function RiddleQCMView({
  answersCount,
  choices,
  isLoading,
  onSubmit,
  question,
  ...riddle
}: RiddleQCMViewProps) {
  const { locale, translate } = useLanguage(),
    [selectedIds, setSelectedIds] = useState<string[]>([]),
    canSubmit = selectedIds.length === answersCount,
    hintKey = getQcmHintKey(answersCount, selectedIds.length, locale),
    legendKey = isPlural(answersCount, locale)
      ? "riddle.qcm.legendPlural"
      : "riddle.qcm.legend",
    toggleChoice = (choiceId: string) => {
      setSelectedIds((current) => {
        if (current.includes(choiceId)) {
          return current.filter((id) => id !== choiceId);
        }

        // Single answer: picking another choice replaces the previous one
        if (answersCount === 1) {
          return [choiceId];
        }

        // Maximum reached: ignore additional picks
        if (current.length >= answersCount) {
          return current;
        }

        return [...current, choiceId];
      });
    },
    handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (canSubmit) {
        onSubmit(selectedIds);
      }
    };

  return (
    <RiddleFrame {...riddle} question={question}>
      <form className="riddle-actions" onSubmit={handleSubmit}>
        <p className="riddle-choices-hint" aria-live="polite">
          {translate(hintKey, {
            selected: selectedIds.length,
            total: answersCount,
          })}
        </p>

        <fieldset className="riddle-choices">
          <legend className="visually-hidden">
            {translate(legendKey, { count: answersCount })}
          </legend>

          {choices.map((choice, index) => (
            <label key={choice.id} className="riddle-choice">
              <input
                type="checkbox"
                name="riddle-choice"
                className="riddle-choice__input"
                value={choice.id}
                checked={selectedIds.includes(choice.id)}
                onChange={() => {
                  toggleChoice(choice.id);
                }}
              />
              <span className="riddle-choice__radio" aria-hidden="true"></span>
              <span className="riddle-choice__content">
                <span className="riddle-choice__text">{choice.text}</span>
                <span className="riddle-choice__label">
                  {translate("riddle.qcm.choiceLabel", {
                    letter: String.fromCharCode(65 + index),
                  })}
                </span>
              </span>
            </label>
          ))}
        </fieldset>

        <button
          type="submit"
          className="btn-app-primary riddle-actions__submit"
          disabled={!canSubmit || isLoading}
        >
          <span className="btn-icon-wrapper">
            {isLoading ? (
              <Loader isSmall />
            ) : (
              <img src="/icons/check.png" className="btn-action-icon" alt="" />
            )}
          </span>
          <span>{translate("common.submit")}</span>
        </button>
      </form>
    </RiddleFrame>
  );
}

export default RiddleQCMView;
