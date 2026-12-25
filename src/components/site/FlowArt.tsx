import { LineArt } from "./LineArt";

/** The process drawing, with a shorter version for phones so it is never cropped. */
export function FlowArt() {
  return (
    <>
      <LineArt name="flow" className="band-art band-wide" stroke={3} pulses={6} fit="xMidYMid slice" />
      <LineArt name="flow-small" className="band-art band-small" stroke={3.4} pulses={4} />
    </>
  );
}
