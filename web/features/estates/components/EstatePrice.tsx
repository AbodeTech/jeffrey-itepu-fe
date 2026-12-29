import { Fragment } from "react";

/**
 * Neither Agrandir nor Delight carries U+20A6, so the naira sign is drawn here to sit with
 * Agrandir Bold's N: cap height, stem weight and two bars through the waist.
 */
function NairaSign() {
  return (
    <svg
      role="img"
      aria-label="₦"
      viewBox="0 0 76 70"
      fill="currentColor"
      className="inline-block h-[0.72em] w-auto align-baseline"
      style={{ marginRight: "0.06em" }}
    >
      <rect x="9" y="0" width="13" height="70" />
      <rect x="54" y="0" width="13" height="70" />
      <polygon points="9,0 23,0 67,70 53,70" />
      <rect x="0" y="23" width="76" height="7" />
      <rect x="0" y="39" width="76" height="7" />
    </svg>
  );
}

/** Renders a price string, swapping every ₦ for the drawn sign so it never falls back to a system face. */
export function EstatePrice({ value }: { value: string }) {
  const parts = value.split("₦");
  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {index > 0 ? <NairaSign /> : null}
          {part}
        </Fragment>
      ))}
    </>
  );
}
