import Player from "./base.js";
import { GIF } from "../../utils/gif.js";

export default class Kof extends Player {
  constructor(root, info) {
    super(root, info);
    this.animations = new Map();
    this.init_animations();
  }
  init_animations() {
    // Backend usually serves assets at `/static/...`.
    // If you open `templates/index.html` directly via Live Server, the effective base is `/templates/`,
    // so assets need to be resolved via `../static/...` instead.
    const static_prefix = window.location.pathname
      .replace(/\\/g, "/")
      .includes("/templates/")
      ? ".."
      : "";

    let offsets = [0, -22, -22, -140, 0, 0, 0];
    let outer = this;
    for (let i = 0; i < 7; i++) {
      let gif = GIF();
      gif.load(`${static_prefix}/static/images/player/kyo/${i}.gif`);
      this.animations.set(i, {
        gif: gif,
        frame_cnt: 0,
        frame_rate: 5,
        offset_y: offsets[i],
        loaded: false,
        scale: 2,
      });
      gif.onload = function () {
        let obj = outer.animations.get(i);
        obj.frame_cnt = gif.frames.length;
        obj.loaded = true;

        if (i == 3) {
          obj.frame_rate = 7;
        }
      };
    }
  }
}
