export default function Cinema() {
  return (
    <>
      <dialog id="cinema" aria-labelledby="cinema-title">
        <div className="cinema-head">
          <h2 id="cinema-title">Above the blue</h2>
          <button id="exit-cinema" aria-label="Close film">
            <svg>
              <use href="#i-close" />
            </svg>
          </button>
        </div>{" "}
        <div className="player" id="player">
          <div className="player-stage">
            <video
              id="film"
              playsInline
              preload="none"
              aria-label="Above the blue"
              aria-describedby="film-description"
            />
            <button
              className="player-cover"
              type="button"
              aria-label="Play Above the blue"
            >
              <span className="cover-art" />
              <span className="cover-title">
                <small id="cover-genre">SPACE DOCUMENTARY</small>
                <strong id="cover-name">Above the blue</strong>
              </span>
              <span className="round cover-play">
                <svg>
                  <use href="#i-play" />
                </svg>
              </span>
            </button>
          </div>
          <div className="controls">
            <button
              type="button"
              className="control-icon toggle"
              aria-label="Play"
            >
              <svg>
                <use href="#i-play" />
              </svg>
            </button>
            <span className="time" id="elapsed">
              0:00
            </span>
            <input
              id="seek"
              type="range"
              min="0"
              max="10"
              defaultValue="0"
              step=".05"
              aria-label="Playback position"
              aria-valuetext="0 minutes 0 seconds"
            />
            <span className="time" id="duration">
              0:10
            </span>
            <button
              className="control-icon expand"
              type="button"
              aria-label="Enter fullscreen"
            >
              <svg>
                <use href="#i-max" />
              </svg>
            </button>
          </div>
        </div>
        <p id="film-description">
          Earth’s cloud cover curves toward the dark edge of space. Silent
          motion study.
        </p>
      </dialog>
    </>
  );
}
