var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Vehicle = /** @class */ (function () {
    function Vehicle(name, speed, id) {
        this.name = name;
        this.speed = speed;
        this.id = id;
    }
    Vehicle.prototype.slowDown = function (amount) {
        this.speed = Math.max(0, this.speed - amount);
    };
    Vehicle.prototype.speedUp = function (amount) {
        this.speed += amount;
    };
    Vehicle.prototype.showSpeed = function () {
        console.log("Current speed: ".concat(this.speed));
    };
    return Vehicle;
}());
var Bicycle = /** @class */ (function (_super) {
    __extends(Bicycle, _super);
    function Bicycle(name, speed, id, gear) {
        var _this = _super.call(this, name, speed, id) || this;
        _this.gear = gear;
        return _this;
    }
    Bicycle.prototype.showInfo = function () {
        console.log("Name: ".concat(this.name));
        console.log("Speed: ".concat(this.speed));
        console.log("ID: ".concat(this.id));
        console.log("Gear: ".concat(this.gear));
    };
    return Bicycle;
}(Vehicle));
var bike = new Bicycle("Mountain Bike", 15, "B123", 21);
bike.showInfo();
bike.speedUp(5);
bike.showSpeed();
bike.slowDown(8);
bike.showSpeed();
