import { Client, Databases, Account } from "https://cdn.jsdelivr.net/npm/appwrite@13.0.0/+esm";

const RETRY_CONFIG = {
  maxAttempts: 3,
  baseDelay: 1000,
  maxDelay: 10000,
  backoffMultiplier: 2,
  retryOn: ['network', 'rate_limit', 'server_error']
};

const client = new Client();

client
  .setEndpoint("https://fra.cloud.appwrite.io/v1")
  .setProject("69861bb40007b702b3cb");  

export const account = new Account(client);
export const databases = new Databases(client);

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function shouldRetry(error) {
  const retryableStatuses = [408, 429, 500, 502, 503, 504];
  const errorMessage = String(error).toLowerCase();
  
  if (error.response?.status && retryableStatuses.includes(error.response.status)) {
    return true;
  }
  
  return RETRY_CONFIG.retryOn.some(type => 
    errorMessage.includes(type) || 
    errorMessage.includes('fetch') ||
    errorMessage.includes('network') ||
    errorMessage.includes('connection')
  );
}

async function getDelay(attempt) {
  const delay = Math.min(
    RETRY_CONFIG.baseDelay * Math.pow(RETRY_CONFIG.backoffMultiplier, attempt),
    RETRY_CONFIG.maxDelay
  );
  const jitter = delay * 0.2 * Math.random();
  return delay + jitter;
}

export async function createDoc(dbId, collectionId, data, options = {}) {
  const { maxAttempts = RETRY_CONFIG.maxAttempts } = options;
  
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await databases.createDocument(dbId, collectionId, "unique()", data);
    } catch (error) {
      if (attempt === maxAttempts - 1 || !shouldRetry(error)) {
        throw error;
      }
      
      const delay = await getDelay(attempt);
      console.warn(`[Appwrite] Retry ${attempt + 1}/${maxAttempts} after ${delay.toFixed(0)}ms:`, error.message);
      await sleep(delay);
    }
  }
  throw new Error('Max retries exceeded');
}

export async function getDocs(dbId, collectionId, options = {}) {
  const { maxAttempts = RETRY_CONFIG.maxAttempts } = options;
  
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await databases.listDocuments(dbId, collectionId);
    } catch (error) {
      if (attempt === maxAttempts - 1 || !shouldRetry(error)) {
        throw error;
      }
      
      const delay = await getDelay(attempt);
      console.warn(`[Appwrite] Retry ${attempt + 1}/${maxAttempts} after ${delay.toFixed(0)}ms:`, error.message);
      await sleep(delay);
    }
  }
  throw new Error('Max retries exceeded');
}

export async function getDocument(dbId, collectionId, docId, options = {}) {
  const { maxAttempts = RETRY_CONFIG.maxAttempts } = options;
  
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await databases.getDocument(dbId, collectionId, docId);
    } catch (error) {
      if (attempt === maxAttempts - 1 || !shouldRetry(error)) {
        throw error;
      }
      
      const delay = await getDelay(attempt);
      console.warn(`[Appwrite] Retry ${attempt + 1}/${maxAttempts} after ${delay.toFixed(0)}ms:`, error.message);
      await sleep(delay);
    }
  }
  throw new Error('Max retries exceeded');
}

export async function updateDocument(dbId, collectionId, docId, data, options = {}) {
  const { maxAttempts = RETRY_CONFIG.maxAttempts } = options;
  
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await databases.updateDocument(dbId, collectionId, docId, data);
    } catch (error) {
      if (attempt === maxAttempts - 1 || !shouldRetry(error)) {
        throw error;
      }
      
      const delay = await getDelay(attempt);
      console.warn(`[Appwrite] Retry ${attempt + 1}/${maxAttempts} after ${delay.toFixed(0)}ms:`, error.message);
      await sleep(delay);
    }
  }
  throw new Error('Max retries exceeded');
}

export async function deleteDocument(dbId, collectionId, docId, options = {}) {
  const { maxAttempts = RETRY_CONFIG.maxAttempts } = options;
  
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await databases.deleteDocument(dbId, collectionId, docId);
    } catch (error) {
      if (attempt === maxAttempts - 1 || !shouldRetry(error)) {
        throw error;
      }
      
      const delay = await getDelay(attempt);
      console.warn(`[Appwrite] Retry ${attempt + 1}/${maxAttempts} after ${delay.toFixed(0)}ms:`, error.message);
      await sleep(delay);
    }
  }
  throw new Error('Max retries exceeded');
}