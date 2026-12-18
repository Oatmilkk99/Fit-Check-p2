let passc = document.getElementById("nahhyoushouldseeme")
passc.addEventListener("click",seemee)

function seemee()
{
	let passput = document.getElementById("youshouldseeme")
	if(passput.type=="password")
	{
		passput.type="text"
	}
	else if(passput.type=="text")
	{
		passput.type="password"
	}

}

