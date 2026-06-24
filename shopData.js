/* -- SHOPPING CART FUNCTIONALITY -- */

// Convert the saved data into a readable object
function readList() {
    const raw = localStorage.getItem("shoppingList");
    return raw ? JSON.parse(raw) : [];
}

// Stores the shopping cart array as a complex object
function writeList(list) {
    localStorage.setItem("shoppingList", JSON.stringify(list));
}

// Add item with a given name and cost, added with date and time as a unique identifier
// List is called, and returned with updated result
function addItem(name, cost) {
    const list = readList();
    list.push({id: Date.now(), name: name, cost: cost});
    writeList(list);
    return list;
}

// Use reduce() to iterate upon each cost and add it to a rolling sum
function totalCost() {
    return readList().reduce((sum, item) => sum + item.cost, 0);
}

// Update <ul> cart list
function updateCartList(items) {
    const shoppingCart = document.getElementById("cartList")

    // If the <ul> has not loaded, prevent a typeError
    if (!shoppingCart) {
        return;
    } else {
        // Clear existing HTML list
        shoppingCart.innerHTML = '';

        // If the shopping list has no items, display an according <p>
        if (!items.length) {
            const emptyLi = document.createElement("li");
            emptyLi.textContent = "Your cart is empty."
            // emptyLi.className ...
            shoppingCart.append(emptyLi);
            return;
        } else {
            // Creating a fragment is recommended for a smoother process
            const frag = document.createDocumentFragment();

            // For each item in the shoppingList array,
            for (const item of items) {
                const listItem = document.createElement("li");

                // The cart list formatting is identical to the products list
                const itemHeader = document.createElement("h3");
                itemHeader.textContent = item.name;

                const itemPrice = document.createElement("p");
                itemPrice.textContent = `$${Number(item.cost)}` // Whole number numeral

                listItem.appendChild(itemHeader);
                listItem.appendChild(itemPrice);

                frag.appendChild(listItem);
            }

            shoppingCart.appendChild(frag);
            updateTotal();
        }
    }
}

// Call the total header and append total amount
function updateTotal() {
    const totalHeading = document.getElementById("total");

    // If the heading has not yet loaded, prevent a typeError
    if (!totalHeading) {
        return;
    } else {
        const total = totalCost();
        totalHeading.textContent = `Total cost: $${total}`;
    }
}

// Remove the shoppingList from local storage and update the (web) cart list
function clearCart() {
    localStorage.removeItem("shoppingList");
    updateCartList(readList());
    updateTotal();
}

// Readies all listeners inside the products container, as soon as the HTML is loaded
document.addEventListener("DOMContentLoaded", () => {
    // Initial cart list render
    updateCartList(readList());
    updateTotal();

    const products = document.getElementById("products");

    products.addEventListener("click", (e) => {
    const cartButton = e.target.closest(".addToCart");
    // Break if no button was clicked or if the accompanying line element wasn't loaded
    if (!cartButton || !cartButton.closest("li")) {
        return;
    } else {
        // Declare name and value variables
        const li = cartButton.closest("li");

        const n = li.querySelector("h3");
        const v = li.querySelector("p");

        // Return text only, not HTML
        const productName = n.textContent;
        // Convert cost to an integer
        const productValue = parseFloat(v.textContent.replace(/[^0-9]/g, ''));

        // Add item with processed name and value from HTML <li>
        const updated = addItem(productName, productValue);
        updateCartList(updated);
    }
    })

    // Event listener for clearing cart button
    const clearBtn = document.getElementById("clearCart");
    clearBtn?.addEventListener("click", clearCart);
});

/* -- FONT SELECTOR -- */

// Enclosed in an Immediately Invoked Function Expression (IIFE) for immediate code excecution
(function() {
    'use strict';

    // If there is a selection already saved in sessionStorage, set it as the font and selection on the dropdown
    const saved = sessionStorage.getItem("selectedFont");
    if (saved) {
        const fontSelection = document.getElementById('font');
        if (fontSelection && Array.from(fontSelection.options).some(opt => opt.value === saved)) {
            fontSelection.value = saved;
            
            // Add CSS class to root (HTML)
            document.documentElement.classList.add("font-" + saved);
            document.documentElement.dataset.currentFontClass = 'font-' + saved;
        }
    }

    // Event listener runs once each time the dropdown is changed
    document.addEventListener("change", function (e) {
        if (e.target && e.target.id === "font") {
            const value = document.getElementById("font").value;

            // If a CSS class has already been added, remove it
            if (document.documentElement.dataset.currentFontClass) {
                document.documentElement.classList.remove(document.documentElement.dataset.currentFontClass);
            }
            
            // Set the new selection as the current font and save the preference to sessionStorage
            if (value) {
                sessionStorage.setItem("selectedFont", value);
                document.documentElement.classList.add('font-' + value);
                document.documentElement.dataset.currentFontClass = 'font-' + value; 
            } else {
                sessionStorage.removeItem("selectedFont");
                delete document.documentElement.dataset.currentFontClass;
            }
        }
    });
})();

/* -- USERNAME SYSTEM -- */

// Function to set cookie
function setCookie(name, value, days) {
    // Append date in UTC format (e.g. "; expires=Tue, 15 Jun 2026 12:00:00 GMT") if a number of days is given
    // The given expiry length (days) is added
    const expires = days ? "; expires=" + new Date(Date.now() + days*24*60*60*1000).toUTCString() : "";
    // encodeURIcomponent() is included to convert special characters
    document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}${expires}; path=/`;
}

// Function to find username cookie, return name value
function getCookie(name) {
    const encodedName = encodeURIComponent(name) + "=";
    const cookies = document.cookie.split(';');

    // Loop to iterate through each cookie
    for (let cookie of cookies) {
        cookie = cookie.trim();
        // Look for the cookie that starts with "username="
        if (cookie.indexOf(encodedName) === 0) {
            return decodeURIComponent(cookie.substring(encodedName.length));
        }
    }
    return null;
}

// Delete the cookie by setting it to a past date (past expiry)
function deleteCookie(name) {
    // Cookie found on the same path
    document.cookie = `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}

// Update welcome <p>
function updateWelcome(name) {
    const p = document.getElementById("welcome")
    // Replace (username) with name if cookie exists
    if (name) {
        p.textContent = `Welcome back, ${name}!`
    } else {
        return;
    }
}

// An IIFE is used to call on the cookies and update the (username) in the <p> element immediately
(function fillWelcome() {
    const p = document.getElementById("welcome")

    // Retrieve existing cookie
    let name = getCookie("username")

    // Prompt the user if no cookie exists
    if (!name) {
        const user = prompt("Enter your name.");
        if (user !== null && user.trim() !== "") {
            setCookie("username", user.trim(), 30); // 30 day expiry

            // Immediately use the entered name (assign to variable)
            name = user.trim()
        }
    }
    updateWelcome(name)
})();

// Listener for name reset button
document.getElementById("nameReset").addEventListener("click", function () {
    // Remove cookie
    deleteCookie("username");

    // Reprompt after cookie deletion
    const user = prompt("Enter your name.");
    if (user !== null && user.trim() !== "") {
        setCookie("username", user.trim(), 30); // Save new cookie
        updateWelcome(user.trim());
    } else {
        updateWelcome(null);
    }
});

/* -- CACHING SYSTEM -- */

// Register service worker in service-worker.js
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js')
      .then(registration => {
        console.log('Service worker registered:', registration);
      })
      .catch(error => {
        console.error('Service worker registration failed:', error);
      });
  });
}
