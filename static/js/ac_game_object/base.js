let AC_GAME_OBJECTS = [];

class AcGameObject {
    constructor() {
        AC_GAME_OBJECTS.push(this);
        this.has_called_start = false; // 是否执行过start函数
        this.timedelta = 0; // 当前帧距离上一帧的时间间隔，单位毫秒
    }

    start() { // 只会在第一帧执行
    }

    update() { // 每一帧都执行
    }

    destroy() { // 销毁对象

        for (let i = 0; i < AC_GAME_OBJECTS.length; i++) {
            if (AC_GAME_OBJECTS[i] === this) {
                AC_GAME_OBJECTS.splice(i, 1);
                break;
            }
        }
    }
}

let last_timestamp;

let AC_GAME_ANIMATION = function(timestamp) {

    for (let i = 0; i < AC_GAME_OBJECTS.length; i++) {
        let obj = AC_GAME_OBJECTS[i];
        if (!obj.has_called_start) {
            obj.start();
            obj.has_called_start = true;
        } else if (last_timestamp !== undefined) {
            obj.timedelta = timestamp - last_timestamp;
        }
        // 每帧都绘制；若只在 else 里 update，第一帧不会 render
        obj.update();
    }

    last_timestamp = timestamp;

    requestAnimationFrame(AC_GAME_ANIMATION);
}   

requestAnimationFrame(AC_GAME_ANIMATION);
export {AcGameObject};