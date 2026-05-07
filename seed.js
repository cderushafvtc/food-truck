const { getCollection } = require('./dbconnect')
const menuItems = require('./data/menu.json')
const events = require('./data/events.json')

const seed = async () => {
    try {
        // Seed the food menu items
        const menuCollection = await getCollection('food-truck', 'menu')
        await menuCollection.deleteMany({})
        await menuCollection.insertMany(menuItems)
        console.log(`Inserted ${menuItems.length} menu items`)

        // Seed events
        const eventsCollection = await getCollection('food-truck', 'events')
        await eventsCollection.deleteMany({})
        await eventsCollection.insertMany(events)
        console.log(`Inserted ${events.length} events`)

        console.log('Seeding complete!')
        process.exit(0)
    } catch (error) {
        console.log('Error seeding database:', error)
        process.exit(1)
    }
}

seed()