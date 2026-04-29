import client from './client';

export function getActivities() {
	return client.get('/activities').then((res) => res.data);
}

export function getActivityById(id) {
	return client.get(`/activities/${id}`).then((res) => res.data);
}

export function addActivityComment(id, payload) {
	return client.post(`/activities/${id}/comments`, payload).then((res) => res.data);
}

export function upvoteActivityComment(id, commentId) {
	return client.post(`/activities/${id}/comments/${commentId}/upvote`).then((res) => res.data);
}

export function removeUpvoteActivityComment(id, commentId) {
	return client.post(`/activities/${id}/comments/${commentId}/remove-upvote`).then((res) => res.data);
}

export function donateToActivity(id, payload) {
	return client.post(`/activities/${id}/donate`, payload).then((res) => res.data);
}

export function participateInActivity(id, payload) {
	return client.post(`/activities/${id}/participate`, payload).then((res) => res.data);
}

export function getActivityHistoryByEmail(email) {
	return client
		.get('/activities/history', { params: { email } })
		.then((res) => res.data);
}