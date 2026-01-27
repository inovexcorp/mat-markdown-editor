import { Component, Input, Output, EventEmitter, ViewChild, forwardRef, Attribute, Injectable, NgModule, ɵɵdefineNgModule, ɵɵdefineInjector, ɵsetClassMetadata, ɵɵsetNgModuleScope, ɵɵelementStart, ɵɵtext, ɵɵelementEnd, ɵɵelement, ɵɵnextContext, ɵɵadvance, ɵɵtextInterpolate2, ɵɵinjectAttribute, ɵɵdirectiveInject, ɵɵdefineComponent, ɵɵviewQuery, ɵɵqueryRefresh, ɵɵloadQuery, ɵɵProvidersFeature, ɵɵlistener, ɵɵtemplate, ɵɵstyleProp, ɵɵclassProp, ɵɵproperty, ɵɵsanitizeHtml, ɵɵdefineInjectable, ɵɵgetCurrentView, ɵɵrestoreView, ɵɵresetView, ɵɵtextInterpolate, Renderer2 } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { MatLegacyButtonModule, MatLegacyButton } from '@angular/material/legacy-button';
import { MatIconModule, MatIcon } from '@angular/material/icon';
import { MatDivider } from '@angular/material/divider';
import { MatToolbar, MatToolbarModule } from '@angular/material/toolbar';
import { MatLegacyTooltipModule, MatLegacyTooltip } from '@angular/material/legacy-tooltip';
import { NG_VALUE_ACCESSOR, NG_VALIDATORS, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { MatLegacyAutocompleteModule } from '@angular/material/legacy-autocomplete';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatLegacyCardModule } from '@angular/material/legacy-card';
import { MatLegacyCheckboxModule } from '@angular/material/legacy-checkbox';
import { MatLegacyChipsModule } from '@angular/material/legacy-chips';
import { MatNativeDateModule, MatRippleModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatLegacyDialogModule } from '@angular/material/legacy-dialog';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatLegacyInputModule } from '@angular/material/legacy-input';
import { MatLegacyListModule } from '@angular/material/legacy-list';
import { MatLegacyMenuModule } from '@angular/material/legacy-menu';
import { MatLegacyPaginatorModule } from '@angular/material/legacy-paginator';
import { MatLegacyProgressBarModule } from '@angular/material/legacy-progress-bar';
import { MatLegacyProgressSpinnerModule } from '@angular/material/legacy-progress-spinner';
import { MatLegacyRadioModule } from '@angular/material/legacy-radio';
import { MatLegacySelectModule } from '@angular/material/legacy-select';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatLegacySlideToggleModule } from '@angular/material/legacy-slide-toggle';
import { MatLegacySliderModule } from '@angular/material/legacy-slider';
import { MatLegacySnackBarModule } from '@angular/material/legacy-snack-bar';
import { MatSortModule } from '@angular/material/sort';
import { MatStepperModule } from '@angular/material/stepper';
import { MatLegacyTableModule } from '@angular/material/legacy-table';
import { MatLegacyTabsModule } from '@angular/material/legacy-tabs';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

function markDownListItem(text) {
    if (!/^\s*\[[x ]]\s*/.test(text)) {
        return `<li>${text}</li>`;
    }
    else {
        text = text
            .replace(/^\s*\[ ]\s*/, '<i class="material-icons" style="vertical-align:top;margin-bottom:0.2em;margin-left:-0.8em;">check_box_outline_blank</i> ')
            .replace(/^\s*\[x]\s*/, '<i class="material-icons" style="vertical-align:top;margin-bottom:0.2em;margin-left:-0.8em;">check_box</i> ');
        return `<li style="list-style: none;">${text}</li>`;
    }
}
function markDownTable(header, body) {
    return `<table class="table table-bordered">\n<thead>\n${header}</thead>\n<tbody>\n${body}</tbody>\n</table>\n`;
}
function markDownCode(code, language) {
    const validLang = !!(language && hljs.getLanguage(language));
    const highlighted = validLang ? hljs.highlight(language, code).value : code;
    return `<pre style="padding: 0; border-radius: 0;"><code class="hljs ${language}">${highlighted}</code></pre>`;
}

function EditorToolbarComponent_mat_toolbar_0_button_2_Template(rf, ctx) { if (rf & 1) {
    const _r14 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "button", 18);
    ɵɵlistener("click", function EditorToolbarComponent_mat_toolbar_0_button_2_Template_button_click_0_listener() { ɵɵrestoreView(_r14); const ctx_r13 = ɵɵnextContext(2); return ɵɵresetView(ctx_r13.insertContent("Bold")); });
    ɵɵelementStart(1, "mat-icon", 19);
    ɵɵtext(2, "format_bold");
    ɵɵelementEnd()();
} }
function EditorToolbarComponent_mat_toolbar_0_button_3_Template(rf, ctx) { if (rf & 1) {
    const _r16 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "button", 20);
    ɵɵlistener("click", function EditorToolbarComponent_mat_toolbar_0_button_3_Template_button_click_0_listener() { ɵɵrestoreView(_r16); const ctx_r15 = ɵɵnextContext(2); return ɵɵresetView(ctx_r15.insertContent("Italic")); });
    ɵɵelementStart(1, "mat-icon", 21);
    ɵɵtext(2, "format_italic");
    ɵɵelementEnd()();
} }
function EditorToolbarComponent_mat_toolbar_0_button_4_Template(rf, ctx) { if (rf & 1) {
    const _r18 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "button", 22);
    ɵɵlistener("click", function EditorToolbarComponent_mat_toolbar_0_button_4_Template_button_click_0_listener() { ɵɵrestoreView(_r18); const ctx_r17 = ɵɵnextContext(2); return ɵɵresetView(ctx_r17.insertContent("Heading")); });
    ɵɵelementStart(1, "mat-icon", 21);
    ɵɵtext(2, "format_size");
    ɵɵelementEnd()();
} }
function EditorToolbarComponent_mat_toolbar_0_button_5_Template(rf, ctx) { if (rf & 1) {
    const _r20 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "button", 23);
    ɵɵlistener("click", function EditorToolbarComponent_mat_toolbar_0_button_5_Template_button_click_0_listener() { ɵɵrestoreView(_r20); const ctx_r19 = ɵɵnextContext(2); return ɵɵresetView(ctx_r19.insertContent("Reference")); });
    ɵɵelementStart(1, "mat-icon", 24);
    ɵɵtext(2, "format_quote");
    ɵɵelementEnd()();
} }
function EditorToolbarComponent_mat_toolbar_0_button_8_Template(rf, ctx) { if (rf & 1) {
    const _r22 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "button", 25);
    ɵɵlistener("click", function EditorToolbarComponent_mat_toolbar_0_button_8_Template_button_click_0_listener() { ɵɵrestoreView(_r22); const ctx_r21 = ɵɵnextContext(2); return ɵɵresetView(ctx_r21.insertContent("Link")); });
    ɵɵelementStart(1, "mat-icon", 26);
    ɵɵtext(2, "link");
    ɵɵelementEnd()();
} }
function EditorToolbarComponent_mat_toolbar_0_button_9_Template(rf, ctx) { if (rf & 1) {
    const _r24 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "button", 27);
    ɵɵlistener("click", function EditorToolbarComponent_mat_toolbar_0_button_9_Template_button_click_0_listener() { ɵɵrestoreView(_r24); const ctx_r23 = ɵɵnextContext(2); return ɵɵresetView(ctx_r23.insertContent("Image")); });
    ɵɵelementStart(1, "mat-icon", 28);
    ɵɵtext(2, "photo");
    ɵɵelementEnd()();
} }
function EditorToolbarComponent_mat_toolbar_0_button_12_Template(rf, ctx) { if (rf & 1) {
    const _r26 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "button", 29);
    ɵɵlistener("click", function EditorToolbarComponent_mat_toolbar_0_button_12_Template_button_click_0_listener() { ɵɵrestoreView(_r26); const ctx_r25 = ɵɵnextContext(2); return ɵɵresetView(ctx_r25.insertContent("Ul")); });
    ɵɵelementStart(1, "mat-icon", 30);
    ɵɵtext(2, " format_list_bulleted ");
    ɵɵelementEnd()();
} }
function EditorToolbarComponent_mat_toolbar_0_button_13_Template(rf, ctx) { if (rf & 1) {
    const _r28 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "button", 31);
    ɵɵlistener("click", function EditorToolbarComponent_mat_toolbar_0_button_13_Template_button_click_0_listener() { ɵɵrestoreView(_r28); const ctx_r27 = ɵɵnextContext(2); return ɵɵresetView(ctx_r27.insertContent("Ol")); });
    ɵɵelementStart(1, "mat-icon", 30);
    ɵɵtext(2, " format_list_numbered ");
    ɵɵelementEnd()();
} }
function EditorToolbarComponent_mat_toolbar_0_button_14_Template(rf, ctx) { if (rf & 1) {
    const _r30 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "button", 32);
    ɵɵlistener("click", function EditorToolbarComponent_mat_toolbar_0_button_14_Template_button_click_0_listener() { ɵɵrestoreView(_r30); const ctx_r29 = ɵɵnextContext(2); return ɵɵresetView(ctx_r29.insertContent("Code")); });
    ɵɵelementStart(1, "mat-icon", 33);
    ɵɵtext(2, "code");
    ɵɵelementEnd()();
} }
function EditorToolbarComponent_mat_toolbar_0_button_17_Template(rf, ctx) { if (rf & 1) {
    const _r32 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "button", 34);
    ɵɵlistener("click", function EditorToolbarComponent_mat_toolbar_0_button_17_Template_button_click_0_listener() { ɵɵrestoreView(_r32); const ctx_r31 = ɵɵnextContext(2); return ɵɵresetView(ctx_r31.togglePreview()); });
    ɵɵelementStart(1, "mat-icon", 30);
    ɵɵtext(2);
    ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r10 = ɵɵnextContext(2);
    ɵɵproperty("matTooltip", ctx_r10.previewIsOpen ? "Hide Preview" : "Show Preview");
    ɵɵadvance(2);
    ɵɵtextInterpolate(ctx_r10.previewIsOpen ? "visibility_off" : "visibility");
} }
function EditorToolbarComponent_mat_toolbar_0_button_20_Template(rf, ctx) { if (rf & 1) {
    const _r34 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "button", 35);
    ɵɵlistener("click", function EditorToolbarComponent_mat_toolbar_0_button_20_Template_button_click_0_listener() { ɵɵrestoreView(_r34); const ctx_r33 = ɵɵnextContext(2); return ɵɵresetView(ctx_r33.fullScreen()); });
    ɵɵelementStart(1, "mat-icon", 36);
    ɵɵtext(2, "fullscreen");
    ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r11 = ɵɵnextContext(2);
    ɵɵclassProp("active", ctx_r11.isFullScreen);
} }
function EditorToolbarComponent_mat_toolbar_0_button_21_Template(rf, ctx) { if (rf & 1) {
    const _r36 = ɵɵgetCurrentView();
    ɵɵelementStart(0, "button", 37);
    ɵɵlistener("click", function EditorToolbarComponent_mat_toolbar_0_button_21_Template_button_click_0_listener() { ɵɵrestoreView(_r36); const ctx_r35 = ɵɵnextContext(2); return ɵɵresetView(ctx_r35.fullScreen()); });
    ɵɵelementStart(1, "mat-icon", 36);
    ɵɵtext(2, "fullscreen_exit");
    ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r12 = ɵɵnextContext(2);
    ɵɵclassProp("active", ctx_r12.isFullScreen);
} }
function EditorToolbarComponent_mat_toolbar_0_Template(rf, ctx) { if (rf & 1) {
    ɵɵelementStart(0, "mat-toolbar", 1)(1, "div", 2);
    ɵɵtemplate(2, EditorToolbarComponent_mat_toolbar_0_button_2_Template, 3, 0, "button", 3);
    ɵɵtemplate(3, EditorToolbarComponent_mat_toolbar_0_button_3_Template, 3, 0, "button", 4);
    ɵɵtemplate(4, EditorToolbarComponent_mat_toolbar_0_button_4_Template, 3, 0, "button", 5);
    ɵɵtemplate(5, EditorToolbarComponent_mat_toolbar_0_button_5_Template, 3, 0, "button", 6);
    ɵɵelement(6, "mat-divider", 7);
    ɵɵelementEnd();
    ɵɵelementStart(7, "div", 2);
    ɵɵtemplate(8, EditorToolbarComponent_mat_toolbar_0_button_8_Template, 3, 0, "button", 8);
    ɵɵtemplate(9, EditorToolbarComponent_mat_toolbar_0_button_9_Template, 3, 0, "button", 9);
    ɵɵelement(10, "mat-divider", 7);
    ɵɵelementEnd();
    ɵɵelementStart(11, "div", 2);
    ɵɵtemplate(12, EditorToolbarComponent_mat_toolbar_0_button_12_Template, 3, 0, "button", 10);
    ɵɵtemplate(13, EditorToolbarComponent_mat_toolbar_0_button_13_Template, 3, 0, "button", 11);
    ɵɵtemplate(14, EditorToolbarComponent_mat_toolbar_0_button_14_Template, 3, 0, "button", 12);
    ɵɵelement(15, "mat-divider", 7);
    ɵɵelementEnd();
    ɵɵelementStart(16, "div", 2);
    ɵɵtemplate(17, EditorToolbarComponent_mat_toolbar_0_button_17_Template, 3, 2, "button", 13);
    ɵɵelementEnd();
    ɵɵelement(18, "span", 14);
    ɵɵelementStart(19, "div", 15);
    ɵɵtemplate(20, EditorToolbarComponent_mat_toolbar_0_button_20_Template, 3, 2, "button", 16);
    ɵɵtemplate(21, EditorToolbarComponent_mat_toolbar_0_button_21_Template, 3, 2, "button", 17);
    ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = ɵɵnextContext();
    ɵɵproperty("color", ctx_r0.options.toolbarColor);
    ɵɵadvance(2);
    ɵɵproperty("ngIf", !(ctx_r0.options == null ? null : ctx_r0.options.hideIcons == null ? null : ctx_r0.options.hideIcons.Bold));
    ɵɵadvance(1);
    ɵɵproperty("ngIf", !(ctx_r0.options == null ? null : ctx_r0.options.hideIcons == null ? null : ctx_r0.options.hideIcons.Italic));
    ɵɵadvance(1);
    ɵɵproperty("ngIf", !(ctx_r0.options == null ? null : ctx_r0.options.hideIcons == null ? null : ctx_r0.options.hideIcons.Heading));
    ɵɵadvance(1);
    ɵɵproperty("ngIf", !(ctx_r0.options == null ? null : ctx_r0.options.hideIcons == null ? null : ctx_r0.options.hideIcons.Reference));
    ɵɵadvance(1);
    ɵɵproperty("vertical", true);
    ɵɵadvance(2);
    ɵɵproperty("ngIf", !(ctx_r0.options == null ? null : ctx_r0.options.hideIcons == null ? null : ctx_r0.options.hideIcons.Link));
    ɵɵadvance(1);
    ɵɵproperty("ngIf", !(ctx_r0.options == null ? null : ctx_r0.options.hideIcons == null ? null : ctx_r0.options.hideIcons.Image));
    ɵɵadvance(1);
    ɵɵproperty("vertical", true);
    ɵɵadvance(2);
    ɵɵproperty("ngIf", !(ctx_r0.options == null ? null : ctx_r0.options.hideIcons == null ? null : ctx_r0.options.hideIcons.Ul));
    ɵɵadvance(1);
    ɵɵproperty("ngIf", !(ctx_r0.options == null ? null : ctx_r0.options.hideIcons == null ? null : ctx_r0.options.hideIcons.Ol));
    ɵɵadvance(1);
    ɵɵproperty("ngIf", !(ctx_r0.options == null ? null : ctx_r0.options.hideIcons == null ? null : ctx_r0.options.hideIcons.Code));
    ɵɵadvance(1);
    ɵɵproperty("vertical", true);
    ɵɵadvance(2);
    ɵɵproperty("ngIf", !(ctx_r0.options == null ? null : ctx_r0.options.hideIcons == null ? null : ctx_r0.options.hideIcons.TogglePreview));
    ɵɵadvance(3);
    ɵɵproperty("ngIf", !(ctx_r0.options == null ? null : ctx_r0.options.hideIcons == null ? null : ctx_r0.options.hideIcons.FullScreen) && !ctx_r0.isFullScreen);
    ɵɵadvance(1);
    ɵɵproperty("ngIf", !(ctx_r0.options == null ? null : ctx_r0.options.hideIcons == null ? null : ctx_r0.options.hideIcons.FullScreen) && ctx_r0.isFullScreen);
} }
class EditorToolbarComponent {
    constructor(_renderer) {
        this._renderer = _renderer;
        this.onTogglePreview = new EventEmitter();
        this.onFullScreen = new EventEmitter();
        this.previewIsOpen = true;
    }
    insertContent(type, customContent) {
        if (!this.editor) {
            return;
        }
        let selectedText = this.editor.getSelectedText();
        let startSize = 2;
        let initText = '';
        const isSelected = !!selectedText;
        const range = this.editor.selection.getRange();
        switch (type) {
            case 'Bold':
                initText = 'Bold Text';
                selectedText = `**${selectedText || initText}**`;
                break;
            case 'Italic':
                initText = 'Italic Text';
                selectedText = `*${selectedText || initText}*`;
                startSize = 1;
                break;
            case 'Heading':
                initText = 'Heading';
                selectedText = `# ${selectedText || initText}`;
                break;
            case 'Reference':
                initText = 'Reference';
                selectedText = `> ${selectedText || initText}`;
                break;
            case 'Link':
                selectedText = `[${selectedText}](http://)`;
                startSize = 1;
                break;
            case 'Image':
                selectedText = `![](http://)`;
                break;
            case 'Ul':
                selectedText = `- ${selectedText || initText}`;
                break;
            case 'Ol':
                selectedText = `1. ${selectedText || initText}`;
                startSize = 3;
                break;
            case 'Code':
                initText = 'Source Code';
                selectedText =
                    '```language\r\n' + (selectedText || initText) + '\r\n```';
                startSize = 3;
                break;
            case 'Custom':
                selectedText = customContent;
                startSize = 0;
                break;
        }
        this.editor.session.replace(range, selectedText);
        if (!isSelected) {
            range.start.column += startSize;
            range.end.column = range.start.column + initText.length;
            this.editor.selection.setRange(range);
        }
        this.editor.focus();
    }
    togglePreview() {
        this.previewIsOpen = !this.previewIsOpen;
        this.onTogglePreview.emit(this.previewIsOpen);
        this.editorResize();
    }
    fullScreen() {
        this.isFullScreen = !this.isFullScreen;
        this._renderer.setStyle(document.body, 'overflowY', this.isFullScreen ? 'hidden' : 'auto');
        this.onFullScreen.emit(this.isFullScreen);
        this.editorResize();
    }
    editorResize(timeOut = 100) {
        if (!this.editor) {
            return;
        }
        if (this._editorResizeTimer) {
            clearTimeout(this._editorResizeTimer);
        }
        this._editorResizeTimer = setTimeout(() => {
            this.editor.resize();
            this.editor.focus();
        }, timeOut);
    }
}
EditorToolbarComponent.ɵfac = function EditorToolbarComponent_Factory(t) { return new (t || EditorToolbarComponent)(ɵɵdirectiveInject(Renderer2)); };
EditorToolbarComponent.ɵcmp = /*@__PURE__*/ ɵɵdefineComponent({ type: EditorToolbarComponent, selectors: [["mat-markdown-editor-toolbar"]], inputs: { options: "options", isFullScreen: "isFullScreen", editor: "editor" }, outputs: { onTogglePreview: "onTogglePreview", onFullScreen: "onFullScreen" }, decls: 1, vars: 1, consts: [["class", "toolbar", 3, "color", 4, "ngIf"], [1, "toolbar", 3, "color"], [1, "btn-group"], ["mat-icon-button", "", "type", "button", "matTooltip", "Bold", 3, "click", 4, "ngIf"], ["mat-icon-button", "", "type", "button", "matTooltip", "Italic", 3, "click", 4, "ngIf"], ["mat-icon-button", "", "type", "button", "matTooltip", "Heading", 3, "click", 4, "ngIf"], ["mat-icon-button", "", "type", "button", "matTooltip", "Refrence", 3, "click", 4, "ngIf"], [3, "vertical"], ["mat-icon-button", "", "type", "button", "matTooltip", "Link", 3, "click", 4, "ngIf"], ["mat-icon-button", "", "type", "button", "matTooltip", "Image", 3, "click", 4, "ngIf"], ["mat-icon-button", "", "type", "button", "matTooltip", "Unordered List", 3, "click", 4, "ngIf"], ["mat-icon-button", "", "type", "button", "matTooltip", "Ordered List", 3, "click", 4, "ngIf"], ["mat-icon-button", "", "type", "button", "matTooltip", "Code Block", 3, "click", 4, "ngIf"], ["mat-icon-button", "", "type", "button", 3, "matTooltip", "click", 4, "ngIf"], [1, "flex-spacer"], [1, "btn-group", "pull-right", "hide-split"], ["mat-icon-button", "", "type", "button", "matTooltip", "Full Screen Mode", 3, "active", "click", 4, "ngIf"], ["mat-icon-button", "", "type", "button", "matTooltip", "Exit Full Screen Mode", 3, "active", "click", 4, "ngIf"], ["mat-icon-button", "", "type", "button", "matTooltip", "Bold", 3, "click"], ["aria-label", "bold"], ["mat-icon-button", "", "type", "button", "matTooltip", "Italic", 3, "click"], ["aria-label", "italic"], ["mat-icon-button", "", "type", "button", "matTooltip", "Heading", 3, "click"], ["mat-icon-button", "", "type", "button", "matTooltip", "Refrence", 3, "click"], ["aria-label", "quote"], ["mat-icon-button", "", "type", "button", "matTooltip", "Link", 3, "click"], ["aria-label", "link"], ["mat-icon-button", "", "type", "button", "matTooltip", "Image", 3, "click"], ["aria-label", "Image"], ["mat-icon-button", "", "type", "button", "matTooltip", "Unordered List", 3, "click"], ["aria-label", "Unordered List"], ["mat-icon-button", "", "type", "button", "matTooltip", "Ordered List", 3, "click"], ["mat-icon-button", "", "type", "button", "matTooltip", "Code Block", 3, "click"], ["aria-label", "code"], ["mat-icon-button", "", "type", "button", 3, "matTooltip", "click"], ["mat-icon-button", "", "type", "button", "matTooltip", "Full Screen Mode", 3, "click"], ["aria-label", "fullscreen"], ["mat-icon-button", "", "type", "button", "matTooltip", "Exit Full Screen Mode", 3, "click"]], template: function EditorToolbarComponent_Template(rf, ctx) { if (rf & 1) {
        ɵɵtemplate(0, EditorToolbarComponent_mat_toolbar_0_Template, 22, 16, "mat-toolbar", 0);
    } if (rf & 2) {
        ɵɵproperty("ngIf", !ctx.options.hideToolbar && (ctx.options == null ? null : ctx.options.mode) != "preview");
    } }, dependencies: [NgIf, MatLegacyButton, MatIcon, MatDivider, MatToolbar, MatLegacyTooltip], styles: [".toolbar[_ngcontent-%COMP%]{flex-direction:row;justify-content:start;align-items:center;gap:5px}.flex-spacer[_ngcontent-%COMP%], .toolbar[_ngcontent-%COMP%]{display:flex}"] });
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && ɵsetClassMetadata(EditorToolbarComponent, [{
        type: Component,
        args: [{ selector: 'mat-markdown-editor-toolbar', template: `
    <mat-toolbar
      [color]="options.toolbarColor"
      *ngIf="!options.hideToolbar && options?.mode != 'preview'"
      class="toolbar"
    >
      <div class="btn-group">
        <button
          mat-icon-button
          type="button"
          matTooltip="Bold"
          (click)="insertContent('Bold')"
          *ngIf="!options?.hideIcons?.Bold"
        >
          <mat-icon aria-label="bold">format_bold</mat-icon>
        </button>
        <button
          mat-icon-button
          type="button"
          matTooltip="Italic"
          (click)="insertContent('Italic')"
          *ngIf="!options?.hideIcons?.Italic"
        >
          <mat-icon aria-label="italic">format_italic</mat-icon>
        </button>
        <button
          mat-icon-button
          type="button"
          matTooltip="Heading"
          (click)="insertContent('Heading')"
          *ngIf="!options?.hideIcons?.Heading"
        >
          <mat-icon aria-label="italic">format_size</mat-icon>
        </button>
        <button
          mat-icon-button
          type="button"
          matTooltip="Refrence"
          (click)="insertContent('Reference')"
          *ngIf="!options?.hideIcons?.Reference"
        >
          <mat-icon aria-label="quote">format_quote</mat-icon>
        </button>
        <mat-divider [vertical]="true"></mat-divider>
      </div>

      <div class="btn-group">
        <button
          mat-icon-button
          type="button"
          matTooltip="Link"
          (click)="insertContent('Link')"
          *ngIf="!options?.hideIcons?.Link"
        >
          <mat-icon aria-label="link">link</mat-icon>
        </button>
        <button
          mat-icon-button
          type="button"
          matTooltip="Image"
          (click)="insertContent('Image')"
          *ngIf="!options?.hideIcons?.Image"
        >
          <mat-icon aria-label="Image">photo</mat-icon>
        </button>
        <mat-divider [vertical]="true"></mat-divider>
      </div>

      <div class="btn-group">
        <button
          mat-icon-button
          type="button"
          matTooltip="Unordered List"
          (click)="insertContent('Ul')"
          *ngIf="!options?.hideIcons?.Ul"
        >
          <mat-icon aria-label="Unordered List">
            format_list_bulleted
          </mat-icon>
        </button>
        <button
          mat-icon-button
          type="button"
          matTooltip="Ordered List"
          (click)="insertContent('Ol')"
          *ngIf="!options?.hideIcons?.Ol"
        >
          <mat-icon aria-label="Unordered List">
            format_list_numbered
          </mat-icon>
        </button>
        <button
          mat-icon-button
          type="button"
          matTooltip="Code Block"
          (click)="insertContent('Code')"
          *ngIf="!options?.hideIcons?.Code"
        >
          <mat-icon aria-label="code">code</mat-icon>
        </button>
        <mat-divider [vertical]="true"></mat-divider>
      </div>

      <div class="btn-group">
        <button
          mat-icon-button
          type="button"
          [matTooltip]="previewIsOpen ? 'Hide Preview' : 'Show Preview'"
          (click)="togglePreview()"
          *ngIf="!options?.hideIcons?.TogglePreview"
        >
          <mat-icon aria-label="Unordered List">{{
            previewIsOpen ? 'visibility_off' : 'visibility'
          }}</mat-icon>
        </button>
      </div>

      <span class="flex-spacer"></span>

      <div class="btn-group pull-right hide-split">
        <button
          mat-icon-button
          type="button"
          matTooltip="Full Screen Mode"
          [class.active]="isFullScreen"
          (click)="fullScreen()"
          *ngIf="!options?.hideIcons?.FullScreen && !isFullScreen"
        >
          <mat-icon aria-label="fullscreen">fullscreen</mat-icon>
        </button>
        <button
          mat-icon-button
          type="button"
          matTooltip="Exit Full Screen Mode"
          [class.active]="isFullScreen"
          (click)="fullScreen()"
          *ngIf="!options?.hideIcons?.FullScreen && isFullScreen"
        >
          <mat-icon aria-label="fullscreen">fullscreen_exit</mat-icon>
        </button>
      </div>
    </mat-toolbar>
  `, styles: ["\n    .toolbar{flex-direction:row;justify-content:start;align-items:center;gap:5px}.flex-spacer,.toolbar{display:flex}\n  "] }]
    }], function () { return [{ type: Renderer2 }]; }, { options: [{
            type: Input
        }], isFullScreen: [{
            type: Input
        }], editor: [{
            type: Input
        }], onTogglePreview: [{
            type: Output
        }], onFullScreen: [{
            type: Output
        }] }); })();

const _c0 = ["aceEditor"];
function MatMarkdownEditorComponent_div_10_Template(rf, ctx) { if (rf & 1) {
    ɵɵelementStart(0, "div", 11)(1, "mat-toolbar")(2, "div", 12);
    ɵɵtext(3);
    ɵɵelementEnd();
    ɵɵelement(4, "div", 13);
    ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r1 = ɵɵnextContext();
    ɵɵadvance(3);
    ɵɵtextInterpolate2(" ", ctx_r1.markdownValue == null ? null : ctx_r1.markdownValue.length, " / ", ctx_r1.maxlength, " ");
} }
class MatMarkdownEditorComponent {
    get markdownValue() {
        return this._markdownValue || '';
    }
    set markdownValue(value) {
        this._markdownValue = value;
        this._onChange(value);
        if (this.options.preRender && this.options.preRender instanceof Function) {
            value = this.options.preRender(value);
        }
        if (value !== null && value !== undefined) {
            if (this._renderMarkTimeout) {
                clearTimeout(this._renderMarkTimeout);
            }
            this._renderMarkTimeout = setTimeout(() => {
                const html = marked(value || '', this._markedOpt);
                this.previewHtml = this._domSanitizer.bypassSecurityTrustHtml(html);
            }, 100);
        }
    }
    constructor(required = false, maxlength = -1, _domSanitizer) {
        this.required = required;
        this.maxlength = maxlength;
        this._domSanitizer = _domSanitizer;
        this.showPreviewPanel = true;
        this.isFullScreen = false;
        this._options = {};
        this._onChange = (_) => { };
        this._onTouched = () => { };
    }
    ngOnInit() {
        const editorElement = this.aceEditorContainer.nativeElement;
        this.editor = ace.edit(editorElement);
        const markedRender = new marked.Renderer();
        markedRender.code = markDownCode;
        markedRender.table = markDownTable;
        markedRender.listitem = markDownListItem;
        const markedjsOpt = {
            renderer: markedRender,
            highlight: (code) => hljs.highlightAuto(code).value,
        };
        this._markedOpt = Object.assign({}, this.options.markedjsOpt, markedjsOpt);
    }
    ngAfterViewInit() {
        this.editor.$blockScrolling = Infinity;
        this.editor.getSession().setUseWrapMode(true);
        this.editor.getSession().setMode('ace/mode/markdown');
        this.editor.setValue(this.markdownValue || '', 1);
        this.editor.setOption('scrollPastEnd', this._options.scrollPastEnd || 0);
        this.editor.on('change', () => {
            this.markdownValue = this.editor.getValue();
        });
    }
    writeValue(value) {
        setTimeout(() => {
            this.markdownValue = value;
            if (typeof value !== 'undefined' && this.editor) {
                this.editor.setValue(value || '', 1);
            }
        }, 1);
    }
    registerOnChange(fn) {
        this._onChange = fn;
    }
    registerOnTouched(fn) {
        this._onTouched = fn;
    }
    validate(c) {
        let result = null;
        if (this.required && this.markdownValue.length === 0) {
            result = { required: true };
        }
        if (this.maxlength > 0 && this.markdownValue.length > this.maxlength) {
            result = { maxlength: true };
        }
        return result;
    }
    onTogglePreview(isOpen) {
        this.showPreviewPanel = isOpen;
    }
    onFullScreen(isFullScreen) {
        this.isFullScreen = isFullScreen;
        this.editor.resize();
    }
    previewPanelClick(event) {
        if (this.options.enablePreviewContentClick !== true) {
            event.preventDefault();
            event.stopImmediatePropagation();
        }
    }
    ngOnDestroy() {
        return this.editor && this.editor.destroy();
    }
}
MatMarkdownEditorComponent.ɵfac = function MatMarkdownEditorComponent_Factory(t) { return new (t || MatMarkdownEditorComponent)(ɵɵinjectAttribute('required'), ɵɵinjectAttribute('maxlength'), ɵɵdirectiveInject(DomSanitizer)); };
MatMarkdownEditorComponent.ɵcmp = /*@__PURE__*/ ɵɵdefineComponent({ type: MatMarkdownEditorComponent, selectors: [["mat-markdown-editor"]], viewQuery: function MatMarkdownEditorComponent_Query(rf, ctx) { if (rf & 1) {
        ɵɵviewQuery(_c0, 7);
    } if (rf & 2) {
        let _t;
        ɵɵqueryRefresh(_t = ɵɵloadQuery()) && (ctx.aceEditorContainer = _t.first);
    } }, inputs: { options: "options" }, features: [ɵɵProvidersFeature([
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => MatMarkdownEditorComponent),
                multi: true,
            },
            {
                provide: NG_VALIDATORS,
                useExisting: forwardRef(() => MatMarkdownEditorComponent),
                multi: true,
            },
        ])], decls: 11, vars: 17, consts: [[1, "md-editor-container"], [1, "md-layout"], [3, "options", "editor", "isFullScreen", "onTogglePreview", "onFullScreen"], [1, "editor-container"], [1, "editor-panel-container"], [1, "editor-panel"], [1, "ace-editor"], ["aceEditor", ""], [3, "click"], [1, "preview-panel", 3, "innerHTML"], ["class", "md-footer", 4, "ngIf"], [1, "md-footer"], [1, "text-right", "length-view"], [1, "resize-btn"]], template: function MatMarkdownEditorComponent_Template(rf, ctx) { if (rf & 1) {
        ɵɵelementStart(0, "div", 0)(1, "div", 1)(2, "mat-markdown-editor-toolbar", 2);
        ɵɵlistener("onTogglePreview", function MatMarkdownEditorComponent_Template_mat_markdown_editor_toolbar_onTogglePreview_2_listener($event) { return ctx.onTogglePreview($event); })("onFullScreen", function MatMarkdownEditorComponent_Template_mat_markdown_editor_toolbar_onFullScreen_2_listener($event) { return ctx.onFullScreen($event); });
        ɵɵelementEnd();
        ɵɵelementStart(3, "div", 3)(4, "div", 4)(5, "div", 5);
        ɵɵelement(6, "div", 6, 7);
        ɵɵelementEnd()();
        ɵɵelementStart(8, "div", 8);
        ɵɵlistener("click", function MatMarkdownEditorComponent_Template_div_click_8_listener($event) { return ctx.previewPanelClick($event); });
        ɵɵelement(9, "div", 9);
        ɵɵelementEnd()();
        ɵɵtemplate(10, MatMarkdownEditorComponent_div_10_Template, 5, 2, "div", 10);
        ɵɵelementEnd()();
    } if (rf & 2) {
        ɵɵstyleProp("height", ctx.options.height);
        ɵɵclassProp("fullscreen", ctx.isFullScreen)("border", ctx.options.showBorder)("md-editor-resizable", ctx.options.resizable);
        ɵɵadvance(2);
        ɵɵproperty("options", ctx.options)("editor", ctx.editor)("isFullScreen", ctx.isFullScreen);
        ɵɵadvance(2);
        ɵɵstyleProp("display", (ctx.options == null ? null : ctx.options.mode) == "preview" ? "none" : null);
        ɵɵadvance(4);
        ɵɵstyleProp("display", ctx.showPreviewPanel ? "block" : "none");
        ɵɵadvance(1);
        ɵɵproperty("innerHTML", ctx.previewHtml, ɵɵsanitizeHtml);
        ɵɵadvance(1);
        ɵɵproperty("ngIf", ctx.maxlength > 0 && (ctx.options == null ? null : ctx.options.mode) != "preview");
    } }, dependencies: [NgIf, MatToolbar, EditorToolbarComponent], styles: [".md-editor-container[_ngcontent-%COMP%]{position:relative;height:100%;margin-bottom:15px}.md-editor-container.border[_ngcontent-%COMP%]{border:1px solid rgba(0,0,0,.1)}.md-editor-container.fullscreen[_ngcontent-%COMP%]{margin:0;position:fixed;border:0;top:0;left:0;width:100%!important;height:100%!important;z-index:99}.md-editor-container.md-editor-resizable[_ngcontent-%COMP%]:not(.fullscreen){resize:both;overflow:auto;display:inline-block;width:100%}.md-editor-container.md-editor-resizable[_ngcontent-%COMP%]:not(.fullscreen)   .md-footer[_ngcontent-%COMP%]{z-index:-1}.md-editor-container[_ngcontent-%COMP%]   .md-layout[_ngcontent-%COMP%]{height:100%;display:flex;flex-direction:column}.md-editor-container[_ngcontent-%COMP%]   .md-layout[_ngcontent-%COMP%]   .editor-container[_ngcontent-%COMP%]{flex:1;display:flex}.md-editor-container[_ngcontent-%COMP%]   .md-layout[_ngcontent-%COMP%]   .editor-container[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]{flex:1}.md-editor-container[_ngcontent-%COMP%]   .md-layout[_ngcontent-%COMP%]   .editor-container[_ngcontent-%COMP%]   .editor-panel[_ngcontent-%COMP%], .md-editor-container[_ngcontent-%COMP%]   .md-layout[_ngcontent-%COMP%]   .editor-container[_ngcontent-%COMP%]   .editor-panel-container[_ngcontent-%COMP%]{height:100%}.md-editor-container[_ngcontent-%COMP%]   .md-layout[_ngcontent-%COMP%]   .editor-container[_ngcontent-%COMP%]   .editor-panel[_ngcontent-%COMP%]   .ace-editor[_ngcontent-%COMP%]{height:100%;min-height:100%}.md-editor-container[_ngcontent-%COMP%]   .md-layout[_ngcontent-%COMP%]   .preview-panel[_ngcontent-%COMP%]   .material-icons[_ngcontent-%COMP%]{vertical-align:top;margin-bottom:.2em;margin-left:-.8em}.md-editor-container[_ngcontent-%COMP%]   .md-layout[_ngcontent-%COMP%]   .preview-panel[_ngcontent-%COMP%]{height:100%;border-left:1px solid rgba(0,0,0,.1);background-color:#fff;padding:10px;overflow-y:auto}.md-editor-container[_ngcontent-%COMP%]   .md-layout[_ngcontent-%COMP%]   .md-footer[_ngcontent-%COMP%]   .length-view[_ngcontent-%COMP%]{flex:1;padding:4px 2px 0;font-size:12px;line-height:16px}.md-editor-container[_ngcontent-%COMP%]   .md-layout[_ngcontent-%COMP%]   .md-footer[_ngcontent-%COMP%]   .resize-btn[_ngcontent-%COMP%]{width:17px}"] });
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && ɵsetClassMetadata(MatMarkdownEditorComponent, [{
        type: Component,
        args: [{ selector: 'mat-markdown-editor', template: `
    <div
      class="md-editor-container"
      [class.fullscreen]="isFullScreen"
      [class.border]="options.showBorder"
      [class.md-editor-resizable]="options.resizable"
      [style.height]="options.height"
    >
      <div class="md-layout">
        <mat-markdown-editor-toolbar
          [options]="options"
          [editor]="editor"
          [isFullScreen]="isFullScreen"
          (onTogglePreview)="onTogglePreview($event)"
          (onFullScreen)="onFullScreen($event)"
        >
        </mat-markdown-editor-toolbar>

        <div class="editor-container">
          <div
            class="editor-panel-container"
            [style.display]="options?.mode == 'preview' ? 'none' : null"
          >
            <div class="editor-panel">
              <div class="ace-editor" #aceEditor></div>
            </div>
          </div>
          <div
            [style.display]="showPreviewPanel ? 'block' : 'none'"
            (click)="previewPanelClick($event)"
          >
            <div class="preview-panel" [innerHTML]="previewHtml"></div>
          </div>
        </div>
        <div class="md-footer" *ngIf="maxlength > 0 && options?.mode != 'preview'">
          <mat-toolbar>
            <div class="text-right length-view">
              {{ markdownValue?.length }} / {{ maxlength }}
            </div>
            <div class="resize-btn"></div>
          </mat-toolbar>
        </div>
      </div>
    </div>
  `, providers: [
                    {
                        provide: NG_VALUE_ACCESSOR,
                        useExisting: forwardRef(() => MatMarkdownEditorComponent),
                        multi: true,
                    },
                    {
                        provide: NG_VALIDATORS,
                        useExisting: forwardRef(() => MatMarkdownEditorComponent),
                        multi: true,
                    },
                ], styles: ["\n    .md-editor-container{position:relative;height:100%;margin-bottom:15px}.md-editor-container.border{border:1px solid rgba(0,0,0,.1)}.md-editor-container.fullscreen{margin:0;position:fixed;border:0;top:0;left:0;width:100%!important;height:100%!important;z-index:99}.md-editor-container.md-editor-resizable:not(.fullscreen){resize:both;overflow:auto;display:inline-block;width:100%}.md-editor-container.md-editor-resizable:not(.fullscreen) .md-footer{z-index:-1}.md-editor-container .md-layout{height:100%;display:flex;flex-direction:column}.md-editor-container .md-layout .editor-container{flex:1;display:flex}.md-editor-container .md-layout .editor-container>div{flex:1}.md-editor-container .md-layout .editor-container .editor-panel,.md-editor-container .md-layout .editor-container .editor-panel-container{height:100%}.md-editor-container .md-layout .editor-container .editor-panel .ace-editor{height:100%;min-height:100%}.md-editor-container .md-layout .preview-panel .material-icons{vertical-align:top;margin-bottom:.2em;margin-left:-.8em}.md-editor-container .md-layout .preview-panel{height:100%;border-left:1px solid rgba(0,0,0,.1);background-color:#fff;padding:10px;overflow-y:auto}.md-editor-container .md-layout .md-footer .length-view{flex:1;padding:4px 2px 0;font-size:12px;line-height:16px}.md-editor-container .md-layout .md-footer .resize-btn{width:17px}\n  "] }]
    }], function () { return [{ type: undefined, decorators: [{
                type: Attribute,
                args: ['required']
            }] }, { type: undefined, decorators: [{
                type: Attribute,
                args: ['maxlength']
            }] }, { type: DomSanitizer }]; }, { aceEditorContainer: [{
            type: ViewChild,
            args: ['aceEditor', { static: true }]
        }], options: [{
            type: Input
        }] }); })();

class LibService {
    constructor() { }
    sayHello(name) {
        return `Hello ${name || 'Stanger'}!`;
    }
}
LibService.ɵfac = function LibService_Factory(t) { return new (t || LibService)(); };
LibService.ɵprov = /*@__PURE__*/ ɵɵdefineInjectable({ token: LibService, factory: LibService.ɵfac });
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && ɵsetClassMetadata(LibService, [{
        type: Injectable
    }], function () { return []; }, null); })();

class MaterialModule {
}
MaterialModule.ɵfac = function MaterialModule_Factory(t) { return new (t || MaterialModule)(); };
MaterialModule.ɵmod = /*@__PURE__*/ ɵɵdefineNgModule({ type: MaterialModule });
MaterialModule.ɵinj = /*@__PURE__*/ ɵɵdefineInjector({ imports: [MatLegacyAutocompleteModule,
        MatLegacyButtonModule,
        MatButtonToggleModule,
        MatLegacyCardModule,
        MatLegacyCheckboxModule,
        MatLegacyChipsModule,
        MatStepperModule,
        MatDatepickerModule,
        MatLegacyDialogModule,
        MatExpansionModule,
        MatGridListModule,
        MatIconModule,
        MatLegacyInputModule,
        MatLegacyListModule,
        MatLegacyMenuModule,
        MatNativeDateModule,
        MatLegacyPaginatorModule,
        MatLegacyProgressBarModule,
        MatLegacyProgressSpinnerModule,
        MatLegacyRadioModule,
        MatRippleModule,
        MatLegacySelectModule,
        MatSidenavModule,
        MatLegacySliderModule,
        MatLegacySlideToggleModule,
        MatLegacySnackBarModule,
        MatSortModule,
        MatLegacyTableModule,
        MatLegacyTabsModule,
        MatToolbarModule,
        MatLegacyTooltipModule, MatLegacyAutocompleteModule,
        MatLegacyButtonModule,
        MatButtonToggleModule,
        MatLegacyCardModule,
        MatLegacyCheckboxModule,
        MatLegacyChipsModule,
        MatStepperModule,
        MatDatepickerModule,
        MatLegacyDialogModule,
        MatExpansionModule,
        MatGridListModule,
        MatIconModule,
        MatLegacyInputModule,
        MatLegacyListModule,
        MatLegacyMenuModule,
        MatNativeDateModule,
        MatLegacyPaginatorModule,
        MatLegacyProgressBarModule,
        MatLegacyProgressSpinnerModule,
        MatLegacyRadioModule,
        MatRippleModule,
        MatLegacySelectModule,
        MatSidenavModule,
        MatLegacySliderModule,
        MatLegacySlideToggleModule,
        MatLegacySnackBarModule,
        MatSortModule,
        MatLegacyTableModule,
        MatLegacyTabsModule,
        MatToolbarModule,
        MatLegacyTooltipModule] });
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && ɵsetClassMetadata(MaterialModule, [{
        type: NgModule,
        args: [{
                imports: [
                    MatLegacyAutocompleteModule,
                    MatLegacyButtonModule,
                    MatButtonToggleModule,
                    MatLegacyCardModule,
                    MatLegacyCheckboxModule,
                    MatLegacyChipsModule,
                    MatStepperModule,
                    MatDatepickerModule,
                    MatLegacyDialogModule,
                    MatExpansionModule,
                    MatGridListModule,
                    MatIconModule,
                    MatLegacyInputModule,
                    MatLegacyListModule,
                    MatLegacyMenuModule,
                    MatNativeDateModule,
                    MatLegacyPaginatorModule,
                    MatLegacyProgressBarModule,
                    MatLegacyProgressSpinnerModule,
                    MatLegacyRadioModule,
                    MatRippleModule,
                    MatLegacySelectModule,
                    MatSidenavModule,
                    MatLegacySliderModule,
                    MatLegacySlideToggleModule,
                    MatLegacySnackBarModule,
                    MatSortModule,
                    MatLegacyTableModule,
                    MatLegacyTabsModule,
                    MatToolbarModule,
                    MatLegacyTooltipModule,
                ],
                exports: [
                    MatLegacyAutocompleteModule,
                    MatLegacyButtonModule,
                    MatButtonToggleModule,
                    MatLegacyCardModule,
                    MatLegacyCheckboxModule,
                    MatLegacyChipsModule,
                    MatStepperModule,
                    MatDatepickerModule,
                    MatLegacyDialogModule,
                    MatExpansionModule,
                    MatGridListModule,
                    MatIconModule,
                    MatLegacyInputModule,
                    MatLegacyListModule,
                    MatLegacyMenuModule,
                    MatNativeDateModule,
                    MatLegacyPaginatorModule,
                    MatLegacyProgressBarModule,
                    MatLegacyProgressSpinnerModule,
                    MatLegacyRadioModule,
                    MatRippleModule,
                    MatLegacySelectModule,
                    MatSidenavModule,
                    MatLegacySliderModule,
                    MatLegacySlideToggleModule,
                    MatLegacySnackBarModule,
                    MatSortModule,
                    MatLegacyTableModule,
                    MatLegacyTabsModule,
                    MatToolbarModule,
                    MatLegacyTooltipModule,
                ],
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && ɵɵsetNgModuleScope(MaterialModule, { imports: [MatLegacyAutocompleteModule,
        MatLegacyButtonModule,
        MatButtonToggleModule,
        MatLegacyCardModule,
        MatLegacyCheckboxModule,
        MatLegacyChipsModule,
        MatStepperModule,
        MatDatepickerModule,
        MatLegacyDialogModule,
        MatExpansionModule,
        MatGridListModule,
        MatIconModule,
        MatLegacyInputModule,
        MatLegacyListModule,
        MatLegacyMenuModule,
        MatNativeDateModule,
        MatLegacyPaginatorModule,
        MatLegacyProgressBarModule,
        MatLegacyProgressSpinnerModule,
        MatLegacyRadioModule,
        MatRippleModule,
        MatLegacySelectModule,
        MatSidenavModule,
        MatLegacySliderModule,
        MatLegacySlideToggleModule,
        MatLegacySnackBarModule,
        MatSortModule,
        MatLegacyTableModule,
        MatLegacyTabsModule,
        MatToolbarModule,
        MatLegacyTooltipModule], exports: [MatLegacyAutocompleteModule,
        MatLegacyButtonModule,
        MatButtonToggleModule,
        MatLegacyCardModule,
        MatLegacyCheckboxModule,
        MatLegacyChipsModule,
        MatStepperModule,
        MatDatepickerModule,
        MatLegacyDialogModule,
        MatExpansionModule,
        MatGridListModule,
        MatIconModule,
        MatLegacyInputModule,
        MatLegacyListModule,
        MatLegacyMenuModule,
        MatNativeDateModule,
        MatLegacyPaginatorModule,
        MatLegacyProgressBarModule,
        MatLegacyProgressSpinnerModule,
        MatLegacyRadioModule,
        MatRippleModule,
        MatLegacySelectModule,
        MatSidenavModule,
        MatLegacySliderModule,
        MatLegacySlideToggleModule,
        MatLegacySnackBarModule,
        MatSortModule,
        MatLegacyTableModule,
        MatLegacyTabsModule,
        MatToolbarModule,
        MatLegacyTooltipModule] }); })();

class MatMarkdownEditorModule {
    static forRoot() {
        return {
            ngModule: MatMarkdownEditorModule,
            providers: [LibService],
        };
    }
}
MatMarkdownEditorModule.ɵfac = function MatMarkdownEditorModule_Factory(t) { return new (t || MatMarkdownEditorModule)(); };
MatMarkdownEditorModule.ɵmod = /*@__PURE__*/ ɵɵdefineNgModule({ type: MatMarkdownEditorModule });
MatMarkdownEditorModule.ɵinj = /*@__PURE__*/ ɵɵdefineInjector({ imports: [CommonModule,
        FormsModule,
        MaterialModule,
        ReactiveFormsModule,
        BrowserAnimationsModule] });
(function () { (typeof ngDevMode === "undefined" || ngDevMode) && ɵsetClassMetadata(MatMarkdownEditorModule, [{
        type: NgModule,
        args: [{
                imports: [
                    CommonModule,
                    FormsModule,
                    MaterialModule,
                    ReactiveFormsModule,
                    BrowserAnimationsModule,
                ],
                exports: [MatMarkdownEditorComponent],
                declarations: [MatMarkdownEditorComponent, EditorToolbarComponent],
            }]
    }], null, null); })();
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && ɵɵsetNgModuleScope(MatMarkdownEditorModule, { declarations: [MatMarkdownEditorComponent, EditorToolbarComponent], imports: [CommonModule,
        FormsModule,
        MaterialModule,
        ReactiveFormsModule,
        BrowserAnimationsModule], exports: [MatMarkdownEditorComponent] }); })();

/**
 * Generated bundle index. Do not edit.
 */

export { MatMarkdownEditorModule, MatMarkdownEditorComponent, LibService };
//# sourceMappingURL=mat-markdown-editor.js.map
