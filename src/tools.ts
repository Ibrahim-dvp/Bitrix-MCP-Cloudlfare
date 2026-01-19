/**
 * MCP Tools for Bitrix24 - Complete CRUD Operations
 * Companies, Contacts, Leads, Deals, Invoices + Fields Discovery
 */

import type { MCPTool, MCPToolRequest, MCPToolResponse, Env } from './types';
import { BitrixAPI } from './bitrix-api';

/**
 * Available MCP tools (32 total)
 */
export const tools: MCPTool[] = [
  // ==================== COMPANIES (6) ====================
  {
    name: 'bitrix_company_list',
    description: 'List companies from Bitrix24 CRM with pagination',
    inputSchema: {
      type: 'object',
      properties: {
        start: { type: 'number', description: 'Starting position (default: 0)' },
        limit: { type: 'number', description: 'Records to return (default: 50)' },
      },
    },
  },
  {
    name: 'bitrix_company_get',
    description: 'Get a specific company by ID with all details',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Company ID' },
      },
      required: ['id'],
    },
  },
  {
    name: 'bitrix_company_search',
    description: 'Search companies by name (partial match)',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Search query' },
      },
      required: ['query'],
    },
  },
  {
    name: 'bitrix_company_create',
    description: 'Create a new company in Bitrix24 CRM',
    inputSchema: {
      type: 'object',
      properties: {
        title: { type: 'string', description: 'Company name (required)' },
        company_type: { type: 'string', description: 'Company type' },
        phone: { type: 'string', description: 'Phone number' },
        email: { type: 'string', description: 'Email address' },
        web: { type: 'string', description: 'Website URL' },
        address_city: { type: 'string', description: 'City' },
      },
      required: ['title'],
    },
  },
  {
    name: 'bitrix_company_update',
    description: 'Update an existing company',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Company ID' },
        title: { type: 'string', description: 'Company name' },
        phone: { type: 'string', description: 'Phone number' },
        email: { type: 'string', description: 'Email' },
      },
      required: ['id'],
    },
  },
  {
    name: 'bitrix_company_delete',
    description: 'Delete a company by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Company ID' },
      },
      required: ['id'],
    },
  },

  // ==================== CONTACTS (6) ====================
  {
    name: 'bitrix_contact_list',
    description: 'List contacts from Bitrix24 CRM with pagination',
    inputSchema: {
      type: 'object',
      properties: {
        start: { type: 'number', description: 'Starting position (default: 0)' },
        limit: { type: 'number', description: 'Records to return (default: 50)' },
      },
    },
  },
  {
    name: 'bitrix_contact_get',
    description: 'Get a specific contact by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Contact ID' },
      },
      required: ['id'],
    },
  },
  {
    name: 'bitrix_contact_search',
    description: 'Search contacts by name (first or last name)',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Search query' },
      },
      required: ['query'],
    },
  },
  {
    name: 'bitrix_contact_create',
    description: 'Create a new contact',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'First name (required)' },
        last_name: { type: 'string', description: 'Last name' },
        phone: { type: 'string', description: 'Phone number' },
        email: { type: 'string', description: 'Email address' },
        company_id: { type: 'string', description: 'Associated company ID' },
      },
      required: ['name'],
    },
  },
  {
    name: 'bitrix_contact_update',
    description: 'Update an existing contact',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Contact ID' },
        name: { type: 'string', description: 'First name' },
        last_name: { type: 'string', description: 'Last name' },
        phone: { type: 'string', description: 'Phone' },
        email: { type: 'string', description: 'Email' },
      },
      required: ['id'],
    },
  },
  {
    name: 'bitrix_contact_delete',
    description: 'Delete a contact by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Contact ID' },
      },
      required: ['id'],
    },
  },

  // ==================== LEADS (6) ====================
  {
    name: 'bitrix_lead_list',
    description: 'List leads from Bitrix24 CRM with pagination',
    inputSchema: {
      type: 'object',
      properties: {
        start: { type: 'number', description: 'Starting position (default: 0)' },
        limit: { type: 'number', description: 'Records to return (default: 50)' },
      },
    },
  },
  {
    name: 'bitrix_lead_get',
    description: 'Get a specific lead by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Lead ID' },
      },
      required: ['id'],
    },
  },
  {
    name: 'bitrix_lead_search',
    description: 'Search leads by title or name',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Search query' },
      },
      required: ['query'],
    },
  },
  {
    name: 'bitrix_lead_create',
    description: 'Create a new lead',
    inputSchema: {
      type: 'object',
      properties: {
        title: { type: 'string', description: 'Lead title (required)' },
        name: { type: 'string', description: 'Contact first name' },
        last_name: { type: 'string', description: 'Contact last name' },
        phone: { type: 'string', description: 'Phone number' },
        email: { type: 'string', description: 'Email address' },
        opportunity: { type: 'number', description: 'Expected revenue' },
      },
      required: ['title'],
    },
  },
  {
    name: 'bitrix_lead_update',
    description: 'Update an existing lead',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Lead ID' },
        title: { type: 'string', description: 'Lead title' },
        status_id: { type: 'string', description: 'Status ID' },
        opportunity: { type: 'number', description: 'Expected revenue' },
      },
      required: ['id'],
    },
  },
  {
    name: 'bitrix_lead_delete',
    description: 'Delete a lead by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Lead ID' },
      },
      required: ['id'],
    },
  },

  // ==================== DEALS (6) ====================
  {
    name: 'bitrix_deal_list',
    description: 'List deals from Bitrix24 CRM with pagination',
    inputSchema: {
      type: 'object',
      properties: {
        start: { type: 'number', description: 'Starting position (default: 0)' },
        limit: { type: 'number', description: 'Records to return (default: 50)' },
      },
    },
  },
  {
    name: 'bitrix_deal_get',
    description: 'Get a specific deal by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Deal ID' },
      },
      required: ['id'],
    },
  },
  {
    name: 'bitrix_deal_search',
    description: 'Search deals by title',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Search query' },
      },
      required: ['query'],
    },
  },
  {
    name: 'bitrix_deal_create',
    description: 'Create a new deal',
    inputSchema: {
      type: 'object',
      properties: {
        title: { type: 'string', description: 'Deal title (required)' },
        company_id: { type: 'string', description: 'Associated company ID' },
        contact_id: { type: 'string', description: 'Associated contact ID' },
        opportunity: { type: 'number', description: 'Deal amount' },
        currency_id: { type: 'string', description: 'Currency code (e.g., EUR, USD)' },
      },
      required: ['title'],
    },
  },
  {
    name: 'bitrix_deal_update',
    description: 'Update an existing deal',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Deal ID' },
        title: { type: 'string', description: 'Deal title' },
        stage_id: { type: 'string', description: 'Stage ID' },
        opportunity: { type: 'number', description: 'Deal amount' },
      },
      required: ['id'],
    },
  },
  {
    name: 'bitrix_deal_delete',
    description: 'Delete a deal by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Deal ID' },
      },
      required: ['id'],
    },
  },

  // ==================== INVOICES (7) ====================
  {
    name: 'bitrix_invoice_list',
    description: 'List invoices (Smart Invoices) from Bitrix24 CRM',
    inputSchema: {
      type: 'object',
      properties: {
        start: { type: 'number', description: 'Starting position (default: 0)' },
        limit: { type: 'number', description: 'Records to return (default: 50)' },
      },
    },
  },
  {
    name: 'bitrix_invoice_get',
    description: 'Get a specific invoice by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Invoice ID' },
      },
      required: ['id'],
    },
  },
  {
    name: 'bitrix_invoice_search',
    description: 'Search invoices by title',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Search query' },
      },
      required: ['query'],
    },
  },
  {
    name: 'bitrix_invoice_create',
    description: 'Create a new invoice',
    inputSchema: {
      type: 'object',
      properties: {
        title: { type: 'string', description: 'Invoice number/title (required)' },
        company_id: { type: 'string', description: 'Associated company ID' },
        contact_id: { type: 'string', description: 'Associated contact ID' },
        opportunity: { type: 'number', description: 'Invoice total amount' },
        currency_id: { type: 'string', description: 'Currency code (e.g., EUR)' },
      },
      required: ['title'],
    },
  },
  {
    name: 'bitrix_invoice_update',
    description: 'Update an existing invoice',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Invoice ID' },
        title: { type: 'string', description: 'Invoice title' },
        opportunity: { type: 'number', description: 'Invoice amount' },
      },
      required: ['id'],
    },
  },
  {
    name: 'bitrix_invoice_delete',
    description: 'Delete an invoice by ID',
    inputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string', description: 'Invoice ID' },
      },
      required: ['id'],
    },
  },
  {
    name: 'bitrix_invoice_add_products',
    description: 'Add product rows to an invoice',
    inputSchema: {
      type: 'object',
      properties: {
        invoice_id: { type: 'string', description: 'Invoice ID' },
        products: {
          type: 'array',
          description: 'Array of products',
          items: {
            type: 'object',
            properties: {
              productName: { type: 'string', description: 'Product name' },
              quantity: { type: 'number', description: 'Quantity' },
              price: { type: 'number', description: 'Unit price' },
            },
          },
        },
      },
      required: ['invoice_id', 'products'],
    },
  },

  // ==================== FIELDS (1) ====================
  {
    name: 'bitrix_fields_get',
    description: 'Get field schema for an entity type (company, contact, lead, deal, invoice)',
    inputSchema: {
      type: 'object',
      properties: {
        entity_type: {
          type: 'string',
          description: 'Entity type: company, contact, lead, deal, or invoice',
          enum: ['company', 'contact', 'lead', 'deal', 'invoice'],
        },
      },
      required: ['entity_type'],
    },
  },
];

/**
 * Execute MCP tool
 */
export async function executeTool(
  request: MCPToolRequest,
  env: Env
): Promise<MCPToolResponse> {
  const api = new BitrixAPI(env);
  const args = request.arguments || {};

  try {
    let result: any;

    switch (request.name) {
      // ==================== COMPANIES ====================
      case 'bitrix_company_list':
        result = await api.listCompanies({ start: args.start, limit: args.limit });
        break;

      case 'bitrix_company_get':
        if (!args.id) throw new Error('Company ID is required');
        result = await api.getCompany(args.id);
        break;

      case 'bitrix_company_search':
        if (!args.query) throw new Error('Search query is required');
        result = await api.searchCompanies(args.query);
        break;

      case 'bitrix_company_create':
        if (!args.title) throw new Error('Company title is required');
        result = await api.createCompany(buildCompanyFields(args));
        break;

      case 'bitrix_company_update':
        if (!args.id) throw new Error('Company ID is required');
        result = await api.updateCompany(args.id, buildCompanyFields(args));
        break;

      case 'bitrix_company_delete':
        if (!args.id) throw new Error('Company ID is required');
        result = await api.deleteCompany(args.id);
        break;

      // ==================== CONTACTS ====================
      case 'bitrix_contact_list':
        result = await api.listContacts({ start: args.start, limit: args.limit });
        break;

      case 'bitrix_contact_get':
        if (!args.id) throw new Error('Contact ID is required');
        result = await api.getContact(args.id);
        break;

      case 'bitrix_contact_search':
        if (!args.query) throw new Error('Search query is required');
        result = await api.searchContacts(args.query);
        break;

      case 'bitrix_contact_create':
        if (!args.name) throw new Error('Contact name is required');
        result = await api.createContact(buildContactFields(args));
        break;

      case 'bitrix_contact_update':
        if (!args.id) throw new Error('Contact ID is required');
        result = await api.updateContact(args.id, buildContactFields(args));
        break;

      case 'bitrix_contact_delete':
        if (!args.id) throw new Error('Contact ID is required');
        result = await api.deleteContact(args.id);
        break;

      // ==================== LEADS ====================
      case 'bitrix_lead_list':
        result = await api.listLeads({ start: args.start, limit: args.limit });
        break;

      case 'bitrix_lead_get':
        if (!args.id) throw new Error('Lead ID is required');
        result = await api.getLead(args.id);
        break;

      case 'bitrix_lead_search':
        if (!args.query) throw new Error('Search query is required');
        result = await api.searchLeads(args.query);
        break;

      case 'bitrix_lead_create':
        if (!args.title) throw new Error('Lead title is required');
        result = await api.createLead(buildLeadFields(args));
        break;

      case 'bitrix_lead_update':
        if (!args.id) throw new Error('Lead ID is required');
        result = await api.updateLead(args.id, buildLeadFields(args));
        break;

      case 'bitrix_lead_delete':
        if (!args.id) throw new Error('Lead ID is required');
        result = await api.deleteLead(args.id);
        break;

      // ==================== DEALS ====================
      case 'bitrix_deal_list':
        result = await api.listDeals({ start: args.start, limit: args.limit });
        break;

      case 'bitrix_deal_get':
        if (!args.id) throw new Error('Deal ID is required');
        result = await api.getDeal(args.id);
        break;

      case 'bitrix_deal_search':
        if (!args.query) throw new Error('Search query is required');
        result = await api.searchDeals(args.query);
        break;

      case 'bitrix_deal_create':
        if (!args.title) throw new Error('Deal title is required');
        result = await api.createDeal(buildDealFields(args));
        break;

      case 'bitrix_deal_update':
        if (!args.id) throw new Error('Deal ID is required');
        result = await api.updateDeal(args.id, buildDealFields(args));
        break;

      case 'bitrix_deal_delete':
        if (!args.id) throw new Error('Deal ID is required');
        result = await api.deleteDeal(args.id);
        break;

      // ==================== INVOICES ====================
      case 'bitrix_invoice_list':
        result = await api.listInvoices({ start: args.start, limit: args.limit });
        break;

      case 'bitrix_invoice_get':
        if (!args.id) throw new Error('Invoice ID is required');
        result = await api.getInvoice(args.id);
        break;

      case 'bitrix_invoice_search':
        if (!args.query) throw new Error('Search query is required');
        result = await api.searchInvoices(args.query);
        break;

      case 'bitrix_invoice_create':
        if (!args.title) throw new Error('Invoice title is required');
        result = await api.createInvoice(buildInvoiceFields(args));
        break;

      case 'bitrix_invoice_update':
        if (!args.id) throw new Error('Invoice ID is required');
        result = await api.updateInvoice(args.id, buildInvoiceFields(args));
        break;

      case 'bitrix_invoice_delete':
        if (!args.id) throw new Error('Invoice ID is required');
        result = await api.deleteInvoice(args.id);
        break;

      case 'bitrix_invoice_add_products':
        if (!args.invoice_id) throw new Error('Invoice ID is required');
        if (!args.products || !Array.isArray(args.products)) {
          throw new Error('Products array is required');
        }
        result = await api.addInvoiceProducts(args.invoice_id, args.products);
        break;

      // ==================== FIELDS ====================
      case 'bitrix_fields_get':
        if (!args.entity_type) throw new Error('Entity type is required');
        result = await api.getFields(args.entity_type);
        break;

      default:
        throw new Error(`Unknown tool: ${request.name}`);
    }

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(result, null, 2),
        },
      ],
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return {
      content: [
        {
          type: 'text',
          text: `Error: ${errorMessage}`,
        },
      ],
      isError: true,
    };
  }
}

// ==================== FIELD BUILDERS ====================

function buildCompanyFields(args: Record<string, any>): Record<string, any> {
  const fields: Record<string, any> = {};

  if (args.title) fields.TITLE = args.title;
  if (args.company_type) fields.COMPANY_TYPE = args.company_type;
  if (args.phone) fields.PHONE = [{ VALUE: args.phone, VALUE_TYPE: 'WORK' }];
  if (args.email) fields.EMAIL = [{ VALUE: args.email, VALUE_TYPE: 'WORK' }];
  if (args.web) fields.WEB = [{ VALUE: args.web, VALUE_TYPE: 'WORK' }];
  if (args.address) fields.ADDRESS = args.address;
  if (args.address_city) fields.ADDRESS_CITY = args.address_city;
  if (args.address_postal_code) fields.ADDRESS_POSTAL_CODE = args.address_postal_code;
  if (args.address_country) fields.ADDRESS_COUNTRY = args.address_country;
  if (args.comments) fields.COMMENTS = args.comments;

  return fields;
}

function buildContactFields(args: Record<string, any>): Record<string, any> {
  const fields: Record<string, any> = {};

  if (args.name) fields.NAME = args.name;
  if (args.last_name) fields.LAST_NAME = args.last_name;
  if (args.phone) fields.PHONE = [{ VALUE: args.phone, VALUE_TYPE: 'WORK' }];
  if (args.email) fields.EMAIL = [{ VALUE: args.email, VALUE_TYPE: 'WORK' }];
  if (args.company_id) fields.COMPANY_ID = args.company_id;
  if (args.comments) fields.COMMENTS = args.comments;

  return fields;
}

function buildLeadFields(args: Record<string, any>): Record<string, any> {
  const fields: Record<string, any> = {};

  if (args.title) fields.TITLE = args.title;
  if (args.name) fields.NAME = args.name;
  if (args.last_name) fields.LAST_NAME = args.last_name;
  if (args.phone) fields.PHONE = [{ VALUE: args.phone, VALUE_TYPE: 'WORK' }];
  if (args.email) fields.EMAIL = [{ VALUE: args.email, VALUE_TYPE: 'WORK' }];
  if (args.opportunity) fields.OPPORTUNITY = args.opportunity;
  if (args.currency_id) fields.CURRENCY_ID = args.currency_id;
  if (args.status_id) fields.STATUS_ID = args.status_id;
  if (args.comments) fields.COMMENTS = args.comments;

  return fields;
}

function buildDealFields(args: Record<string, any>): Record<string, any> {
  const fields: Record<string, any> = {};

  if (args.title) fields.TITLE = args.title;
  if (args.company_id) fields.COMPANY_ID = args.company_id;
  if (args.contact_id) fields.CONTACT_ID = args.contact_id;
  if (args.opportunity) fields.OPPORTUNITY = args.opportunity;
  if (args.currency_id) fields.CURRENCY_ID = args.currency_id;
  if (args.stage_id) fields.STAGE_ID = args.stage_id;
  if (args.comments) fields.COMMENTS = args.comments;

  return fields;
}

function buildInvoiceFields(args: Record<string, any>): Record<string, any> {
  const fields: Record<string, any> = {};

  if (args.title) fields.TITLE = args.title;
  if (args.company_id) fields.COMPANY_ID = args.company_id;
  if (args.contact_id) fields.CONTACT_ID = args.contact_id;
  if (args.opportunity) fields.OPPORTUNITY = args.opportunity;
  if (args.currency_id) fields.CURRENCY_ID = args.currency_id;
  if (args.comments) fields.COMMENTS = args.comments;

  return fields;
}
