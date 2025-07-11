import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { EvalType } from '../../../../core/enums/shared/filter-table.enum';
import moment from 'moment';
import { TAction } from '../../../../core/models/shared/filter-table.model';
import Swal from 'sweetalert2';
import { AccessDirective } from '../../../../core/directives/access.directive';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-filter-table',
  imports: [CommonModule, AccessDirective, ReactiveFormsModule, FormsModule],
  templateUrl: './filter-table.component.html',
  styleUrl: './filter-table.component.scss',
})
export class FilterTableComponent {
  searchValue: any = '';
  @Input() tableOptions: any = null;

  @Output() actionSetter = new EventEmitter();
  @Output() pageChanger = new EventEmitter();
  @Output() filterValues = new EventEmitter();

  valueChange(event: any) {
    this.filterValues.emit({ search: event });
  }

  //!--> Fetching table description values................................|
  fetchValue(dataObject: any, evalObject: any) {
    let fetchedValue = dataObject;

    for (const element of evalObject.value) {
      if (fetchedValue && fetchedValue.hasOwnProperty(element)) {
        fetchedValue = fetchedValue[element];
      } else {
        return null;
      }
    }

    switch (evalObject.type) {
      case EvalType.TEXT:
        return fetchedValue || '';
      case EvalType.NUMBER:
        return parseFloat(fetchedValue).toFixed(2) || 0.0;
      case EvalType.BOOLEAN:
        return fetchedValue ? evalObject.true : evalObject.false;
      case EvalType.STATUS:
        return fetchedValue || '';
      case EvalType.DATE:
        return fetchedValue ? moment(fetchedValue).format() : 'N/A';
      case EvalType.TIME:
        return fetchedValue ? moment(fetchedValue).format() : 'N/A';
      case EvalType.DATETIME:
        return fetchedValue ? moment(fetchedValue).format() : 'N/A';
      default:
        return fetchedValue;
    }
  }

  //!--> Styling & rendering table descriptions............................|
  styleValue(dataObject: any, evalObject: any) {
    let fetchedValue = dataObject;

    for (const element of evalObject.value) {
      if (fetchedValue && fetchedValue.hasOwnProperty(element)) {
        fetchedValue = fetchedValue[element];
      } else {
        return {
          style: 'NO_STYLE',
          class: 'NO_CLASS',
        };
      }
    }

    switch (evalObject.type) {
      case EvalType.TEXT:
        return {
          style: 'NO_STYLE',
          class: 'NO_CLASS',
        };
      case EvalType.NUMBER:
        return {
          style: 'NUMBER',
          class: 'd-flex justify-content-center',
        };
      case EvalType.COUNT:
        return {
          style: 'NO_STYLE',
          class: 'NO_CLASS',
        };
      case EvalType.BOOLEAN:
        return {
          style: 'BOOLEAN',
          class: fetchedValue
            ? 'bg-success custom-font text-white px-2 py-1 rounded-5'
            : 'bg-danger custom-font text-white px-2 py-1 rounded-5',
        };

      case EvalType.STATUS:
        return {
          style: 'STATUS',
          class: '',
        };
      case EvalType.DATE:
        return {
          style: 'DATE',
          class: 'd-flex justify-content-start',
        };
      case EvalType.TIME:
        return {
          style: 'TIME',
          class: 'd-flex justify-content-start',
        };
      case EvalType.DATETIME:
        return {
          style: 'DATETIME',
          class: 'd-flex justify-content-start',
        };

      case EvalType.CUSTOM:
        const currentEvalObject = evalObject.customs.find(
          (customValue: any) => customValue.name === fetchedValue
        );
        return {
          style: 'BOOLEAN',
          class: currentEvalObject.class,
        };

      default:
        return {
          style: 'NO_STYLE',
          class: 'NO_CLASS',
        };
    }
  }

  //!--> Get action.........................................................|
  tableAction(act: string, id: string) {
    const actionOptions: TAction = {
      action: act,
      id: id,
    };

    if (act === 'delete') {
      Swal.fire({
        title: 'Are you sure?',
        text: `You want to delete this ${this.tableOptions.tableItems.actions.target}?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, delete it!',
      }).then((result) => {
        if (result.isConfirmed) {
          this.actionSetter.emit(actionOptions);
        }
      });
    } else {
      this.actionSetter.emit(actionOptions);
    }
  }

  //!--> Pagination button click...........................................|
  changePage(pageNo: number) {
    this.pageChanger.emit(pageNo);
  }
}
