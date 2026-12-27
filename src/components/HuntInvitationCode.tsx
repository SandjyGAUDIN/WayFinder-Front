import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext.ts";
import { copyToClipboard } from "../utils/global.ts";

interface HuntInvitationCodeProps {
  code: string;
}

export default function HuntInvitationCode({ code }: HuntInvitationCodeProps) {
  const { translate } = useLanguage(),
    [isCopied, setIsCopied] = useState<boolean>(false);

  return (
    <div className="hunt-code">
      <div className="hunt-code-content">
        <span className="hunt-code-label">{translate("hunt.code.label")}</span>
        <span className="hunt-code-value">{code}</span>
      </div>

      <button
        type="button"
        className="hunt-code-copy"
        onClick={() => {
          copyToClipboard(code);
          setIsCopied(true);
        }}
      >
        <i
          className={isCopied ? "bi bi-check-lg" : "bi bi-clipboard"}
          aria-hidden="true"
        ></i>
        <span>
          {translate(isCopied ? "hunt.code.copied" : "hunt.code.copy")}
        </span>
      </button>
    </div>
  );
}
