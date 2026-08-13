import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IgxMaskModule, IGX_INPUT_GROUP_DIRECTIVES } from '@infragistics/igniteui-angular';

@Component({
  selector: 'app-root',
  imports: [IgxMaskModule, IGX_INPUT_GROUP_DIRECTIVES, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  public readonly maskFormat = 'AAAAA';
  public inputValue: string = '';
}
