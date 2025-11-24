let count = 0
let colors = ["red","orange","yellow"]
$("#magic-button").click(fuction)(){
$("body").css({"background-color":color[count]})
count=count +1;
if (count==5){count == 0};
});