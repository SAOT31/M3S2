// 1. OBJECT CREATION
console.log("--- Creating my Product object ---")

// I use const to ensure the object reference doesn't change by mistake.
// I define the basic properties of my product.
const product = {
    id: 101,
    name: "RGB Mechanical Keyboard",
    price: 120.50
}

// I print it to confirm it was created correctly.
console.log("Product created:", product)


// 2. THE SET (To avoid duplicates)
console.log("\n--- Testing the Set (Unique Data) ---")

// I create a Set and put repeated numbers on purpose (10 and 30)
// to check if it removes them automatically.
const numberSet = new Set([10, 20, 30, 30, 40, 10])

console.log("Clean list (no duplicates):", numberSet)

// I try adding a new number with .add()
numberSet.add(50)
console.log("Added 50:", numberSet)

// I use .has() to ask if 30 is there (should be true)
const hasThirty = numberSet.has(30)
console.log("Is 30 in the list?:", hasThirty)

// I use .delete() to remove 10 from the list
numberSet.delete(10)
console.log("I deleted 10:", numberSet)

// I iterate through the Set with for...of (because I care about values, not indices)
console.log("Iterating my Set one by one:")
for (let number of numberSet) {
    console.log(`Set Value: ${number}`)
}


// 3. THE MAP (Key-Value Dictionary)
console.log("\n--- Testing the Map ---")

const productMap = new Map()

// I use .set() to associate a Category (Key) with a Product (Value)
productMap.set("Peripherals", "RGB Mechanical Keyboard")
productMap.set("Monitors", "24-inch Monitor")
productMap.set("Audio", "Gaming Headset")

console.log("My category map:", productMap)


// 4. WAYS TO ITERATE (LOOP)
console.log("\n--- Loop Review ---")

// A. For OBJECTS I use for...in
// Important: this iterates over KEYS (id, name, price)
console.log("A. Iterating Object with for...in:")
for (let key in product) {
    // I access the value using brackets: product[key]
    console.log(`Key: ${key} | Value: ${product[key]}`)
}

// B. Useful Object methods to get info quickly
console.log("B. Breakdown with Object methods:")
console.log("Get only keys:", Object.keys(product))
console.log("Get only values:", Object.values(product)) // This is requested in the task
console.log("Get pairs [key, value]:", Object.entries(product))

// C. For SETS I use for...of to iterate the Set.
console.log("C. Iterating Set with for...of:")
for (let num of numberSet) {
    console.log(`Number: ${num}`)
}

// D. For MAPS I use forEach
console.log("D. Iterating Map with forEach:")
productMap.forEach((value, key) => {
    // The Map's forEach gives me the VALUE first, then the KEY
    console.log(`Category ${key} has: ${value}`)
})


// 5. VALIDATIONS 
console.log("\n--- Testing Validations ---")

// This function checks that I don't get incorrect data in a product
function validateProductData(item) {
    // I check three things: it has an id, it has a name, and price is a number
    if (item.id && item.name && typeof item.price === 'number') {
        console.log(`Everything OK with product: ${item.name}`)
        return true
    } else {
        console.error("Error: Missing data or price is not a number", item)
        return false
    }
}

// 1. I pass the good product (should pass)
validateProductData(product)

// 2. I create a bad product (no price) to see if my function catches it
const incompleteProduct = { id: 999, name: "Ghost Product" }
validateProductData(incompleteProduct)

// summary of variables
console.log("\n--- Final State ---")
console.log("My Object:", product)
console.log("My Set:", numberSet)
console.log("My Map:", productMap)