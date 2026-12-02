import { useEffect, useRef } from "react";
import AlpanaMotif from "../components/decorations/AlpanaMotif";
import PaanLeaf from "../components/decorations/PaanLeaf";
import { formatDate, wedding } from "../data/wedding";

export default function EnvelopeIntro({ onOpen }) {
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => {
      if (element?.open) element.close();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="envelope-intro"
      aria-label="Open the wedding invitation"
      onCancel={(event) => {
        event.preventDefault();
        onOpen();
      }}
    >
      <div className="intro-wash" aria-hidden="true" />
      <AlpanaMotif className="intro-alpana" color={wedding.design.red} />
      <PaanLeaf className="intro-leaf" />
      <div className="envelope-stage" data-envelope>
        <div className="envelope-back" />
        <div className="invitation-letter" data-letter>
          <span className="letter-rule" />
          <p className="eyebrow">A wedding invitation</p>
          <p className="letter-script">With joy in our hearts</p>
          <h1>
            {wedding.couple.bride}
            <span>&</span>
            {wedding.couple.groom}
          </h1>
          <p className="letter-date">{formatDate(wedding.dates.wedding)}</p>
          <AlpanaMotif className="letter-mark" color={wedding.design.gold} />
        </div>
        <div className="envelope-pocket" />
        <div className="envelope-flap" data-flap />
        <span className="ribbon ribbon-horizontal" data-ribbon />
        <span className="ribbon ribbon-vertical" data-ribbon />
        <span className="ribbon-knot" data-knot aria-hidden="true" />
        <span className="envelope-seal" aria-hidden="true">
          {wedding.couple.bride[0]}
          <span>&</span>
          {wedding.couple.groom[0]}
        </span>
      </div>
      <div className="intro-copy">
        <span className="eyebrow">A little note, sealed with love</span>
        <button className="open-invitation" onClick={onOpen}>
          <span>Open your invitation</span>
          <span className="button-arrow" aria-hidden="true">
            &rarr;
          </span>
        </button>
        <span className="intro-hint">Tap to begin</span>
      </div>
    </dialog>
  );
}
