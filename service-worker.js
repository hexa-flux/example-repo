self.addEventListener("install", (e) => {
    e.waitUntil(
        caches.open("shop-site-cache").then((cache) => {
            return cache.addAll(["/simpleShop.html", 
                "/shopStyle.css", 
                "/shopData.js", 
                "/11396-- 25-model-1633x2643.jpg", 
                "/15024-SU-EDB1-86-model-1633x2643.jpg", 
                "/15855-DS-CS01-SM-F00593-1-flatlay-shirt-3266x5286.jpg", 
                "/15865-DS-CK03-SM-F00303-1-flatlay-shirt-3266x5286.jpg", 
                "/15923-SC-DB42-505-model-1633x2643.jpg", 
                "/16938-SU-NDB2-8627-model-3266x5286.jpg"
        ]);
        })
    );
})

self.addEventListener("fetch", (e) => {
    e.respondWith(
        caches.match(e.request).then((response) => {
            return response || fetch(e.request);
        })
    );
})