const myButton = document.getElementById('button')

function changeText(myButton) {
	if ((myButton.textContent === 'not toggled text')) {
		myButton.textContent = 'toggled text'
	}
    else {
        myButton.textContent = 'not toggled text'
    }
}

function changeClass(myButton) {
	myButton.classList.toggle('hidden')
}

function isClass(myButton) {
	if (!myButton.classList.contains('hidden')) {
		console.log('yes')
	} else {
		console.log('false')
	}
}

function changeColor(myButton) {
	if (myButton.classList.contains('hidden')) {
		document.body.style.backgroundColor = 'red'
	} else {
		document.body.style.backgroundColor = 'green'
	}
}

myButton.addEventListener('click', function () {
	changeText(myButton)
	changeClass(myButton)
	isClass(myButton)
	changeColor(myButton)
})
