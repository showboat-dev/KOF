import {AcGameObject} from '../base.js';
import { controller } from '../controller/base.js';

class GameMap extends AcGameObject {
    constructor(root) {
        super();
        this.root = root;

        let $canvas = $(`<canvas width=1280 height=720 tabindex="0"></canvas>`);
        this.ctx = $canvas[0].getContext('2d');
        this.root.$kof.append($canvas);
        this.$canvas = $canvas;
        this.$canvas.focus();
        this.controller = new controller(this.$canvas)
    }
    start() {

    }
    update() {
        this.render();
    }
    render() {
        // console.log("game map");
        
        // this.ctx.fillStyle = 'black';
        // this.ctx.fillRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
        this.ctx.clearRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
    }
}
export default GameMap;