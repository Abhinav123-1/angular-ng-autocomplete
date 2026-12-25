import {Component, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {RouterLink} from '@angular/router';
import {AutocompleteLibModule} from 'autocomplete-lib';

@Component({
  selector: 'app-forms',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink, AutocompleteLibModule],
  templateUrl: './forms.component.html',
  styleUrls: ['./forms.component.scss']
})
export class FormsComponent implements OnInit {
  name = '';
  /**
   * Form
   */
  reactiveForm: FormGroup;


  public placeholder: string = 'Enter the Country Name';
  public keyword = 'name';
  public historyHeading: string = 'Recently selected';

  public countriesTemplate = ['Albania', 'Algeria', 'Andorra', 'Argentina', 'Armenia', 'Australia', 'Austria', 'Azerbaijan', 'Bangladesh', 'Belarus',
    'Belgium', 'Bolivia', 'Bosnia & Herzegovina', 'Brazil', 'Bulgaria', 'Cambodia', 'Canada', 'Chile', 'China', 'Colombia',
    'Croatia', 'Cyprus', 'Czech Republic', 'Denmark', 'Egypt', 'Estonia', 'Finland', 'France', 'Georgia', 'Germany',
    'Greece', 'Hungary', 'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel', 'Italy',
    'Japan', 'Kazakhstan', 'Kenya', 'Kosovo', 'Latvia', 'Liechtenstein', 'Lithuania', 'Luxembourg', 'Macedonia', 'Malaysia',
    'Malta', 'Mexico', 'Moldova', 'Monaco', 'Montenegro', 'Morocco', 'Netherlands', 'New Zealand', 'Nigeria', 'Norway',
    'Poland', 'Portugal', 'Romania', 'Russia', 'San Marino', 'Serbia', 'Slovakia', 'Slovenia', 'South Africa', 'South Korea',
    'Spain', 'Sweden', 'Switzerland', 'Thailand', 'Turkey', 'Ukraine', 'United Kingdom', 'United States', 'Vatican City', 'Vietnam'];

  /*
    public countriesTemplate = [{name: 'Albania'}, {name: 'Andorra'}, {name: 'Armenia'}, {name: 'Austria'}];
  */


  public countriesReactive = [
    {id: 1, name: 'Albania'},
    {id: 2, name: 'Algeria'},
    {id: 3, name: 'Argentina'},
    {id: 4, name: 'Australia'},
    {id: 5, name: 'Austria'},
    {id: 6, name: 'Bangladesh'},
    {id: 7, name: 'Belgium'},
    {id: 8, name: 'Brazil'},
    {id: 9, name: 'Bulgaria'},
    {id: 10, name: 'Canada'},
    {id: 11, name: 'Chile'},
    {id: 12, name: 'China'},
    {id: 13, name: 'Colombia'},
    {id: 14, name: 'Croatia'},
    {id: 15, name: 'Czech Republic'},
    {id: 16, name: 'Denmark'},
    {id: 17, name: 'Egypt'},
    {id: 18, name: 'Estonia'},
    {id: 19, name: 'Finland'},
    {id: 20, name: 'France'},
    {id: 21, name: 'Georgia'},
    {id: 22, name: 'Germany'},
    {id: 23, name: 'Greece'},
    {id: 24, name: 'Hungary'},
    {id: 25, name: 'Iceland'},
    {id: 26, name: 'India'},
    {id: 27, name: 'Indonesia'},
    {id: 28, name: 'Ireland'},
    {id: 29, name: 'Italy'},
    {id: 30, name: 'Japan'},
    {id: 31, name: 'Kenya'},
    {id: 32, name: 'Mexico'},
    {id: 33, name: 'Montenegro'},
    {id: 34, name: 'Netherlands'},
    {id: 35, name: 'New Zealand'},
    {id: 36, name: 'Nigeria'},
    {id: 37, name: 'Norway'},
    {id: 38, name: 'Poland'},
    {id: 39, name: 'Portugal'},
    {id: 40, name: 'Romania'},
    {id: 41, name: 'Russia'},
    {id: 42, name: 'Serbia'},
    {id: 43, name: 'Slovakia'},
    {id: 44, name: 'Slovenia'},
    {id: 45, name: 'South Africa'},
    {id: 46, name: 'South Korea'},
    {id: 47, name: 'Spain'},
    {id: 48, name: 'Sweden'},
    {id: 49, name: 'Switzerland'},
    {id: 50, name: 'Turkey'},
    {id: 51, name: 'Ukraine'},
    {id: 52, name: 'United Kingdom'},
    {id: 53, name: 'United States'},
    {id: 54, name: 'Vietnam'}
  ];


  constructor(private _fb: FormBuilder) {
    this.reactiveForm = _fb.group({
      name: [{value: '', disabled: false}, Validators.required]
    });

    this.reactiveForm.patchValue({
      name:
        {value: 1, name: 'Albania'}
    });
  }

  ngOnInit() {
  }

  set() {
    this.name = 'test';
    console.log('countriesTemplate', this.countriesTemplate);
    console.log('selected', this.name);
  }

  reset() {
    this.name = '';
  }

  /**
   * Submit template form
   */
  submitTemplateForm(value) {
    console.log(value);
  }

  /**
   * Submit reactive form
   */
  submitReactiveForm() {
    if (this.reactiveForm.valid) {
      console.log(this.reactiveForm.value);
    }
  }
}
