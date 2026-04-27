import api from './axiosConfig';

export const fetchMedicaments = () => api.get('medicaments/');
export const addMedicament = (data) => api.post('medicaments/', data);
export const deleteMedicament = (id) => api.delete(`medicaments/${id}/`);