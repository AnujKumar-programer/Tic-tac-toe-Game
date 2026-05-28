let btn=document.querySelector(".btn");
let boxes=document.querySelectorAll(".box");
let para=document.querySelector(".para");
btn.addEventListener("click",()=>{
   para.innerText="";
    boxes.forEach((box) => {
        box.innerText="";
        box.style.backgroundColor="white";
        for (boxs of boxes){
            boxs.disabled=false;
            
          }
        
    })

})
let ptr=[
    [1,4,7],
    [2,5,8],
    [3,6,9],
    [1,2,3],
    [4,5,6],
    [7,8,9],
    [1,5,9],
    [3,5,7]
];
let tern0=true;

boxes.forEach((box) => {
    box.addEventListener("click",() => {
        
        if(tern0){
            box.innerText ="x";
            tern0=false;
            box.style.backgroundColor="#7d8d86";
        }
          
        else
        {
            box.innerText ="o";
            tern0=true;
            box.style.backgroundColor="#bca88d";
        }
       
      
       box.disabled=true;
       winner();
       draw();
    });
});
const draw =()=>{
    if(boxes[0].innerText!==""&&boxes[1].innerText!==""&&boxes[2].innerText!==""&&boxes[3].innerText!==""&&boxes[4].innerText!==""&&boxes[5].innerText!==""&&boxes[6].innerText!==""&&boxes[7].innerText!==""&&boxes[8].innerText!==""){
        if(para.innerText==="")
            para.innerText="Match draw";
    }

    
}
const winner = ()=>{
    for (let ptrr of ptr){
        
        let a1=boxes[ptrr[0]-1].innerText;
        let a2=boxes[ptrr[1]-1].innerText;
        let a3=boxes[ptrr[2]-1].innerText;
       
       if(a1!==""&&a2!==""&&a3!==""){ 
        if(a1===a2&&a2===a3){
           para.innerText=`Congratulation ! Winner is ${a1} `;
              for (boxs of boxes){
                boxs.disabled=true;
               
              }
              
        }}

        

    };
};