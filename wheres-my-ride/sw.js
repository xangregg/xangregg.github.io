// Takes the place of the script that let the old game open without a connection, which would otherwise go on opening its
// stored copy of the game. Keep this file: a browser that last opened the game long ago still has to find it.
'use strict';

const CACHE = 'wheres-my-ride';     // the old game's; the new one stores its files under another name

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event => {
    event.waitUntil(caches.delete(CACHE).then(() => self.registration.unregister()));
});
