const home = (() => {
    const renderIntroduction = () => {
        const div = document.createElement("div");
        div.setAttribute("class", "introduction");
        div.innerHTML = `
            <h3 class="presentation">Authentic Japanese Cuisine</h3>
            <h1 class="title">Where every dish tells a story</h1> 
            <h3 class="slogan">一期一会</h2> 
            <p>Rooted in tradition, refined with care. Each plate is crafted with seasonal ingredients and generations of technique.</p>
            <button id="reservationButton">Reserve a table</button>
        `;

        document.querySelector("#content").appendChild(div);
    }

    const renderMenuDescription = () => {
        const div = document.createElement("div");
        div.setAttribute("class", "menuDescription");
        div.innerHTML = `
            <h3 class="presentation">Our menu</h3>
            <h2 class="title">Chef's selections</h1> 
            <p>おすすめ料理</p>
        `;

        document.querySelector("#content").appendChild(div);
    }

    const renderMenuItems = () => {
        
    }

    return {
        renderIntroduction,
        renderMenuDescription
    }
})()

export { home };