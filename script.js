function changecolor(){
    let colors=["lightblue","lightgreen","orange","lightpink","lightyellow"];
    let randomindex=Math.floor(Math.random()*colors.length);
    document.body.style.backgroundColor=colors[randomindex]
}