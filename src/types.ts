/**
 * Cloudflare Workers environment bindings
 */
export interface Env {
  BITRIX_BASE_URL: string;
  BITRIX_TOKEN: string;
  NODE_ENV?: string;
}

/**
 * Bitrix24 API response structure
 */
export interface BitrixResponse<T = any> {
  result?: T;
  total?: number;
  next?: number;
  error?: string;
  error_description?: string;
}

/**
 * Bitrix24 Company entity
 */
export interface BitrixCompany {
  ID: string;
  TITLE: string;
  COMPANY_TYPE?: string;
  INDUSTRY?: string;
  EMPLOYEES?: string;
  PHONE?: Array<{ VALUE: string; VALUE_TYPE: string }>;
  EMAIL?: Array<{ VALUE: string; VALUE_TYPE: string }>;
  WEB?: Array<{ VALUE: string; VALUE_TYPE: string }>;
  ADDRESS?: string;
  ADDRESS_2?: string;
  ADDRESS_CITY?: string;
  ADDRESS_POSTAL_CODE?: string;
  ADDRESS_REGION?: string;
  ADDRESS_PROVINCE?: string;
  ADDRESS_COUNTRY?: string;
  COMMENTS?: string;
  CREATED_DATE?: string;
  DATE_MODIFY?: string;
}

/**
 * MCP Tool definition
 */
export interface MCPTool {
  name: string;
  description: string;
  inputSchema: {
    type: string;
    properties: Record<string, any>;
    required?: string[];
  };
}

/**
 * MCP Tool execution request
 */
export interface MCPToolRequest {
  name: string;
  arguments?: Record<string, any>;
}

/**
 * MCP Tool execution response
 */
export interface MCPToolResponse {
  content: Array<{
    type: string;
    text: string;
  }>;
  isError?: boolean;
}
