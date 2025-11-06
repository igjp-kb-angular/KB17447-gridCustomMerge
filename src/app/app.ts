import { Component, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
    IgxGridComponent,
    IgxColumnComponent,
    IgxCellTemplateDirective,
    DefaultMergeStrategy,
    IgxSelectComponent,
    IgxSelectItemComponent,
    IgxGridToolbarComponent,
    IgxLabelDirective
} from '@infragistics/igniteui-angular';
import { INVOICE_DATA } from './data/invoiceData';

@Component({
  selector: 'app-root',
  imports: [
    IgxGridComponent,
        IgxColumnComponent,
        IgxCellTemplateDirective,
        IgxSelectComponent,
        IgxSelectItemComponent,
        IgxLabelDirective,
        IgxGridToolbarComponent,
        FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
    @ViewChild('grid1', { read: IgxGridComponent, static: true })
    public grid1: IgxGridComponent;
    public data;
    public perShipperMergeStrategy = new PerShipperMergeStrategy();

    constructor() {
        this.data = INVOICE_DATA;
    }
}

export class PerShipperMergeStrategy extends DefaultMergeStrategy {
    public override comparer(prevRecord: any, record: any, field: string): boolean {
        const a = prevRecord[field];
        const b = record[field];
        const shipperA = prevRecord['ShipperName'];
        const shipperB = record['ShipperName'];
        return a === b && shipperA === shipperB;
    }
}
