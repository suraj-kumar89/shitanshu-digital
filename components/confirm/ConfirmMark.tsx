/** The animated green tick used on the confirmation pages. */
export default function ConfirmMark() {
  return (
    <div className="halo">
      <svg className="cmk" viewBox="0 0 100 100" aria-hidden="true">
        <circle className="ring" cx="50" cy="50" r="44" pathLength={1} />
        <path className="chk" d="M30 51.5 L44 65 L71 37" pathLength={1} />
      </svg>
    </div>
  );
}
