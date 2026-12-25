import {Component, OnInit, ViewChild} from '@angular/core';
import {CommonModule} from '@angular/common';
import {RouterLink} from '@angular/router';
import {AutocompleteLibModule} from 'autocomplete-lib';
import {DataService} from '../services/data.service';
import {Country} from '../models/countries';
import {DirectoryUser} from '../models/user';
import {Observable} from 'rxjs';
import {shareReplay, tap} from 'rxjs/operators';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink, AutocompleteLibModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  @ViewChild('ngAutoCompleteStatic') ngAutocompleteStatic;
  @ViewChild('ngAutoCompleteApi') ngAutocompleteApi;
  @ViewChild('userAuto') userAuto;

  public users$: Observable<DirectoryUser[]>;
  userInitialValue: DirectoryUser | null = null;

  items: any[] = [];
  public placeholder: string = 'Enter the Country Name';
  public keyword = 'name';
  public historyHeading: string = 'Recently selected';
  public isLoading: boolean = false;
  public isApiError: boolean = false;
  initialValue: Country = {
    id: 21,
    name: 'Georgia',
    population: 3.7,
    region: 'Asia'
  };

  private readonly reposPerPage = 10;
  private repoQuery = 'angular';
  private repoPage = 1;
  private hasMoreRepos = true;

  /**
   * Static Data
   */

  public countries: Country[] = [
    {id: 1, name: 'Albania', population: 2.8, region: 'Europe'},
    {id: 2, name: 'Algeria', population: 44.2, region: 'Africa'},
    {id: 3, name: 'Argentina', population: 45.8, region: 'South America'},
    {id: 4, name: 'Australia', population: 26.0, region: 'Oceania'},
    {id: 5, name: 'Austria', population: 9.0, region: 'Europe'},
    {id: 6, name: 'Bangladesh', population: 171.2, region: 'Asia'},
    {id: 7, name: 'Belgium', population: 11.6, region: 'Europe'},
    {id: 8, name: 'Brazil', population: 214.3, region: 'South America'},
    {id: 9, name: 'Bulgaria', population: 6.9, region: 'Europe'},
    {id: 10, name: 'Canada', population: 38.2, region: 'North America'},
    {id: 11, name: 'Chile', population: 19.1, region: 'South America'},
    {id: 12, name: 'China', population: 1425.9, region: 'Asia'},
    {id: 13, name: 'Colombia', population: 51.5, region: 'South America'},
    {id: 14, name: 'Croatia', population: 4.0, region: 'Europe'},
    {id: 15, name: 'Czech Republic', population: 10.7, region: 'Europe'},
    {id: 16, name: 'Denmark', population: 5.8, region: 'Europe'},
    {id: 17, name: 'Egypt', population: 102.3, region: 'Africa'},
    {id: 18, name: 'Estonia', population: 1.3, region: 'Europe'},
    {id: 19, name: 'Finland', population: 5.5, region: 'Europe'},
    {id: 20, name: 'France', population: 67.8, region: 'Europe'},
    {id: 21, name: 'Georgia', population: 3.7, region: 'Asia'},
    {id: 22, name: 'Germany', population: 83.2, region: 'Europe'},
    {id: 23, name: 'Greece', population: 10.4, region: 'Europe'},
    {id: 24, name: 'Hungary', population: 9.7, region: 'Europe'},
    {id: 25, name: 'Iceland', population: 0.4, region: 'Europe'},
    {id: 26, name: 'India', population: 1417.2, region: 'Asia'},
    {id: 27, name: 'Indonesia', population: 273.8, region: 'Asia'},
    {id: 28, name: 'Ireland', population: 5.0, region: 'Europe'},
    {id: 29, name: 'Italy', population: 59.1, region: 'Europe'},
    {id: 30, name: 'Japan', population: 125.7, region: 'Asia'},
    {id: 31, name: 'Kenya', population: 53.0, region: 'Africa'},
    {id: 32, name: 'Latvia', population: 1.9, region: 'Europe'},
    {id: 33, name: 'Lithuania', population: 2.8, region: 'Europe'},
    {id: 34, name: 'Mexico', population: 128.9, region: 'North America'},
    {id: 35, name: 'Montenegro', population: 0.6, region: 'Europe'},
    {id: 36, name: 'Morocco', population: 37.1, region: 'Africa'},
    {id: 37, name: 'Netherlands', population: 17.1, region: 'Europe'},
    {id: 38, name: 'New Zealand', population: 5.1, region: 'Oceania'},
    {id: 39, name: 'Nigeria', population: 206.1, region: 'Africa'},
    {id: 40, name: 'Norway', population: 5.4, region: 'Europe'},
    {id: 41, name: 'Poland', population: 37.9, region: 'Europe'},
    {id: 42, name: 'Portugal', population: 10.3, region: 'Europe'},
    {id: 43, name: 'Romania', population: 19.3, region: 'Europe'},
    {id: 44, name: 'Russia', population: 144.1, region: 'Europe'},
    {id: 45, name: 'Serbia', population: 6.9, region: 'Europe'},
    {id: 46, name: 'Slovakia', population: 5.5, region: 'Europe'},
    {id: 47, name: 'Slovenia', population: 2.1, region: 'Europe'},
    {id: 48, name: 'South Africa', population: 59.4, region: 'Africa'},
    {id: 49, name: 'South Korea', population: 51.3, region: 'Asia'},
    {id: 50, name: 'Spain', population: 47.4, region: 'Europe'},
    {id: 51, name: 'Sweden', population: 10.4, region: 'Europe'},
    {id: 52, name: 'Switzerland', population: 8.7, region: 'Europe'},
    {id: 53, name: 'Turkey', population: 84.8, region: 'Asia'},
    {id: 54, name: 'Ukraine', population: 43.5, region: 'Europe'},
    {id: 55, name: 'United Kingdom', population: 67.3, region: 'Europe'},
    {id: 56, name: 'United States', population: 331.9, region: 'North America'},
    {id: 57, name: 'Vietnam', population: 97.3, region: 'Asia'}
  ];

  constructor(private _dataService: DataService) {
  }

  ngOnInit() {
    this.users$ = this._dataService.getUsers().pipe(
      tap(users => this.userInitialValue = users[0] ?? null),
      shareReplay(1)
    );

    // Load a default set of repositories so the API demo is populated immediately.
    this.searchRepos(this.repoQuery);
  }

  /**
   * API Data  (Filter on server)
   */
  onChangeSearch(term: string) {
    const query = (term || '').trim();
    this.searchRepos(query || 'angular');
  }

  private searchRepos(query: string, append: boolean = false) {
    const page = append ? this.repoPage + 1 : 1;
    this.isLoading = true;
    this.isApiError = false;

    this._dataService.getRepos(query, page, this.reposPerPage).subscribe({
      next: res => {
        const incoming = res?.items ?? [];
        this.items = append ? [...this.items, ...incoming] : incoming;
        this.repoQuery = query;
        this.repoPage = page;
        this.hasMoreRepos = incoming.length === this.reposPerPage;
        this.isLoading = false;
      },
      error: err => {
        console.log('err', err);
        this.isApiError = true;
        if (!append) {
          this.items = [];
        }
        this.hasMoreRepos = false;
        this.isLoading = false;
      }
    });
  }

  selectEvent(item) {
    console.log('Selected item', item);
  }

  /**
   * Static
   */

  changeEventStatic(string: string) {
    console.log('string', string);
  }

  focusEventStatic(e) {
    console.log('focused', e);
  }

  clearEventStatic() {
    console.log('cleared');
  }

  scrollToEndStatic() {
    console.log('scrolled-to-bottom');
  }

  openedStatic() {
    console.log('opened');
  }

  closedStatic() {
    console.log('closed');
  }

  openStaticPanel(e): void {
    console.log('open');
    e.stopPropagation();
    this.ngAutocompleteStatic.open();
  }

  closeStaticPanel(e): void {
    console.log('close');
    e.stopPropagation();
    this.ngAutocompleteStatic.close();
  }

  focusStaticPanel(e): void {
    console.log('focus');
    e.stopPropagation();
    this.ngAutocompleteStatic.focus();
  }

  clearStatic(e): void {
    console.log('clear');
    e.stopPropagation();
    this.ngAutocompleteStatic.clear();
  }

  clearAndCloseStatic() {
    this.ngAutocompleteStatic.close();
    this.ngAutocompleteStatic.clear();
  }

  /**
   * End of Static
   */


  /**
   * API
   */

  focusedEventApi(e) {
    console.log('focused');
    // Retry loading the default results if the API card is empty.
    if (!this.items.length && !this.isLoading) {
      this.searchRepos(this.repoQuery || 'angular');
    }
  }

  openedEventApi() {
    console.log('opened');
  }

  closedEventApi() {
    console.log('closed');
  }

  clearEventApi() {
    console.log('cleared');
  }

  scrollToEndApi() {
    if (this.isLoading || !this.hasMoreRepos) {
      return;
    }
    this.searchRepos(this.repoQuery || 'angular', true);
  }

  openApiPanel(e): void {
    console.log('open');
    e.stopPropagation();
    this.ngAutocompleteApi.open();
  }

  closeApiPanel(e): void {
    console.log('close');
    e.stopPropagation();
    this.ngAutocompleteApi.close();
  }

  focusApiPanel(e): void {
    console.log('focus');
    e.stopPropagation();
    this.ngAutocompleteApi.focus();
  }

  /**
   * End of API
   */


  /**
   * API Data  (Filter on local)
   */

  userFocused(e) {
    console.log('focused');
  }

  selectUser(user) {
    console.log('Selected user', user);
  }

  onUserChange(term: string) {
    console.log('term', term);
  }

  scrollToEndUsers() {
    console.log('scrolled-to-bottom');
  }

  openUserPanel(e): void {
    console.log('open');
    e.stopPropagation();
    this.userAuto.open();
  }

  closeUserPanel(e): void {
    console.log('close');
    e.stopPropagation();
    this.userAuto.close();
  }

  focusUserPanel(e): void {
    console.log('focus');
    e.stopPropagation();
    this.userAuto.focus();
  }

  /* Custom filters */

  customFilter(items: Country[], query: string): Country[] {
    const needle = (query || '').trim().toLowerCase();
    return items.filter(item =>
      item.name.toLowerCase().includes(needle) ||
      item.region.toLowerCase().includes(needle)
    );
  }

  disableFilter = (items: any[]) => items;
}
