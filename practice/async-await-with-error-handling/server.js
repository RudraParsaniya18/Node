function getData() {

    return new Promise((resolve, reject) => {

        let success = false;

        if (success) {
            resolve("Data received");
        } else {
            reject("Something went wrong");
        }

    });

}

async function showData() {

    try {
        const result = await getData();
        console.log(result);

    } catch (error) {
        console.log("Error:", error);
    }

}

showData();