const client = require("./client");

async function init() {
    // Add items to the left or right side of the list.
    // await client.lpush("message", 1, 2, 3, 4);
    // await client.rpush("message", 0);

    // Read items: LRANGE uses an inclusive end index; -1 means the end.
    // const messages = await client.lrange("message", 0, -1);
    // const length = await client.llen("message");
    // const firstMessage = await client.lindex("message", 0);
    // console.log({ messages, length, firstMessage });

    // Update, remove, or keep a range of items.
    // await client.lset("message", 0, "updated");
    // await client.lrem("message", 1, "updated");
    // await client.ltrim("message", 0, 2);

    // Remove and return items from either end of the list.
    const result = await client.lpop("message");
    console.log("Result ->", result);
    // const rightResult = await client.rpop("message");
    // console.log("Right item ->", rightResult);
}

init();


