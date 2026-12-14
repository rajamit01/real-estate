
"use strict";

const params = new URLSearchParams(window.location.search);
const propertyId = Number(params.get("id"));

const property = properties.find(item => item.id === propertyId);
const details = document.getElementById("propertyDetails");

if (!property) {
    details.innerHTML = `
        <div class="text-center py-5">
            <h2>Property not found</h2>
            <p class="text-secondary">This property may no longer be available.</p>
            <a href="index.html" class="btn btn-dark rounded-pill px-4">
                Browse properties
            </a>
        </div>
    `;
} else {

    const galleryImages = property.images || [property.image];

    details.innerHTML = `
        <div class="property-detail-heading mb-4">
            <span class="eyebrow">PROPERTY DETAILS</span>

            <div class="d-flex justify-content-between align-items-start flex-wrap gap-3">
                <div>
                    <h1>${property.title}</h1>
                    <p class="text-secondary mb-0">⌖ ${property.location}</p>
                </div>

                <div class="property-detail-price">
                    ${property.priceLabel}
                </div>
            </div>
        </div>

        <div class="property-gallery mb-5">
            <div class="gallery-main">
                <img
                    id="mainPropertyImage"
                    src="${galleryImages[0]}"
                    alt="${property.title}"
                >
            </div>

            <div class="gallery-thumbnails" id="galleryThumbnails">
                ${galleryImages.map((image, index) => `
                    <button
                        class="gallery-thumb ${index === 0 ? "active" : ""}"
                        type="button"
                        data-image="${image}"
                        aria-label="View property photo ${index + 1}"
                        aria-pressed="${index === 0}">
                        <img src="${image}" alt="Property photo ${index + 1}">
                    </button>
                `).join("")}
            </div>
        </div>

        <div class="row g-5">

            <div class="col-lg-8">

                <div class="property-overview">
                    <span class="eyebrow">PROPERTY OVERVIEW</span>
                    <h2>About this property</h2>

                    <p>${property.description || "Discover this beautiful property and its comfortable living spaces."}</p>

                    <div class="detail-feature-grid">
                        <div class="detail-feature">
                            <span class="feature-icon">⌂</span>
                            <div>
                                <strong>${property.type}</strong>
                                <small>Property type</small>
                            </div>
                        </div>

                        <div class="detail-feature">
                            <span class="feature-icon">🛏</span>
                            <div>
                                <strong>${property.beds}</strong>
                                <small>Bedrooms</small>
                            </div>
                        </div>

                        <div class="detail-feature">
                            <span class="feature-icon">🛁</span>
                            <div>
                                <strong>${property.baths}</strong>
                                <small>Bathrooms</small>
                            </div>
                        </div>

                        <div class="detail-feature">
                            <span class="feature-icon">↔</span>
                            <div>
                                <strong>${property.area}</strong>
                                <small>Floor area</small>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="property-description mt-5">
                    <h3>Living in ${property.city}</h3>
                    <p>
                        Explore the surrounding neighbourhood and discover
                        local amenities, cafés, shopping and transport
                        connections. Contact our property team to learn
                        more about this listing.
                    </p>
                </div>

            </div>

            <div class="col-lg-4">

                <aside class="agent-card">
                    <span class="eyebrow">PROPERTY ENQUIRY</span>
                    <h3>Interested in this property?</h3>

                    <p>
                        Leave your details and our demonstration property
                        team will be ready to assist.
                    </p>

                    <form id="enquiryForm">

                        <label for="enquiryName">Your name</label>
                        <input
                            id="enquiryName"
                            name="name"
                            class="form-control"
                            type="text"
                            placeholder="Enter your name"
                            required
                        >

                        <label for="enquiryEmail">Email address</label>
                        <input
                            id="enquiryEmail"
                            name="email"
                            class="form-control"
                            type="email"
                            placeholder="Enter your email"
                            required
                        >

                        <label for="enquiryPhone">Phone number</label>
                        <input
                            id="enquiryPhone"
                            name="phone"
                            class="form-control"
                            type="tel"
                            placeholder="Enter your phone number"
                        >

                        <label for="enquiryText">Your message</label>
                        <textarea
                            id="enquiryText"
                            name="message"
                            class="form-control"
                            rows="4"
                            placeholder="I'm interested in this property..."
                        ></textarea>

                        <button class="btn btn-dark w-100 mt-3" type="submit">
                            Send enquiry
                        </button>

                        <p id="enquiryMessage" class="enquiry-message" role="status"></p>

                    </form>

                    <div class="agent-demo-note">
                        <small>Portfolio demonstration · No real agent is connected.</small>
                    </div>
                </aside>

            </div>

        </div>
    `;


    // Switch the main gallery image

    const mainImage = document.getElementById("mainPropertyImage");
    const thumbnails = document.getElementById("galleryThumbnails");

    thumbnails.addEventListener("click", event => {
        const button = event.target.closest(".gallery-thumb");

        if (!button) return;

        mainImage.src = button.dataset.image;

        thumbnails.querySelectorAll(".gallery-thumb").forEach(thumb => {
            thumb.classList.remove("active");
            thumb.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");
    });


    // Demo enquiry form

    const enquiryForm = document.getElementById("enquiryForm");
    const enquiryMessage = document.getElementById("enquiryMessage");

    enquiryForm.addEventListener("submit", event => {
        event.preventDefault();

        enquiryMessage.textContent =
            "Thank you! This is a demo enquiry. No information was sent or stored.";

        enquiryForm.reset();
    });

}
