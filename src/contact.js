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

    const renderCards = () => {
        const div = document.createElement("div");
        div.setAttribute("class", "cards");
        div.innerHTML = `
            <div class="item">
                <h3>Address</h3>
                <p>142 Blossom Street, New York</p>
                <p>ニューヨーク</p>
            </div>
            <div class="item">
                <h3>Hours</h3>
                <p>Mon - Fri: 12pm - 10pm</p>
                <p>営業時間</p>
            </div>
            <div class="item">
                <h3>Phone</h3>
                <p>+1 (212) 555-0198</p>
                <p>お電話</p>
            </div>
            <div class="item">
                <h3>Email</h3>
                <p>hello@sakura-nyc.com</p>
                <p>メール</p>
            </div>
        `;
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