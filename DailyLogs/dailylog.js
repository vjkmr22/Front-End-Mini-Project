//select plus, add-data, overlay
var plus = document.getElementById("plus");
const addData = document.querySelector(".add-data");
const overlay=document.querySelector(".overlay");

plus.addEventListener('click',()=>{
  addData.style.display = "block";
  overlay.style.display = "block";
  
});

//select text, date
const text = document.getElementById("text");
const date = document.querySelector("#date");
const container1 = document.querySelector(".container1");
const addbtn = document.getElementById("add-btn");

addbtn.addEventListener("click",(event)=>{
  event.preventDefault();

//default form date is yy/mm/dd to change the format to DD/MM/YY
  const dateSplit = date.value.split("-");
  const dateFormat = `${dateSplit[2]}-${dateSplit[1]}-${dateSplit[0]}`;

// to check the fields are not empty
  if(date.value==="" || text.value ===""){ alert("please fill all fields befor add !!!");return}

// create empty div to store user input
  const addForm = document.createElement("div");
  addForm.setAttribute("class","container2")
  addForm.innerHTML =`<h1>${dateFormat}</h1>
        <P>${text.value}</P>
        <button onclick="delbtn(event)">Delete</button>`
  container1.appendChild(addForm);
  date.value="";
  text.value="";
  addData.style.display = "none";
  overlay.style.display = "none";
});

//select cancel

const cnlbtn = document.getElementById("cnl-btn");
cnlbtn.addEventListener("click",(event)=>{
  event.preventDefault();
  date.value="";
  text.value="";
  addData.style.display = "none";
  overlay.style.display = "none";
})

function delbtn(event){
  event.target.parentElement.remove();
}