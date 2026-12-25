import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable, of} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import {DirectoryUser} from '../models/user';

export interface RepoSearchResponse {
  total_count: number;
  incomplete_results: boolean;
  items: any[];
}

const FALLBACK_USERS: DirectoryUser[] = [
  {id: 1, name: 'Emily Johnson', email: 'emily.johnson@example.com', company: 'Northwind Labs', city: 'San Francisco', role: 'Sales Manager'},
  {id: 2, name: 'Michael Williams', email: 'michael.williams@example.com', company: 'Globex', city: 'Austin', role: 'Developer'},
  {id: 3, name: 'Sophia Brown', email: 'sophia.brown@example.com', company: 'Initech', city: 'Seattle', role: 'Designer'},
  {id: 4, name: 'James Davis', email: 'james.davis@example.com', company: 'Umbrella Corp', city: 'Chicago', role: 'Product Manager'},
  {id: 5, name: 'Olivia Miller', email: 'olivia.miller@example.com', company: 'Hooli', city: 'New York', role: 'Engineer'},
  {id: 6, name: 'Daniel Wilson', email: 'daniel.wilson@example.com', company: 'Stark Industries', city: 'Boston', role: 'Data Analyst'},
  {id: 7, name: 'Emma Moore', email: 'emma.moore@example.com', company: 'Wayne Enterprises', city: 'Denver', role: 'Marketing Lead'},
  {id: 8, name: 'William Taylor', email: 'william.taylor@example.com', company: 'Acme Corp', city: 'Portland', role: 'Support Engineer'},
  {id: 9, name: 'Ava Anderson', email: 'ava.anderson@example.com', company: 'Cyberdyne', city: 'Miami', role: 'QA Engineer'},
  {id: 10, name: 'Noah Thomas', email: 'noah.thomas@example.com', company: 'Soylent', city: 'Atlanta', role: 'DevOps Engineer'},
  {id: 11, name: 'Mia Jackson', email: 'mia.jackson@example.com', company: 'Pied Piper', city: 'Palo Alto', role: 'Frontend Developer'},
  {id: 12, name: 'Lucas White', email: 'lucas.white@example.com', company: 'Massive Dynamic', city: 'Los Angeles', role: 'Backend Developer'}
];

@Injectable({
  providedIn: 'root'
})
export class DataService {
  constructor(private _http: HttpClient) {
  }

  /**
   * Search GitHub repositories by name.
   * The component filters on the `name` keyword, so `in:name` keeps results relevant.
   */
  getRepos(value: string, page = 1, perPage = 10): Observable<RepoSearchResponse> {
    const query = encodeURIComponent(`${value} in:name`);
    return this._http.get<RepoSearchResponse>(
      `https://api.github.com/search/repositories?q=${query}&sort=stars&order=desc&per_page=${perPage}&page=${page}`
    );
  }

  /**
   * Load a directory of 50 users from DummyJSON and normalise the fields
   * used by the demo. Falls back to a small local list if the API is unreachable.
   */
  getUsers(): Observable<DirectoryUser[]> {
    return this._http.get<any>(
      'https://dummyjson.com/users?limit=50&skip=0&select=id,firstName,lastName,email,company,address,role'
    ).pipe(
      map(response => (response?.users ?? []).map((user: any) => ({
        id: user.id,
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
        company: user.company?.name ?? 'Independent',
        city: user.address?.city ?? '',
        role: user.company?.title ?? user.role ?? ''
      }))),
      catchError(() => of(FALLBACK_USERS))
    );
  }
}
