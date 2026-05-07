const eventContainer = document.getElementById('event-container')

const getEvent = async (id) => {
    const response = await fetch(`/api/v1/events/${id}`)
    return await response.json()
}

const showEvent = ({ name, location, date, time }) => {
    eventContainer.innerHTML = ''
    const card = document.createElement('div')
    card.className = 'bg-surface rounded-lg p-8 shadow-lg'
    card.innerHTML = `
        <h2 class="text-4xl font-bold text-primary mb-6">${name}</h2>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
                <p class="text-text-secondary text-sm uppercase tracking-wide mb-1">Location</p>
                <p class="text-text-primary text-lg">${location}</p>
            </div>
            <div>
                <p class="text-text-secondary text-sm uppercase tracking-wide mb-1">Date</p>
                <p class="text-text-primary text-lg">${date}</p>
            </div>
            <div>
                <p class="text-text-secondary text-sm uppercase tracking-wide mb-1">Time</p>
                <p class="text-text-primary text-lg">${time}</p>
            </div>
        </div>
    `
    eventContainer.appendChild(card)
}

;(async () => {
    const { pathname } = window.location
    const id = pathname.split('/').pop()
    const event = await getEvent(id)
    showEvent(event)
})()