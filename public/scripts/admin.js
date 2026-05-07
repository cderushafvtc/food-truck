const menuSubmit = document.getElementById('menu-submit')
const menuMessage = document.getElementById('menu-message')
const eventSubmit = document.getElementById('event-submit')
const eventMessage = document.getElementById('event-message')


// Food menu
const addMenuItem = async () => {
    const name = document.getElementById('menu-name').value
    const description = document.getElementById('menu-description').value
    const price = parseFloat(document.getElementById('menu-price').value)
    const image = document.getElementById('menu-image').value

    const response = await fetch('/api/v1/menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description, price, image })
    })
    const result = await response.json()

    if (result.acknowledged) {
        menuMessage.textContent = 'Menu item added successfully!'
        menuMessage.className = 'text-sm text-green-500'
        menuMessage.classList.remove('hidden')
        document.getElementById('menu-name').value = ''
        document.getElementById('menu-description').value = ''
        document.getElementById('menu-price').value = ''
        document.getElementById('menu-image').value = ''
    } else {
        menuMessage.textContent = 'Error adding menu item.'
        menuMessage.className = 'text-sm text-red-500'
        menuMessage.classList.remove('hidden')
    }
}


// Event
const addEvent = async () => {
    const name = document.getElementById('event-name').value
    const location = document.getElementById('event-location').value
    const date = document.getElementById('event-date').value
    const time = document.getElementById('event-time').value

    const response = await fetch('/api/v1/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, location, date, time })
    })
    const result = await response.json()

    if (result.acknowledged) {
        eventMessage.textContent = 'Event added successfully!'
        eventMessage.className = 'text-sm text-green-500'
        eventMessage.classList.remove('hidden')
        document.getElementById('event-name').value = ''
        document.getElementById('event-location').value = ''
        document.getElementById('event-date').value = ''
        document.getElementById('event-time').value = ''
    } else {
        eventMessage.textContent = 'Error adding event.'
        eventMessage.className = 'text-sm text-red-500'
        eventMessage.classList.remove('hidden')
    }
}

menuSubmit.addEventListener('click', addMenuItem)
eventSubmit.addEventListener('click', addEvent)