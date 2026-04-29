import client from './client';

export function getSignals() {
    return client.get('/signals').then(res => res.data);
}

export function getSignalById(id) {
    return client.get(`/signals/${id}`).then(res => res.data);
}

export function createSignal(data) {
    return client.post('/signals', data).then(res => res.data);
}

export function updateSignal(id, data) {
    return client.patch(`/signals/${id}`, data).then(res => res.data);
}

export function deleteSignal(id) {
    return client.delete(`/signals/${id}`).then(res => res.data);
}
