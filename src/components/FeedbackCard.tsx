import type { Feedback } from "../../types/Feedback.ts";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { isPlural } from "../i18n/index.ts";
import { getUserAvatar } from "../services/user.ts";
import EnrollmentStars from "./EnrollmentStars.tsx";

interface FeedbackCardProps {
  enrollment: Feedback;
}

export default function FeedbackCard({ enrollment }: FeedbackCardProps) {
  const { locale, translate } = useLanguage(),
    userId: string = enrollment.user["@id"].split("/").pop() ?? "";

  return (
    <li className="feedback-card">
      <div className="feedback-card-header">
        <img
          className="feedback-card-avatar"
          src={getUserAvatar(userId)}
          alt=""
        />
        <p className="feedback-card-username">{enrollment.user.username}</p>
        <span
          className="feedback-card-stars"
          role="img"
          aria-label={translate(
            isPlural(enrollment.nbStars, locale)
              ? "feedback.starsAriaPlural"
              : "feedback.starsAria",
            { count: enrollment.nbStars },
          )}
        >
          <EnrollmentStars averageRating={enrollment.nbStars} />
        </span>
      </div>

      <p className="feedback-card-content">{enrollment.feedback}</p>
    </li>
  );
}
