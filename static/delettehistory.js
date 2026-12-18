let LOGGOUT = document.getElementById("logouttlink")
LOGGOUT.addEventListener("click",triggerdeletehistory)

function triggerdeletehistory()
{
	localStorage.clear()
}