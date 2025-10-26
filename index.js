//function showMessage(){
  //alert(`Hello World`);
//}
//showMessage();
  
//let side = 4;

//draw_box();

//function draw_box(){
  //let str = "";
  //for (let i = 0; i < side; i++){
    //for (let j = 0; j < side; j++){
      //str += "* ";
    //}
    //console.log(str)
    //str = "";
  //}
//}
  

function convert_metr(num){
  let metr4 = num * 1000;
  return metr4;
}
  

function Main(){
  let km = +prompt("Введіть скільки km : ");
  let metr = convert_metr(km);
  alert(metr);
}

Main();