export subclass Square {
    constructor (length,color="green",filled=true){
        this.lenght= length;
        this.color = color;
        this.filled = filled;
    }
    toString(){
        return `Square: width = ${this.width}, lenght = ${this.lenght}, color = ${this.color}, filled = ${this.filled}`;
    }
    getSide() {
    return this.width * this.length;
  }

  setSide() {
    return 2 * (this.width + this.length);
  }
}
