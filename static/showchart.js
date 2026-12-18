window.addEventListener("load", triggershowchart)

//bar color: the original crimson by default, otherwise the theme's primary color
function barColor() {
	let t = window.FitCheckTheme
	if (!t || (t.get().h === 342 && !t.get().n)) {
		return "#E30B5D"
	}
	return getComputedStyle(document.documentElement).getPropertyValue("--primary").trim()
}

//recolor the chart live when the user picks a new theme
document.addEventListener("themechange", function () {
	if (typeof CHART !== "undefined" && CHART != null) {
		CHART.data.datasets[0].backgroundColor = barColor()
		CHART.update()
	}
})
function triggershowchart() {
	//get the history if it's been saved
	let history = []
	if (localStorage.getItem("history") != null) {
		history = JSON.parse(localStorage.getItem("history"))
	}
	//SAVE DISTTANCE & TTIME
	if (DISTANCE != 0) {
		history.push({ "distance": DISTANCE, "totaltime": TOTALTIME })
	}
	history = history.slice(history.length - 4)
	localStorage.setItem("history", JSON.stringify(history))
	if (CHART != null) {
		CHART.destroy()
	}
	CHART = new Chart(
		document.getElementById("drawingg"),
		{
			type: 'bar',
			data: {
				labels: history.map(row => (row.distance / 1000).toFixed(2)+" km"),
				datasets: [
					{
						label: 'Distance',
						backgroundColor: barColor(),
						data: history.map((row) => {
							
							let seconds = (row.totaltime / 1000) % 60
							
							let minutes = row.totaltime / 60000
							let minutes_text = Math.trunc(minutes)
							let seconds_text = Math.trunc(seconds)
							if (minutes_text < 10) {
								minutes_text = "0" + minutes_text 
							}
							if (seconds_text < 10) {
								seconds_text = "0" + seconds_text
							}
							return seconds.toFixed(2)

						})
					}
				]
			},
			options:
			{
				scales:
				{
					y: {
						title:
						{ display:true,
							text: 'time (seconds)'
						}
					},
					x: {
						title:
						{ display:true,
							text: 'distance (km)'
						}
					}
				}
			}
		}
	);
}