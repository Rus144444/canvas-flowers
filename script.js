class Flower  {
    constructor (context, centerX, centerY, radius, numPetals, color) {
        this.context = context;
        this.centerX = centerX;
        this.centerY = centerY;
        this.radius = radius;
        this.numPetals = numPetals;
        this.color = color;
    }   

    draw(){
        const context = this.context;
        context.beginPath();

        for(let n = 0; n < this.numPetals; n += 1){
            const theta1 = ((Math.PI * 2) / this.numPetals) * (n + 1);
            const theta2 = ((Math.PI * 2) / this.numPetals) * (n);
        
            const x1 = (this.radius * Math.sin(theta1)) + this.centerX;
            const y1 = (this.radius * Math.cos(theta1)) + this.centerY;
            const x2 = (this.radius * Math.sin(theta2)) + this.centerX;
            const y2 = (this.radius * Math.cos(theta2)) + this.centerY;

            context.moveTo(this.centerX, this.centerY);
            context.bezierCurveTo(x1, y1, x2, y2, this.centerX, this.centerY);
        }

        context.closePath();
        context.fillStyle = this.color;
        context.fill();
        context.beginPath();
        context.arc(this.centerX, this.centerY, this.radius / 5, 0,2 * Math.PI, false);
        context.fillStyle = "yellow";
        context.fill();
    }
}

window.addEventListener("load", function(){
        const canvas = document.getElementById("myCanvas");
        const context = canvas.getContext("2d");

        context.beginPath();
        context.rect(0, 0, canvas.width, canvas.height);
        const grd = context.createLinearGradient(0, 0, canvas.width, canvas.height);
        grd.addColorStop(0, "#1ede70");
        grd.addColorStop(0, "#00a747");
        context.fillStyle = grd;
        context.fill();

        const colorArray = [];
        colorArray.push("red");
        colorArray.push("orange");
        colorArray.push("blue");
        colorArray.push("purple");

        const numFlowers = 50;

        for(let n = 0; n < numFlowers; n += 1){
            const centerX = Math.random() * canvas.width;
            const centerY = Math.random()  * canvas.height;
            const radius = (Math.random() * 25) + 25;
            const colorIndex = Math.round(Math.random() * (colorArray.length - 1));

            const thisFlower = new Flower(context, centerX, centerY, radius, 5, colorArray[colorIndex]);
            thisFlower.draw();
        }

    }
)