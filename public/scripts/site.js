const menuContainer = document.getElementById('menu-container')
const eventsContainer = document.getElementById('events-container')

const getMenu = async () => {
    const response = await fetch('/api/v1/menu')
    return await response.json()
}

const getEvents = async () => {
    const response = await fetch('/api/v1/events')
    return await response.json()
}

const showMenu = menuItems => {
    menuContainer.innerHTML = ''
    menuItems?.forEach(({ name, description, price, image }) => {
        const card = document.createElement('div')
        card.className = 'bg-surface rounded-lg overflow-hidden shadow-lg'
        card.innerHTML = `
            <img src="${image}" alt="${name}" class="w-full h-48 object-cover">
            <div class="p-4">
                <h3 class="text-xl font-bold text-primary">${name}</h3>
                <p class="text-text-secondary text-sm mt-2">${description}</p>
                <p class="text-text-primary font-bold mt-4">$${price.toFixed(2)}</p>
            </div>
        `
        menuContainer.appendChild(card)
    })
}

const showEvents = events => {
    eventsContainer.innerHTML = ''
    events?.forEach(({ _id, name, date }) => {
        const card = document.createElement('a')
        card.className = 'bg-surface rounded-lg p-6 shadow-lg hover:border hover:border-primary transition block'
        card.href = `/event/${_id}`
        card.innerHTML = `
            <h3 class="text-xl font-bold text-primary">${name}</h3>
            <p class="text-text-secondary text-sm mt-2">${date}</p>
        `
        eventsContainer.appendChild(card)
    })
}

;(async () => {
    const menuItems = await getMenu()
    showMenu(menuItems)
    const events = await getEvents()
    showEvents(events)
})()