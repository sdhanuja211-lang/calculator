var input= document.querySelector("input")
function  val(a){
    input.value +=a
    

}
function clearInput(){ // we created the function to clear the display
    input.value = "0";
}
function del(){  //function delete
  input.value=input.value.slice(0,input.value.length-1) //to delete the input by using length-1 it will delete the value 1 by 1

}
function final(){ 
    input.value =eval(input.value) // to evaluate the  functanality and display the final output
}