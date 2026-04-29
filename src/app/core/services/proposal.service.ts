import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProposalConfig } from '../models/proposal.interface';

@Injectable({ providedIn: 'root' })
export class ProposalService {
  private http = inject(HttpClient);

  loadConfig(path = '/assets/data/proposal-config.json'): Observable<ProposalConfig> {
    return this.http.get<ProposalConfig>(path);
  }
}