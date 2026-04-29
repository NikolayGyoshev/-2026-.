import client from './client';

export function getCategories() {
    return client.get('/signal-categories').then(res => res.data);
}
