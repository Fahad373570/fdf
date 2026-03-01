function changeColor() {
    let colors = ["#fab1a0","#f4f4f4", "#dff9fb", "#ffeaa7", "#fab1a0"];
    let randomColor = colors[Math.floor(Math.random() * colors.length)];
    document.body.style.backgroundColor = randomColor;
}