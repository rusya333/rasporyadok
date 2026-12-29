const CACHE_NAME = "school-planner-v1";

const FILES = [
    "./",
    "./index.html",
    "./motivation.html",
    "./manifest.json"
];


self.addEventListener(
    "install",
    event => {

        event.waitUntil(

            caches.open(CACHE_NAME)
                .then(cache =>
                    cache.addAll(FILES)
                )

        );

        self.skipWaiting();

    }
);


self.addEventListener(
    "activate",
    event => {

        event.waitUntil(
            self.clients.claim()
        );

    }
);


self.addEventListener(
    "fetch",
    event => {

        event.respondWith(

            caches.match(event.request)
                .then(cached => {

                    return cached ||
                        fetch(event.request);

                })

        );

    }
);


self.addEventListener(
    "notificationclick",
    event => {

        event.notification.close();

        event.waitUntil(

            clients.matchAll({
                type: "window",
                includeUncontrolled: true
            })
            .then(windowClients => {

                for (
                    const client
                    of windowClients
                ) {

                    if (
                        client.url.includes(
                            "index.html"
                        )
                    ) {

                        return client.focus();

                    }

                }

                return clients.openWindow(
                    "./index.html"
                );

            })

        );

    }
);
