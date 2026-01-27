import { ModuleWithProviders } from '@angular/core';
import * as i0 from "@angular/core";
import * as i1 from "./editor/editor.component";
import * as i2 from "./editor/toolbar/toolbar.component";
import * as i3 from "@angular/common";
import * as i4 from "@angular/forms";
import * as i5 from "./material.module";
import * as i6 from "@angular/platform-browser/animations";
export { MatMarkdownEditorComponent } from './editor/editor.component';
export { LibService } from './service/lib.service';
export { MatMarkdownEditorOptions, MarkedjsOption } from './lib.interface';
export declare class MatMarkdownEditorModule {
    static forRoot(): ModuleWithProviders<MatMarkdownEditorModule>;
    static ɵfac: i0.ɵɵFactoryDeclaration<MatMarkdownEditorModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<MatMarkdownEditorModule, [typeof i1.MatMarkdownEditorComponent, typeof i2.EditorToolbarComponent], [typeof i3.CommonModule, typeof i4.FormsModule, typeof i5.MaterialModule, typeof i4.ReactiveFormsModule, typeof i6.BrowserAnimationsModule], [typeof i1.MatMarkdownEditorComponent]>;
    static ɵinj: i0.ɵɵInjectorDeclaration<MatMarkdownEditorModule>;
}
