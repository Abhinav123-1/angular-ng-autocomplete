# Angular Autocomplete

> **Fork notice:** This is an updated fork of [angular-ng-autocomplete](https://github.com/gmerabishvili/angular-autocomplete), originally created by [Giorgi Merabishvili](https://github.com/gmerabishvili). This fork is maintained by [Abhinav123-1](https://github.com/Abhinav123-1) and supports **Angular 15 and newer**, with the demo app built using **Angular 22**.

## Live Demo

Try the demo app here: **[https://abhinav123-1.github.io/angular-ng-autocomplete/](https://abhinav123-1.github.io/angular-ng-autocomplete/)**

The demo includes static data, API-driven data, custom filters, infinite scroll, and both template-driven and reactive form examples.

Original project links:
* [Original demo](https://gmerabishvili.github.io/angular-ng-autocomplete/) by Giorgi Merabishvili
* [Stackblitz basic example](https://stackblitz.com/edit/angular-ng-autocomplete)
* [Stackblitz example with images](https://stackblitz.com/edit/angular-ng-autocomplete-with-images)
* [Stackblitz example with Angular forms API](https://stackblitz.com/edit/angular-ng-autocomplete-with-forms)


Table of contents
=================

  * [Features](#features)
  * [Getting started](#getting-started)
  * [Usage](#usage-sample)
  * [API](#api)
  * [Styles](#styles)
  * [Development and demo](#development-and-demo)
  * [Credits](#credits)

## Features
- [x] Flexible autocomplete with client/server filtering.
- [x] Variable properties and event bindings.
- [x] Selection history.
- [x] Custom item and 'not found' templates.
- [x] Infinite scroll.
- [x] Compatible with Angular forms API (Both Reactive and Template-driven forms).
- [x] Keyboard navigation.
- [x] Accessibility.
- [x] Supports Angular 15 and newer (standalone components and NgModule imports).
- [x] Demo app updated to Angular 22.

## Getting started
### Step 1: Install `@abhinavc-123/angular-ng-autocomplete`:

#### NPM
```shell
npm i @abhinavc-123/angular-ng-autocomplete
```

The package supports Angular 15 and newer. To build and package it locally:
```shell
npm install
npm run package
# The package tarball is generated in dist/autocomplete-lib/
```

### Step 2: Import the standalone component (Angular 15+ recommended)

```ts
import { Component } from '@angular/core';
import { AutocompleteComponent, HighlightPipe } from '@abhinavc-123/angular-ng-autocomplete';

@Component({
  selector: 'app-root',
  imports: [AutocompleteComponent, HighlightPipe],
  templateUrl: './app.component.html'
})
export class AppComponent {
  keyword = 'name';
  data = [
    { id: 1, name: 'Georgia' },
    { id: 2, name: 'Usa' },
    { id: 3, name: 'England' }
  ];
}
```

`AutocompleteLibModule` is still available for NgModule-based applications:

```ts
import { AutocompleteLibModule } from '@abhinavc-123/angular-ng-autocomplete';

@NgModule({
  declarations: [AppComponent],
  imports: [AutocompleteLibModule],
  bootstrap: [AppComponent]
})
export class AppModule {}
```

### Usage sample

```html
<div class="ng-autocomplete">
<ng-autocomplete 
  [data]="data"
  [searchKeyword]="keyword"
  placeholder="Select country"
  (selected)='selectEvent($event)'
  (inputChanged)='onChangeSearch($event)'
  (inputFocused)='onFocused($event)'
  [itemTemplate]="itemTemplate"
  [notFoundTemplate]="notFoundTemplate">                                 
</ng-autocomplete>

<ng-template #itemTemplate let-item>
<a [innerHTML]="item.name"></a>
</ng-template>

<ng-template #notFoundTemplate let-notFound>
<div [innerHTML]="notFound"></div>
</ng-template>
</div>

```
```javascript

class TestComponent {
  keyword = 'name';
  data = [
    {
      id: 1,
      name: 'Georgia'
    },
     {
       id: 2,
       name: 'Usa'
     },
     {
       id: 3,
       name: 'England'
     }
  ];


  selectEvent(item) {
    // do something with selected item
  }

  onChangeSearch(val: string) {
    // fetch remote data from here
    // And reassign the 'data' which is binded to 'data' property.
  }
  
  onFocused(e){
    // do something when input is focused
  }
}
```

## API
### Inputs
| Input  | Type | Default | Required | Description |
| ------------- | ------------- | ------------- | ------------- | ------------- |
| [data] | `Array<any>`  | `null` | yes | Items array. It can be array of strings or array of objects. |
| searchKeyword | `string` |  `-` | yes | Variable name to filter data with. |
| customFilter | `(items: any[], query: string) => any[]` | `undefined` | no | Custom filter function. You can use it to provide your own filtering function, as e.g. fuzzy-matching filtering, or to disable filtering at all (just pass `(items) => items` as a filter). Do not change the `items` argument given, return filtered list instead. |
| selectedValueRender | `(value: any) => string` | `undefined` | no | Custom renderer function to render selected value inside input field. |
| placeholder  | `string` | `-` | no |  HTML `<input>` placeholder text.  |
| heading | `string` | `-` | no | Heading text of items list. If it is null then heading is hidden. |
| initialValue | `any` | `_` | no | Initial/default selected value. |
| focusFirst | `boolean` | `false` | no | Automatically focus the first matched item on the list. |
| historyIdentifier  | `string` | `_` | no | History identifier of history list. When valid history identifier is given, then component stores selected item to local storage of user's browser. If it is null then history is hidden. History list is visible if at least one history item is stored. History identifier must be unique.  |
| historyHeading | `string` | `Recently selected` | no | Heading text of history list. If it is null then history heading is hidden. |
| historyListMaxNumber | `number` | `15` | no | Maximum number of items in the history list. |
| notFoundText | `string` | `Not found` | no | Set custom text when filter returns empty result. |
| isLoading | `boolean` | `false` | no | Set the loading state when data is being loaded, (e.g. async items loading) and show loading spinner. |
| minQueryLength | `number` | `1` | no | The minimum number of characters the user must type before a search is performed. |
| debounceTime | `number` | `_` | no | Delay time while typing. |
| disabled | `boolean` | `false` | no | HTML `<input>` disable/enable. |

### Outputs
| Output  | Description |
| ------------- | ------------- |
| (selected) | Event is emitted when an item from the list is selected. |
| (inputChanged) | Event is emitted when an input is changed. |
| (inputFocused) | Event is emitted when an input is focused. |
| (inputCleared) | Event is emitted when an input is cleared. |
| (opened)  | Event is emitted when the autocomplete panel is opened. |
| (closed)  | Event is emitted when the autocomplete panel is closed. |
| (scrolledToEnd)  | Event is emitted when scrolled to the end of items. Can be used for loading more items in chunks. |


### Methods (controls)
 Name  | Description |
| ------------- | ------------- |
| open  | Opens the autocomplete panel |
| close | Closes the autocomplete panel |
| focus | Focuses the autocomplete input element |
| clear | Clears the autocomplete input element |

To access the control methods of the component you should use  `@ViewChild` decorator.
See the example below:

```html
<ng-autocomplete #auto></ng-autocomplete>
```

```javascript
class TestComponent {
  @ViewChild('auto') auto;

  openPanel(e): void {
    e.stopPropagation();
    this.auto.open();
  }
  
  closePanel(e): void {
    e.stopPropagation();
    this.auto.close();
    }
    
  focus(e): void {
    e.stopPropagation();
    this.auto.focus();
  }  
}
``` 

## Styles
If you are not happy with default styles you can easily override them:

```html
<div class="ng-autocomplete">
<ng-autocomplete></ng-autocomplete>
</div>
```

```css
.ng-autocomplete {
    width: 400px;
}
```

## Development and demo

This repository contains the library in `projects/autocomplete-lib` and the demo application in `src`.

```shell
npm install
npm start          # run the demo app locally at http://localhost:4200
npm run build      # build the library and demo app
npm run build_lib  # build the library only
npm test           # run unit tests
npm run package    # build the library and create a distributable tarball
```

The demo is automatically deployed to the `gh-pages` branch by the workflow in `.github/workflows/deploy-demo.yml`.

To enable it in your fork, open **Settings → Pages → Build and deployment**, set **Source** to **Deploy from a branch**, choose branch **gh-pages** and folder **/ (root)**, then save.

## Credits

- **Original project:** [angular-ng-autocomplete](https://github.com/gmerabishvili/angular-autocomplete) created by [Giorgi Merabishvili](https://www.linkedin.com/in/giorgi-merabishvili-3719a2121/).
- **Angular 22 update and fork maintenance:** [Abhinav123-1](https://github.com/Abhinav123-1).

If you find this project useful, consider supporting the original author:

[![](https://www.paypalobjects.com/en_US/i/btn/btn_donate_LG.gif)](https://paypal.me/gmerabishvili?locale.x=en_US)


## License

MIT
