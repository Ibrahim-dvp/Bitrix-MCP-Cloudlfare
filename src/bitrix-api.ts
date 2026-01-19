/**
 * Bitrix24 API Client for Cloudflare Workers
 */

import type { BitrixResponse, Env } from './types';

export class BitrixAPI {
  private baseUrl: string;
  private token: string;

  constructor(env: Env) {
    this.baseUrl = env.BITRIX_BASE_URL;
    this.token = env.BITRIX_TOKEN;
  }

  /**
   * Build full API URL
   */
  private getUrl(method: string): string {
    return `${this.baseUrl}/${this.token}/${method}.json`;
  }

  /**
   * Make API call to Bitrix24
   */
  async call<T = any>(
    method: string,
    params: Record<string, any> = {}
  ): Promise<BitrixResponse<T>> {
    const url = this.getUrl(method);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(params),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json() as BitrixResponse<T>;

      if (data.error) {
        throw new Error(`Bitrix API Error: ${data.error} - ${data.error_description}`);
      }

      return data;
    } catch (error) {
      console.error(`Bitrix API call failed: ${method}`, error);
      throw error;
    }
  }

  /**
   * List companies with pagination
   */
  async listCompanies(params: { start?: number; limit?: number } = {}) {
    const { start = 0, limit = 50 } = params;

    return this.call('crm.company.list', {
      start,
      select: ['ID', 'TITLE', 'COMPANY_TYPE', 'PHONE', 'EMAIL', 'ADDRESS_CITY'],
      order: { ID: 'DESC' },
    });
  }

  /**
   * Get company by ID
   */
  async getCompany(id: string) {
    return this.call('crm.company.get', { id });
  }

  /**
   * Search companies by name
   */
  async searchCompanies(query: string) {
    return this.call('crm.company.list', {
      filter: {
        '%TITLE': query,
      },
      select: ['ID', 'TITLE', 'COMPANY_TYPE', 'PHONE', 'EMAIL', 'ADDRESS_CITY'],
    });
  }

  /**
   * Create new company
   */
  async createCompany(fields: Record<string, any>) {
    return this.call('crm.company.add', { fields });
  }

  /**
   * Update company
   */
  async updateCompany(id: string, fields: Record<string, any>) {
    return this.call('crm.company.update', { id, fields });
  }

  /**
   * Delete company
   */
  async deleteCompany(id: string) {
    return this.call('crm.company.delete', { id });
  }

  // ==================== CONTACTS ====================

  /**
   * List contacts with pagination
   */
  async listContacts(params: { start?: number; limit?: number } = {}) {
    const { start = 0, limit = 50 } = params;

    return this.call('crm.contact.list', {
      start,
      select: ['ID', 'NAME', 'LAST_NAME', 'PHONE', 'EMAIL', 'COMPANY_ID'],
      order: { ID: 'DESC' },
    });
  }

  /**
   * Get contact by ID
   */
  async getContact(id: string) {
    return this.call('crm.contact.get', { id });
  }

  /**
   * Search contacts by name
   */
  async searchContacts(query: string) {
    return this.call('crm.contact.list', {
      filter: {
        LOGIC: 'OR',
        '%NAME': query,
        '%LAST_NAME': query,
      },
      select: ['ID', 'NAME', 'LAST_NAME', 'PHONE', 'EMAIL', 'COMPANY_ID'],
    });
  }

  /**
   * Create new contact
   */
  async createContact(fields: Record<string, any>) {
    return this.call('crm.contact.add', { fields });
  }

  /**
   * Update contact
   */
  async updateContact(id: string, fields: Record<string, any>) {
    return this.call('crm.contact.update', { id, fields });
  }

  /**
   * Delete contact
   */
  async deleteContact(id: string) {
    return this.call('crm.contact.delete', { id });
  }

  // ==================== LEADS ====================

  /**
   * List leads with pagination
   */
  async listLeads(params: { start?: number; limit?: number } = {}) {
    const { start = 0, limit = 50 } = params;

    return this.call('crm.lead.list', {
      start,
      select: ['ID', 'TITLE', 'NAME', 'LAST_NAME', 'STATUS_ID', 'OPPORTUNITY', 'CURRENCY_ID'],
      order: { ID: 'DESC' },
    });
  }

  /**
   * Get lead by ID
   */
  async getLead(id: string) {
    return this.call('crm.lead.get', { id });
  }

  /**
   * Search leads by title or name
   */
  async searchLeads(query: string) {
    return this.call('crm.lead.list', {
      filter: {
        LOGIC: 'OR',
        '%TITLE': query,
        '%NAME': query,
        '%LAST_NAME': query,
      },
      select: ['ID', 'TITLE', 'NAME', 'LAST_NAME', 'STATUS_ID', 'OPPORTUNITY'],
    });
  }

  /**
   * Create new lead
   */
  async createLead(fields: Record<string, any>) {
    return this.call('crm.lead.add', { fields });
  }

  /**
   * Update lead
   */
  async updateLead(id: string, fields: Record<string, any>) {
    return this.call('crm.lead.update', { id, fields });
  }

  /**
   * Delete lead
   */
  async deleteLead(id: string) {
    return this.call('crm.lead.delete', { id });
  }

  // ==================== DEALS ====================

  /**
   * List deals with pagination
   */
  async listDeals(params: { start?: number; limit?: number } = {}) {
    const { start = 0, limit = 50 } = params;

    return this.call('crm.deal.list', {
      start,
      select: ['ID', 'TITLE', 'STAGE_ID', 'OPPORTUNITY', 'CURRENCY_ID', 'COMPANY_ID', 'CONTACT_ID'],
      order: { ID: 'DESC' },
    });
  }

  /**
   * Get deal by ID
   */
  async getDeal(id: string) {
    return this.call('crm.deal.get', { id });
  }

  /**
   * Search deals by title
   */
  async searchDeals(query: string) {
    return this.call('crm.deal.list', {
      filter: {
        '%TITLE': query,
      },
      select: ['ID', 'TITLE', 'STAGE_ID', 'OPPORTUNITY', 'COMPANY_ID'],
    });
  }

  /**
   * Create new deal
   */
  async createDeal(fields: Record<string, any>) {
    return this.call('crm.deal.add', { fields });
  }

  /**
   * Update deal
   */
  async updateDeal(id: string, fields: Record<string, any>) {
    return this.call('crm.deal.update', { id, fields });
  }

  /**
   * Delete deal
   */
  async deleteDeal(id: string) {
    return this.call('crm.deal.delete', { id });
  }

  // ==================== INVOICES (Smart Invoices) ====================

  /**
   * List invoices with pagination
   */
  async listInvoices(params: { start?: number; limit?: number } = {}) {
    const { start = 0, limit = 50 } = params;

    return this.call('crm.item.list', {
      entityTypeId: 31, // Smart Invoice entity type
      start,
      select: ['ID', 'TITLE', 'OPPORTUNITY', 'CURRENCY_ID', 'COMPANY_ID', 'CONTACT_ID'],
      order: { ID: 'DESC' },
    });
  }

  /**
   * Get invoice by ID
   */
  async getInvoice(id: string) {
    return this.call('crm.item.get', {
      entityTypeId: 31,
      id,
    });
  }

  /**
   * Search invoices by title
   */
  async searchInvoices(query: string) {
    return this.call('crm.item.list', {
      entityTypeId: 31,
      filter: {
        '%TITLE': query,
      },
      select: ['ID', 'TITLE', 'OPPORTUNITY', 'COMPANY_ID', 'CONTACT_ID'],
    });
  }

  /**
   * Create new invoice
   */
  async createInvoice(fields: Record<string, any>) {
    return this.call('crm.item.add', {
      entityTypeId: 31,
      fields,
    });
  }

  /**
   * Update invoice
   */
  async updateInvoice(id: string, fields: Record<string, any>) {
    return this.call('crm.item.update', {
      entityTypeId: 31,
      id,
      fields,
    });
  }

  /**
   * Delete invoice
   */
  async deleteInvoice(id: string) {
    return this.call('crm.item.delete', {
      entityTypeId: 31,
      id,
    });
  }

  /**
   * Add products to invoice
   */
  async addInvoiceProducts(invoiceId: string, products: any[]) {
    return this.call('crm.item.productrow.set', {
      ownerType: 'SI', // Smart Invoice
      ownerId: invoiceId,
      productRows: products,
    });
  }

  // ==================== FIELDS ====================

  /**
   * Get field schema for an entity
   */
  async getFields(entityType: string) {
    const methodMap: Record<string, string> = {
      company: 'crm.company.fields',
      contact: 'crm.contact.fields',
      lead: 'crm.lead.fields',
      deal: 'crm.deal.fields',
      invoice: 'crm.item.fields',
    };

    const method = methodMap[entityType];
    if (!method) {
      throw new Error(`Unknown entity type: ${entityType}`);
    }

    if (entityType === 'invoice') {
      return this.call(method, { entityTypeId: 31 });
    }

    return this.call(method);
  }
}
