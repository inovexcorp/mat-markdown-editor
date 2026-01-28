import { EventEmitter, Renderer2 } from '@angular/core';
import * as i0 from "@angular/core";
export declare class EditorToolbarComponent {
    private _renderer;
    options: any;
    isFullScreen: boolean;
    private editor;
    onTogglePreview: EventEmitter<any>;
    onFullScreen: EventEmitter<any>;
    previewIsOpen: boolean;
    private _editorResizeTimer;
    constructor(_renderer: Renderer2);
    insertContent(type: string, customContent?: string): void;
    togglePreview(): void;
    fullScreen(): void;
    editorResize(timeOut?: number): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<EditorToolbarComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<EditorToolbarComponent, "mat-markdown-editor-toolbar", never, { "options": "options"; "isFullScreen": "isFullScreen"; "editor": "editor"; }, { "onTogglePreview": "onTogglePreview"; "onFullScreen": "onFullScreen"; }, never, never, false, never>;
}
