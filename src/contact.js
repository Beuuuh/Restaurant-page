const contact = (() => {
    const renderContactIntroduction = () => {
        const div = document.createElement("div");
        div.setAttribute("class", "contactIntroduction");
        div.innerHTML = `
            <h3 class="presentation">Get in touch</h3>
            <h1 class="title">We'd love to hear from you</h1> 
            <p>Reservations, private events or simply a question — we are always happy to help.</p>
        `;

        document.querySelector("#content").appendChild(div);
    }

    const renderCards = (iconPath, theme, paragraph, amount) => {
        const div = document.createElement("div");
        div.setAttribute("class", "cards");
        
        for(let i = 0; i < amount - 1; i++) {
            const div = document.createElement("div");
            div.setAttribute("class", "item");
            div.innerHTML = `
                <img scr="${iconPath}"
                <h3 class="title">${theme}</h1>
                <p>${paragraph}</p>
            `;

            document.querySelector(".cards").appendChild(div);
        }

        document.querySelector("#content").appendChild(div);
    }

    const renderForms = () => {
        const div = document.createElement("div");
        div.setAttribute("class", "forms");
        div.innerHTML = `
            <h3>Send us a message</h3>
            <form>
                <label>Name</label>
                <input type="text" id="name" required>

                <label>Email</label>
                <input type="email" id="email" required>

                <label>Subject</label>
                <select id="subject" name="subject">
                    <option value="reservation">Table reservation</option>
                    <option value="event">Private event</option>
                    <option value="enquiry">General enquiry</option>
                </select>

                <label>Guests</label>
                <input type="number" id="guests" name="guests" placeholder="2" min="1" max="20" />
                
                <label>Message</label>
                <input type="text" id="message" required>
                <button id="sendButton">Send</button>
            </form>
        `;

        document.querySelector("#content").appendChild(div);
    }

    const render = () => {
        renderContactIntroduction();
        renderCards();
        renderForms();
    }

    return {
        render
    }
})()

export { contact };