import { defineStore } from 'pinia';
import { ticketAPI, photoAPI, partnerAPI } from '../api';

export const useTicketStore = defineStore('tickets', {
  state: () => ({
    tickets: [],
    photos: [],
    partners: [],
    loading: false,
    error: null,
    filters: {
      status: 'all',
      priority: 'all',
      partnerId: 'all',
      search: ''
    }
  }),

  getters: {
    filteredTickets: (state) => {
      return state.tickets;
    },

    ticketsByStatus: (state) => (status) => {
      return state.tickets.filter(t => t.status === status);
    },

    pendingTickets: (state) => {
      return state.tickets.filter(t => t.status === 'pending');
    },

    awaitingApproval: (state) => {
      return state.tickets.filter(t => t.status === 'completed');
    }
  },

  actions: {
    async fetchTickets() {
      this.loading = true;
      this.error = null;
      try {
        const response = await ticketAPI.getAll(this.filters);
        this.tickets = response.data;
      } catch (error) {
        this.error = error.message;
        console.error('Error fetching tickets:', error);
      } finally {
        this.loading = false;
      }
    },

    async fetchPhotos() {
      try {
        const response = await photoAPI.getAll();
        this.photos = response.data;
      } catch (error) {
        console.error('Error fetching photos:', error);
      }
    },

    async fetchPartners() {
      try {
        const response = await partnerAPI.getAll();
        this.partners = response.data;
      } catch (error) {
        console.error('Error fetching partners:', error);
      }
    },

    async createTicket(ticketData) {
      try {
        const response = await ticketAPI.create(ticketData);
        this.tickets.unshift(response.data);
        return { success: true, ticket: response.data };
      } catch (error) {
        return { success: false, message: error.message };
      }
    },

    async updateTicket(id, updates) {
      try {
        const response = await ticketAPI.update(id, updates);
        const index = this.tickets.findIndex(t => t.id === id);
        if (index !== -1) {
          this.tickets[index] = response.data;
        }
        return { success: true, ticket: response.data };
      } catch (error) {
        return { success: false, message: error.message };
      }
    },

    async deleteTicket(id) {
      try {
        await ticketAPI.delete(id);
        this.tickets = this.tickets.filter(t => t.id !== id);
        return { success: true };
      } catch (error) {
        return { success: false, message: error.message };
      }
    },

    setFilters(filters) {
      this.filters = { ...this.filters, ...filters };
      this.fetchTickets();
    },

    resetFilters() {
      this.filters = {
        status: 'all',
        priority: 'all',
        partnerId: 'all',
        search: ''
      };
      this.fetchTickets();
    }
  }
});
