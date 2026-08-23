/* =====================================================
   TASK 4 - JAVASCRIPT
   Portfolio + To-Do App + Product Filtering
===================================================== */


/* ================= MOBILE MENU ================= */

function toggleMenu() {

    const nav = document.querySelector(".navbar nav");

    nav.classList.toggle("active");
}


/* ================= TODO APP ================= */

let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];


function saveTasks() {

    localStorage.setItem("myTasks", JSON.stringify(tasks));
}


function addTask() {

    const input = document.getElementById("taskInput");

    const taskText = input.value.trim();

    if (taskText === "") {

        alert("Please enter a task.");

        return;
    }


    const task = {

        id: Date.now(),

        text: taskText,

        completed: false

    };


    tasks.push(task);

    saveTasks();

    input.value = "";

    displayTasks();
}


function displayTasks() {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";


    tasks.forEach(function(task) {

        const li = document.createElement("li");

        li.className = "task-item";


        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;


        checkbox.addEventListener("change", function() {

            task.completed = checkbox.checked;

            saveTasks();

            displayTasks();

        });


        const text = document.createElement("span");

        text.className = "task-text";

        text.textContent = task.text;


        if (task.completed) {

            text.classList.add("completed");

        }


        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-task";

        deleteButton.textContent = "×";


        deleteButton.onclick = function() {

            deleteTask(task.id);

        };


        li.appendChild(checkbox);

        li.appendChild(text);

        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });


    updateTaskCount();
}


function deleteTask(id) {

    tasks = tasks.filter(function(task) {

        return task.id !== id;

    });


    saveTasks();

    displayTasks();
}


function clearCompleted() {

    tasks = tasks.filter(function(task) {

        return !task.completed;

    });


    saveTasks();

    displayTasks();
}


function updateTaskCount() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {

        return task.completed;

    }).length;


    document.getElementById("totalTasks").textContent = total;

    document.getElementById("completedTasks").textContent = completed;
}


/* Enter key adds task */

document.getElementById("taskInput").addEventListener("keypress", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});


/* Load saved tasks */

displayTasks();



/* ================= PRODUCT LIST ================= */

const products = [

    {
        name: "Wireless Headphones",
        category: "electronics",
        price: 899,
        rating: 4.7,
        icon: "🎧"
    },

    {
        name: "Smart Watch",
        category: "electronics",
        price: 699,
        rating: 4.5,
        icon: "⌚"
    },

    {
        name: "Bluetooth Speaker",
        category: "electronics",
        price: 499,
        rating: 4.3,
        icon: "🔊"
    },

    {
        name: "Classic T-Shirt",
        category: "fashion",
        price: 399,
        rating: 4.4,
        icon: "👕"
    },

    {
        name: "Denim Jacket",
        category: "fashion",
        price: 999,
        rating: 4.8,
        icon: "🧥"
    },

    {
        name: "Running Shoes",
        category: "fashion",
        price: 799,
        rating: 4.6,
        icon: "👟"
    },

    {
        name: "Stylish Backpack",
        category: "accessories",
        price: 599,
        rating: 4.5,
        icon: "🎒"
    },

    {
        name: "Sunglasses",
        category: "accessories",
        price: 299,
        rating: 4.2,
        icon: "🕶️"
    },

    {
        name: "Desk Lamp",
        category: "home",
        price: 349,
        rating: 4.1,
        icon: "💡"
    },

    {
        name: "Coffee Mug",
        category: "home",
        price: 149,
        rating: 4.6,
        icon: "☕"
    },

    {
        name: "Plant Pot",
        category: "home",
        price: 199,
        rating: 4.3,
        icon: "🪴"
    },

    {
        name: "Smartphone",
        category: "electronics",
        price: 999,
        rating: 4.9,
        icon: "📱"
    }

];


function displayProducts(productArray) {

    const grid = document.getElementById("productGrid");

    const noProducts = document.getElementById("noProducts");

    grid.innerHTML = "";


    if (productArray.length === 0) {

        noProducts.style.display = "block";

        return;

    }


    noProducts.style.display = "none";


    productArray.forEach(function(product) {

        const card = document.createElement("div");

        card.className = "product-card";


        card.innerHTML = `

            <div class="product-image">
                ${product.icon}
            </div>

            <div class="product-details">

                <h3>${product.name}</h3>

                <p class="category">
                    ${product.category}
                </p>

                <div class="rating">
                    ⭐ ${product.rating}
                </div>

                <div class="price">
                    ₹${product.price}
                </div>

            </div>

        `;


        grid.appendChild(card);

    });

}


function filterProducts() {

    const category =
        document.getElementById("categoryFilter").value;


    const price =
        document.getElementById("priceFilter").value;


    const sort =
        document.getElementById("sortFilter").value;


    let filteredProducts = [...products];


    /* Category filter */

    if (category !== "all") {

        filteredProducts = filteredProducts.filter(function(product) {

            return product.category === category;

        });

    }


    /* Price filter */

    if (price !== "all") {

        const maximumPrice = Number(price);

        filteredProducts = filteredProducts.filter(function(product) {

            return product.price <= maximumPrice;

        });

    }


    /* Sorting */

    if (sort === "low") {

        filteredProducts.sort(function(a, b) {

            return a.price - b.price;

        });

    }


    if (sort === "high") {

        filteredProducts.sort(function(a, b) {

            return b.price - a.price;

        });

    }


    if (sort === "rating") {

        filteredProducts.sort(function(a, b) {

            return b.rating - a.rating;

        });

    }


    if (sort === "name") {

        filteredProducts.sort(function(a, b) {

            return a.name.localeCompare(b.name);

        });

    }


    displayProducts(filteredProducts);
}


/* Show products when page loads */

displayProducts(products);



/* ================= CONTACT FORM ================= */

function sendMessage(event) {

    event.preventDefault();


    const name = document.getElementById("name").value;

    alert(
        "Thank you, " +
        name +
        "! Your message has been received."
    );


    document.querySelector(".contact-form").reset();

}


/* ================= BACK TO TOP ================= */

window.addEventListener("scroll", function() {

    const button = document.getElementById("topBtn");


    if (window.scrollY > 400) {

        button.style.display = "block";

    } else {

        button.style.display = "none";

    }

});


function scrollToTop() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}