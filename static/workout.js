let starting = document.getElementById("starting...")
let ending = document.getElementById("ending...")
let starttime = 0
let endtime = 0
let timer = document.getElementById("timer")
let intervalId = 0

 // Listeners
starting.addEventListener("click",triggerstarttimer )
ending.addEventListener("click",triggerendtimer)
function triggerendtimer()
{
	//TO DO: STOP DA TIMER
	clearInterval(intervalId)
	starting.disabled=false
	starting.classList.remove("opacity-50")
	starting.classList.add("opacity-100")
	TOTALTIME = endtime-starttime

	    //distanceee
    let h1 = document.getElementById("kilooo")
    h1.innerText = (DISTANCE/1000).toFixed(2)
    console.log(DISTANCE)
     

    //steppppss
    let H1 = document.getElementById("stepzz")
    H1.innerText = Math.floor((DISTANCE/1000)*1300)

    //caloryyy
    let H_one = document.getElementById("caloryyyss")
    H_one.innerText = ((((DISTANCE/1000)*1300)*37)/1000).toFixed(2)

	//min per km
    let H_ONE = document.getElementById("min/kmm")
    H_ONE.innerText = ((TOTALTIME/60000)/(DISTANCE/1000)).toFixed(2)
    console.log("")
	triggershowchart()

	let h_One = document.getElementById("qualityyy")
	let progresssor = document.getElementById("progresscacol")
	let feedback = document.getElementById("howcha doin?")
	let paraggg = document.getElementById("pp")

	if((DISTANCE/1000)>15)
	{
		paraggg.innerText = "Perfectoo, youre doing so well!! Keep it up !!"
		feedback.innerText = "Excellent !!"
		h_One.innerText = 100 + "%"
		progresssor.className =""
		progresssor.className ="w-[100px] h-[100px] bg-[conic-gradient(#FF5C89_100%,#FDC3D1_0)] rounded-full flex flex-col justify-center items-center"
	}
	else if((DISTANCE/1000)>10)
	{
		paraggg.innerText = "Your almost there, great effort though !!"
		feedback.innerText = "Goodd"
		h_One.innerText = 75 + "%"
		progresssor.className =""
		progresssor.className ="w-[100px] h-[100px] bg-[conic-gradient(#FF5C89_75%,#FDC3D1_0)] rounded-full flex flex-col justify-center items-center"
	}
	else if((DISTANCE/1000)>5)
	{ 
		paraggg.innerText = "You got this, a little more effort will put you right on track"
		feedback.innerText = "Average"
		h_One.innerText = 50 + "%"
		progresssor.className =""
		progresssor.className ="w-[100px] h-[100px] bg-[conic-gradient(#FF5C89_50%,#FDC3D1_0)] rounded-full flex flex-col justify-center items-center"
	}
	else if((DISTANCE/1000)>1)
	{
		paraggg.innerText = "More training can help you reach full potential"
		feedback.innerText = "You can do better next time"
		h_One.innerText = 25 + "%"
		progresssor.className =""
		progresssor.className ="w-[100px] h-[100px] bg-[conic-gradient(#FF5C89_25%,#FDC3D1_0)] rounded-full flex flex-col justify-center items-center"
	}
}




function triggertimerchange()
{
 	endtime=Date.now()
 	console.log(endtime-starttime)
 	let totaltime = endtime-starttime
 	let seconds = (totaltime/1000)%60
 	let minutes = totaltime/60000
 	let minutes_text = Math.trunc(minutes)
 	let seconds_text = Math.trunc(seconds)
 	if(minutes_text<10) 
 	{
 		minutes_text="0"+minutes_text 
 	}
 	if(seconds_text<10)
 	{
 		seconds_text="0"+seconds_text
 	}
 	timer.innerText = minutes_text+":"+seconds_text
}
function triggerstarttimer()
{
	console.log("Start button is clickeddd!!!")
	//Saving the current time
	starttime=Date.now()
	intervalId = setInterval(triggertimerchange,1000)
	starting.disabled=true
	starting.classList.remove("opacity-100")
	starting.classList.add("opacity-50")

}





