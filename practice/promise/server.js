const myPromise = new Promise((resolve, reject) => {

    let marks = 5;

    if (marks >= 50) {
        resolve("Congratulations! You passed.");
    } else {
        reject("Sorry! You failed.");
    }

});

myPromise
    .then((result) => {
        console.log("Success:", result);
    })
    .catch((error) => {
        console.log("Error:", error);
    });

// .then() handles a successfully resolved Promise (resolve).
// .catch() handles a rejected Promise (reject).