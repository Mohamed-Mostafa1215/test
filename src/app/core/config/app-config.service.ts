import { Injectable, ErrorHandler } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GlobalErrorHandler implements ErrorHandler {
  handleError(error: any): void {
    const chunkFailedMessage = /Loading chunk [\d]+ failed/;
    
    if (chunkFailedMessage.test(error.message)) {
      window.location.reload();
      return;
    }

    console.error('Nisab Global Error:', error);
    // In a real app, send to Sentry or similar
  }
}

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  readonly apiUrl = '/api'; // Proxied via BFF
  readonly version = '0.0.1-alpha';
  readonly appName = 'نِصاب';
}
