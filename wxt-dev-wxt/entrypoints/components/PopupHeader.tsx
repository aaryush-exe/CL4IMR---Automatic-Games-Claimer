import {useStorageValue} from "@/entrypoints/hooks/useStorage.ts";
import {claimedCountLabel} from "@/entrypoints/utils/popupText.ts";
import Icon from "@/entrypoints/components/Icon.tsx";
import {t} from "@/entrypoints/utils/i18n.ts";

// Sponsor page of the developer.
const DONATE_URL = "https://github.com/sponsors/aaryush-exe";

interface PopupHeaderProps {
    // False until the popup's first storage read is back: the count stays
    // blank until then, rather than opening on "0 games claimed".
    isReady: boolean;
    // Off while a review or donation card shows: one ask at a time.
    showSponsor: boolean;
}

function PopupHeader({isReady, showSponsor}: PopupHeaderProps) {
    // Read-only and live: claim tabs count up while the popup is open. Unset
    // until the first claim.
    const counter = useStorageValue<number>("counter") ?? 0;
    // Shared with background.ts: also true during an alarm-triggered run.
    const isClaiming = useStorageValue<boolean>("isClaiming") === true;

    return (
        <header className="app-header">
            <img className="app-logo" src="/icon/48.png" alt=""/>
            <div className="app-title">
                <h1>CL4IMR</h1>
                <p>
                    {isReady && claimedCountLabel(counter)}
                    {isClaiming && <span className="app-claiming"> · {t("headerClaimingStatus")}</span>}
                </p>
            </div>
            {showSponsor && (
                <a href={DONATE_URL} className="sponsor-button" target="_blank" rel="noopener noreferrer"
                   title={t("sponsorPillTooltip")}>
                    <Icon name="heart"/> {t("sponsorPill")}
                </a>
            )}
        </header>
    );
}

export default PopupHeader;
