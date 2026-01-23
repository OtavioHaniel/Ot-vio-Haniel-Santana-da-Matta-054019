import axios from 'axios';

// Este é o endereço do "Computador Central" da SEPLAG
export const api = axios.create({
  baseURL: 'https://pet-manager-api.geia.vip',
});
