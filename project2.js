const Base_URL="https://api.frankfurter.app/latest?from=USD&to=EUR,INR";
let dropdown=document.querySelectorAll(".dropdown select");

for(select of dropdown){
    for (currcode in countryList){
      let newOption=document.createElement("option");
      newOption.innerText=currcode;
      newOption.value=currcode;
      if(select.name==="from" && currcode==="USD"){
        newOption.selected="selected";
      }else if(select.name==="to" && currcode==="INR"){
        newOption.selected="selected";
      }
      select.append(newOption);
    } 
    select.addEventListener("change",(evt)=>{
        updateflag(evt.target);
        
    })
}
const updateflag=(element)=>{
   let currcode=element.value;
   let countryCode=countryList[currcode];
   let newsrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
   let img=element.parentElement.querySelector("img");
   img.src=newsrc;
    
};


async function getRate(enteredValue){
  try{
    console.log(enteredValue);
   let fromselect=document.querySelector("select[name=from]");
   let fromValue=fromselect.value;

   let toselect=document.querySelector("select[name=to]");
   let toValue=toselect.value;

   let rate=await fetch(`https://api.frankfurter.app/latest?from=${fromValue}&to=${toValue}`);
   if(!rate.ok){
    let msg=document.getElementById("msg");
    msg.innerHTML=""
    let newp=document.createElement("p");
    newp.textContent=`your entered ${fromValue} to ${toValue} is not possible try Other`;
    msg.append(newp);
    return;
   }
   let amt=await rate.json();
   if(amt.rates && amt.rates[toValue]!==undefined){
    let ExchangeValue=enteredValue*amt.rates[toValue];
    let msg=document.getElementById("msg");
    msg.innerHTML=""
    let newp=document.createElement("p");
    newp.textContent=` ${enteredValue} ${fromValue} to ${toValue} =${ExchangeValue} `;
    msg.append(newp);


    
   }else{
    let msg=document.getElementById("msg");
    msg.innerHTML=""
    let newp=document.createElement("p");
    newp.textContent=`your entered ${fromValue} to ${toValue} is not possible`;
    msg.append(newp)
    console.log(`your entered ${fromValue} to ${toValue} is not possible`);
   }
   
  }
  catch(err){
    
    console.log(err);
  }
}

let btn=document.querySelector("button");
btn.addEventListener("click",()=>{
  event.preventDefault();
 let input=document.querySelector("input[type=number]");
  let enteredValue=input.value;
  input.value=enteredValue;
  getRate(enteredValue);
 
});