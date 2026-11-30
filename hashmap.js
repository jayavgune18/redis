const client = require("./client");

async function init() {
    const res1 = await client.hset("bike:1", {
        model: "Deimos",
        brand: "Ergonom",
        type: "Enduro bikes",
        price: 4972,
    });
    console.log("Fields added ->", res1);

    const model = await client.hget("bike:1", "model");
    const price = await client.hget("bike:1", "price");
    const bike = await client.hgetall("bike:1");
    console.log({ model, price, bike });

    const exists = await client.hexists("bike:1", "brand");
    const fields = await client.hkeys("bike:1");
    const values = await client.hvals("bike:1");
    const fieldCount = await client.hlen("bike:1");
    console.log({ exists, fields, values, fieldCount });

    // Update a field, increment a numeric field, or remove a field.
    // await client.hset("bike:1", "type", "Mountain bikes");
    // await client.hincrby("bike:1", "price", 100);
    // await client.hdel("bike:1", "type");
}

init().catch((error) => {
    console.error("Failed to run hash example:", error);
    process.exitCode = 1;
});
