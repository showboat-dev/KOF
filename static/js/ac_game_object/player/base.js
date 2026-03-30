import { AcGameObject } from "../base.js";

class Player extends AcGameObject {
  constructor(root, info) {
    super();

    this.root = root;
    this.id = info.id;
    this.x = info.x;
    this.y = info.y;
    this.width = info.width;
    this.height = info.height;
    this.color = info.color;
    this.direction = 1;
    this.vx = 0;
    this.vy = 0;
    this.speedx = 400;
    this.speedy = 1000;
    this.gravity = 50;
    this.ctx = this.root.game_map.ctx;
    this.pressed_keys = this.root.game_map.controller.pressed_keys;
    this.status = 3;
    this.frame_current_cnt = 0;
  }
  start() {}
  update_control() {
    let w, a, d, space;
    if (this.id === 0) {
      w = this.pressed_keys.has("w");
      d = this.pressed_keys.has("d");
      a = this.pressed_keys.has("a");
      space = this.pressed_keys.has(" ");
    } else {
      w = this.pressed_keys.has("ArrowUp");
      a = this.pressed_keys.has("ArrowLeft");
      d = this.pressed_keys.has("ArrowRight");
      space = this.pressed_keys.has("Enter");
    }
    if (this.status === 0 || this.status === 1) {
      if (space) {
        this.status = 4;
        this.vx = 0;
        this.frame_current_cnt = 0;
      } else if (w) {
        if (d) {
          this.vx = this.speedx;
        } else if (a) {
          this.vx = -this.speedx;
        } else {
          this.vx = 0;
        }
        this.vy = -this.speedy;
        this.status = 3;
      } else if (d) {
        this.vx = this.speedx;
        this.status = 1;
      } else if (a) {
        this.vx = -this.speedx;
        this.status = 1;
      } else {
        this.vx = 0;
        this.status = 0;
      }
    }
  }
  update_move() {
    if (this.status === 3) {
      this.vy += this.gravity;
    }
    this.x += (this.vx * this.timedelta) / 1000;
    this.y += (this.vy * this.timedelta) / 1000;
    if (this.y > 450) {
      this.y = 450;
      this.vy = 0;
      this.status = 0;
    }
    if (this.x < 0) {
      this.x = 0;
    } else if (this.x + this.width > this.root.game_map.$canvas.width()) {
      this.x = this.root.game_map.$canvas.width() - this.width;
    }
  }
  update_direction() {
    const players = this.root.players;

    let p0 = null,
      p1 = null;

    if (Array.isArray(players)) {
      p0 = players[0];
      p1 = players[1];
    } else if (players instanceof Map) {
      for (const p of players.values()) {
        if (!p) continue;
        if (p.id === 0) p0 = p;
        else if (p.id === 1) p1 = p;
      }
    }

    if (p0 && p1) {
      const me = this.id === 0 ? p0 : p1;
      const you = this.id === 0 ? p1 : p0;

      console.log("玩家1：" + p0.x + "玩家2：" + p1.x);
      this.direction = me.x < you.x ? 1 : -1;
    }
  }
  update() {
    this.update_control();
    this.update_move();
    this.update_direction();
    this.render();
  }
  render() {
    // 攻击动画需要在播放到最后一帧后回到待机，否则会一直循环。
    // 注意：k 的计算用了取模，会导致攻击动画天然“循环”，所以必须额外判断是否结束。
    this.ctx.fillStyle = "blue";
    this.ctx.fillRect(this.x, this.y, this.width, this.height);

    if (this.id == 0) {
      this.ctx.fillStyle = "red";
      this.ctx.fillRect(this.x + 200, this.y + 40, 20, 20);
    } else {
      this.ctx.fillStyle = "red";
      this.ctx.fillRect(this.x + this.width - 200, this.y + 40, 20, 20);
    }

    if (this.status === 4) {
      const obj = this.animations.get(4);
      if (obj && obj.loaded) {
        const attackFrame = Math.floor(this.frame_current_cnt / obj.frame_rate);
        if (attackFrame >= obj.frame_cnt) {
          this.status = 0;
          this.frame_current_cnt = 0;
        }
      }
    }

    let status = this.status;
    if (this.status == 1 && this.direction * this.vx < 0) {
      status = 2;
    }
    let obj = this.animations.get(status);
    if (obj && obj.loaded) {
      if (this.direction > 0) {
        let k = parseInt(
          (this.frame_current_cnt / obj.frame_rate) % obj.frame_cnt,
        );
        let image = obj.gif.frames[k].image;
        this.ctx.drawImage(
          image,
          this.x,
          this.y + obj.offset_y,
          image.width * obj.scale,
          image.height * obj.scale,
        );
      } else {
        this.ctx.save();
        this.ctx.scale(-1, 1);
        this.ctx.translate(-this.root.game_map.$canvas.width(), 0);

        let k = parseInt(
          (this.frame_current_cnt / obj.frame_rate) % obj.frame_cnt,
        );
        let image = obj.gif.frames[k].image;

        this.ctx.drawImage(
          image,
          this.root.game_map.$canvas.width() - this.x - this.width,
          this.y + obj.offset_y,
          image.width * obj.scale,
          image.height * obj.scale,
        );
        this.ctx.restore();
      }
    }
    this.frame_current_cnt++;
  }
}
export default Player;
