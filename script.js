//your JS code here. If required.
const form = document.getElementById("userForm");
const ageInput = document.getElementById("age");
const nameInput = document.getElementById("name");

form.addEventListener("submit", (e) => {
	e.preventDefault();

	const ageValue = ageInput.value.trim();
	const nameValue = nameInput.value.trim();

	if (ageValue === "" || nameValue === "") {
		alert("Please enter valid details.");
		return;
	}

	const age = Number(ageValue);

	new Promise((resolve, reject) => {
		setTimeout(() => {
			if (age > 18) {
				resolve(`Welcome, ${nameValue}. You can vote.`);
			} else {
				reject(`Oh sorry ${nameValue}. You aren't old enough.`);
			}
		}, 4000);
	})
		.then((message) => {
			alert(message);
		})
		.catch((error) => {
			alert(error);
		});
});