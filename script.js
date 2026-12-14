
"use strict";

/* =====================================
   NESTORA HOMEPAGE
   Property data comes from properties-data.js
===================================== */

const propertyGrid = document.getElementById("propertyGrid");
const listingType = document.getElementById("listingType");
const locationInput = document.getElementById("locationInput");
const propertyType = document.getElementById("propertyType");
const searchBtn = document.getElementById("searchBtn");
const minPriceInput = document.getElementById("minPrice");
const maxPriceInput = document.getElementById("maxPrice");
const bedroomsInput = document.getElementById("bedrooms");
const sortByInput = document.getElementById("sortBy");
const resetFiltersBtn = document.getElementById("resetFilters");
const resultsCount = document.getElementById("resultsCount");

let favourites = new Set();

if (typeof properties === "undefined" || !Array.isArray(properties)) {
    console.error("Nestora error: properties-data.js did not load.");
} else if (!propertyGrid || !listingType || !locationInput ||
    !propertyType || !searchBtn || !minPriceInput ||
    !maxPriceInput || !bedroomsInput || !sortByInput ||
    !resetFiltersBtn || !resultsCount) {
    console.error("Nestora error: One or more homepage HTML elements are missing.");
} else {

    /* =====================================
       RENDER PROPERTY CARDS
    ===================================== */

    function renderProperties(propertyList) {
        propertyGrid.innerHTML = "";

        resultsCount.textContent =
            `${propertyList.length} properties found`;

        if (propertyList.length === 0) {
            propertyGrid.innerHTML = `
                <div class="col-12 text-center py-5">
                    <h4>No properties found</h4>
                    <p class="text-secondary">
                        Try changing your search filters.
                    </p>
                    <button class="btn btn-dark rounded-pill px-4"
                        id="emptyResetBtn">
                        Reset filters
                    </button>
                </div>
            `;

            document.getElementById("emptyResetBtn")
                .addEventListener("click", resetFilters);

            return;
        }

        propertyList.forEach(property => {
            const isFavourite = favourites.has(property.id);

            const card = document.createElement("div");
            card.className = "col-lg-4 col-md-6";

            card.innerHTML = `
                <article class="property-card">
                    <div class="property-image-wrap">
                        <img
                            src="${property.image || property.images?.[0] || ""}"
                            class="property-image"
                            alt="${property.title}"
                            loading="lazy"
                        >
                        <span class="property-badge">
                            ${property.badge || ""}
                        </span>
                    </div>

                    <div class="property-info">
                        <div class="property-price">
                            ${property.priceLabel}
                        </div>

                        <h3 class="property-title">
                            ${property.title}
                        </h3>

                        <p class="property-location">
                            ⌖ ${property.location}
                        </p>

                        <div class="property-features">
                            <span>🛏 ${property.beds} Beds</span>
                            <span>🛁 ${property.baths} Baths</span>
                            <span>⌂ ${property.area}</span>
                        </div>

                        <div class="property-actions">
                            <a
                                href="property.html?id=${property.id}"
                                class="view-property">
                                View property →
                            </a>

                            <button
                                class="favorite-btn ${isFavourite ? "active" : ""}"
                                data-id="${property.id}"
                                aria-label="Toggle favourite"
                                aria-pressed="${isFavourite}">
                                ${isFavourite ? "♥" : "♡"}
                            </button>
                        </div>
                    </div>
                </article>
            `;

            propertyGrid.appendChild(card);
        });
    }


    /* =====================================
       PROPERTY SEARCH AND FILTERS
    ===================================== */

    function searchProperties() {
        const selectedListing = listingType.value;

        const selectedLocation =
            locationInput.value.trim().toLowerCase();

        const selectedType = propertyType.value;

        const minValue = minPriceInput.value.trim();
        const maxValue = maxPriceInput.value.trim();

        const minPrice = minValue === "" ? 0 : Number(minValue);
        const maxPrice = maxValue === "" ? Infinity : Number(maxValue);

        const minBedrooms = Number(bedroomsInput.value);
        const sortBy = sortByInput.value;

        if (minValue !== "" &&
            (!Number.isFinite(minPrice) || minPrice < 0)) {
            resultsCount.textContent = "Enter a valid minimum price.";
            propertyGrid.innerHTML = "";
            return;
        }

        if (maxValue !== "" &&
            (!Number.isFinite(maxPrice) || maxPrice < 0)) {
            resultsCount.textContent = "Enter a valid maximum price.";
            propertyGrid.innerHTML = "";
            return;
        }

        if (minPrice > maxPrice) {
            resultsCount.textContent =
                "Minimum price cannot exceed maximum price.";

            propertyGrid.innerHTML = `
                <div class="col-12 text-center py-5">
                    <h4>Please correct your price range</h4>
                </div>
            `;
            return;
        }

        let filteredProperties = properties.filter(property => {
            const matchesListing =
                property.listing === selectedListing;

            const matchesLocation =
                property.location.toLowerCase().includes(selectedLocation) ||
                property.city.toLowerCase().includes(selectedLocation);

            const matchesType =
                selectedType === "all" ||
                property.type === selectedType;

            const matchesMinPrice = property.price >= minPrice;
            const matchesMaxPrice = property.price <= maxPrice;
            const matchesBedrooms = property.beds >= minBedrooms;

            return matchesListing &&
                matchesLocation &&
                matchesType &&
                matchesMinPrice &&
                matchesMaxPrice &&
                matchesBedrooms;
        });

        if (sortBy === "low") {
            filteredProperties.sort((a, b) => a.price - b.price);
        } else if (sortBy === "high") {
            filteredProperties.sort((a, b) => b.price - a.price);
        }

        renderProperties(filteredProperties);
    }


    /* =====================================
       RESET FILTERS
    ===================================== */

    function resetFilters() {
        listingType.value = "buy";
        locationInput.value = "";
        propertyType.value = "all";
        minPriceInput.value = "";
        maxPriceInput.value = "";
        bedroomsInput.value = "0";
        sortByInput.value = "default";

        searchProperties();
    }


    /* =====================================
       EVENT LISTENERS
    ===================================== */

    searchBtn.addEventListener("click", searchProperties);

    locationInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            searchProperties();
        }
    });

    listingType.addEventListener("change", searchProperties);
    propertyType.addEventListener("change", searchProperties);
    minPriceInput.addEventListener("change", searchProperties);
    maxPriceInput.addEventListener("change", searchProperties);
    bedroomsInput.addEventListener("change", searchProperties);
    sortByInput.addEventListener("change", searchProperties);
    resetFiltersBtn.addEventListener("click", resetFilters);


    /* =====================================
       FAVOURITES
    ===================================== */

    propertyGrid.addEventListener("click", event => {
        const button = event.target.closest(".favorite-btn");

        if (!button) return;

        const id = Number(button.dataset.id);

        if (favourites.has(id)) {
            favourites.delete(id);
        } else {
            favourites.add(id);
        }

        searchProperties();
    });


    /* =====================================
       NEWSLETTER DEMO
    ===================================== */

    const newsletterForm =
        document.getElementById("newsletterForm");

    const newsletterMessage =
        document.getElementById("newsletterMessage");

    if (newsletterForm && newsletterMessage) {
        newsletterForm.addEventListener("submit", event => {
            event.preventDefault();

            newsletterMessage.textContent =
                "Thank you for your interest! This is a portfolio demo.";

            newsletterForm.reset();
        });
    }


    /* =====================================
       INITIAL PAGE LOAD
    ===================================== */

    console.log("Nestora properties loaded:", properties.length);

    searchProperties();
}
