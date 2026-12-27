import type { RiddleBaseProps } from "../../types/Riddle.ts";
import Loader from "../components/Loader.tsx";
import RiddleFrame from "../components/RiddleFrame.tsx";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { type Coordinates, useGeolocation } from "../hooks/useGeolocation.ts";

interface RiddleGPSViewProps extends RiddleBaseProps {
  isLoading: boolean;
  onValidateLocation: (coordinates: Coordinates) => void;
}

/**
 * Riddle solved by going to a precise place.
 */
function RiddleGPSView({
  isLoading,
  onValidateLocation,
  ...riddle
}: RiddleGPSViewProps) {
  const { error, isLocating, locate } = useGeolocation(onValidateLocation),
    { translate } = useLanguage(),
    isBusy = isLocating || isLoading;

  return (
    <RiddleFrame {...riddle}>
      <div className="riddle-actions">
        <div className="riddle-instruction">
          <i
            className="bi bi-geo-alt-fill riddle-instruction__icon"
            aria-hidden="true"
          ></i>
          <h3 className="riddle-instruction__title">
            {translate("riddle.gps.title")}
          </h3>
          <p className="riddle-instruction__text">
            {translate("riddle.gps.text")}
          </p>
        </div>

        {error && (
          <div className="alert alert-danger riddle-error" role="alert">
            {error}
          </div>
        )}

        <button
          type="button"
          className="btn-app-primary riddle-actions__submit"
          onClick={locate}
          disabled={isBusy}
        >
          <span className="btn-icon-wrapper">
            {isBusy ? (
              <Loader isSmall />
            ) : (
              <img src="/icons/check.png" className="btn-action-icon" alt="" />
            )}
          </span>
          <span>
            {isLocating
              ? translate("riddle.gps.locating")
              : translate("riddle.gps.validate")}
          </span>
        </button>
      </div>
    </RiddleFrame>
  );
}

export default RiddleGPSView;
