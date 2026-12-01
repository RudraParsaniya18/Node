function getData() {

    return new Promise((resolve) => {

        setTimeout(() => {
            resolve("Data received");
        }, 2000);

    });

}

async function showData() {

    console.log("Start");

    const result = await getData();

    console.log(result);

    console.log("End");
}

showData();

// Async: A keyword used to declare a function that returns a Promise.
// Await: A keyword that pauses execution inside an async function until a Promise settles.- Async: A keyword used to declare a function that returns a Promise.
