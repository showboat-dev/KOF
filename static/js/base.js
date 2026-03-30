import GameMap from "./ac_game_object/game_map/base.js";
import kyo from "./ac_game_object/player/kyo.js";

class KOF {
  constructor(id) {
    this.$kof = $(`#${id}`);
    this.game_map = new GameMap(this);
    this.players = new Map();
    this.players.set(
      0,
      new kyo(this, {
        id: 0,
        x: 200,
        y: 0,
        width: 120,
        height: 200,
        color: "red",
      }),
    );
    this.players.set(
      1,
      new kyo(this, {
        id: 1,
        x: 900,
        y: 0,
        width: 120,
        height: 200,
        color: "blue",
      }),
    );
  }
}
export default KOF;
