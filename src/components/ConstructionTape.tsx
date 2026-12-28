import tapeImg from "../assets/under_construction-tape.png";
import "./ConstructionTape.css";

export function ConstructionTape() {
  return (
    <div className="tape-overlay" aria-hidden="true">
      <div
        className="tape-strip tape-strip-left"
        style={{ backgroundImage: `url(${tapeImg})` }}
      />
      <div
        className="tape-strip tape-strip-right"
        style={{ backgroundImage: `url(${tapeImg})` }}
      />
    </div>
  );
}
