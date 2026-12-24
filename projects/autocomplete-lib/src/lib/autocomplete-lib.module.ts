import {NgModule} from '@angular/core';
import {AutocompleteComponent} from './autocomplete.component';
import {HighlightPipe} from './highlight.pipe';

@NgModule({
  imports: [AutocompleteComponent, HighlightPipe],
  exports: [AutocompleteComponent, HighlightPipe]
})
export class AutocompleteLibModule {
}
